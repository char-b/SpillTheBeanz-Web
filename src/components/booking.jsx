import React, { useState, useEffect } from "react";
import "../styles/Booking.css";
import { jwtDecode } from "jwt-decode";

const initialState = {
  date: "",
  time: "06:00",
  people: "2",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  comments: "",
  table: "",
};

// Seating capacity per table ID
const tableCapacities = {
  1: 2, 2: 2, 3: 2, 4: 2, 5: 2, 6: 2, 7: 2, 8: 2,
  9: 4, 10: 4, 11: 4, 12: 4,
  13: 6, 14: 6, 15: 6, 16: 6,
  17: 8, 18: 8, 19: 8, 20: 8,
};

// Generate all possible timeslots from 06:00 to 20:00 in 1-hour intervals
const generateTimeSlots = () => {
  const slots = [];
  for (let hour = 6; hour < 20; hour++) {
    const start = hour.toString().padStart(2, "0") + ":00";
    const end = (hour + 1).toString().padStart(2, "0") + ":00";
    slots.push({ start, end });
  }
  return slots;
};

export default function Booking() {
  const [formData, setFormData] = useState(initialState);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [reservedTimes, setReservedTimes] = useState([]); // array of reserved start times (strings) for selected table & date
  const [pendingTimes, setPendingTimes] = useState([]);

  const today = new Date().toISOString().split("T")[0];
  const timeSlots = generateTimeSlots();

    useEffect(() => {
  const token = localStorage.getItem("token");
  if (token) {
    try {
      const decoded = jwtDecode(token);

      setFormData((prev) => ({
        ...prev,
        firstName: decoded.unique_name?.split(" ")[0] || "",
        lastName: decoded.unique_name?.split(" ").slice(1).join(" ") || "",
        email: decoded.email || "",
      }));
    } catch (err) {
      console.error("Failed to decode token:", err);
    }
  }
}, []);
  // Fetch reservations whenever date or table changes to get reserved time slots
useEffect(() => {
  const fetchReservationSlots = async () => {
    setReservedTimes([]);
    setPendingTimes([]);

    if (!formData.date || !formData.table) return;

    try {
      const [confirmedRes, pendingRes] = await Promise.all([
        fetch(`https://localhost:7264/api/TableReservations/ConfirmedSlots?date=${formData.date}`),
        fetch(`https://localhost:7264/api/TableReservations/PendingSlots?date=${formData.date}`),
      ]);

      if (!confirmedRes.ok || !pendingRes.ok) throw new Error("Failed to fetch slots");

      const confirmed = await confirmedRes.json();
      const pending = await pendingRes.json();

      const tableId = Number(formData.table);

      const reservedStarts = confirmed
        .filter((r) => Number(r.tableId) === tableId)
        .map((r) => r.startTime.slice(0, 5));

      const pendingStarts = pending
        .filter((r) => Number(r.tableId) === tableId)
        .map((r) => r.startTime.slice(0, 5));

      setReservedTimes(reservedStarts);
      setPendingTimes(pendingStarts);
    } catch (err) {
      console.error("Error fetching slots:", err);
    }
  };

  fetchReservationSlots();
}, [formData.date, formData.table]);



  // Validation function
  const validate = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = "First name is required.";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required.";
    if (!formData.email.match(/^\S+@\S+\.\S+$/)) newErrors.email = "Invalid email address.";
    if (formData.phone && !formData.phone.match(/^[0-9+\-()\s]{7,15}$/)) newErrors.phone = "Invalid phone number.";
    if (!formData.date) newErrors.date = "Please select a date.";
    else if (formData.date < today) newErrors.date = "Booking date cannot be in the past.";
    if (!formData.time) newErrors.time = "Please select a time slot.";
    else if (formData.time < "06:00" || formData.time > "20:00") newErrors.time = "Time must be between 06:00 and 20:00.";

    const selectedTableSeats = tableCapacities[Number(formData.table)];
    const partySize = Number(formData.people);

    if (!formData.table) newErrors.table = "Please select a table.";
    else if (!selectedTableSeats) newErrors.table = "Selected table is invalid.";
    else if (selectedTableSeats < partySize) newErrors.table = `Selected table has only ${selectedTableSeats} seats, but you booked for ${partySize} people.`;

    // Check if selected time is already reserved
    if (reservedTimes.includes(formData.time)) {
      newErrors.time = "Selected time slot is already booked for this table.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };


  const handleChange = (e) => {
    const { name, value } = e.target;

// ...inside Booking component, after useState()..
  setFormData((prev) => ({
    ...prev,
    [name]: value,
  }));


    setErrors((prevErrors) => {
      if (prevErrors[name]) {
        const newErrors = { ...prevErrors };
        delete newErrors[name];
        return newErrors;
      }
      return prevErrors;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      setSubmitting(true);

      // Double-check availability (extra safety)
      if (reservedTimes.includes(formData.time)) {
        setErrors({ time: "Selected time slot is already booked for this table." });
        setSubmitting(false);
        return;
      }

      // Prepare times for submission
      const [hourStr, minuteStr] = formData.time.split(":");
      const startDate = new Date();
      startDate.setHours(Number(hourStr), Number(minuteStr), 0);

      const endDate = new Date(startDate);
      endDate.setHours(endDate.getHours() + 1);

      const formatTime = (date) => date.toTimeString().split(" ")[0]; // "HH:mm:ss"

      const payload = {
        customerEmail: formData.email,
        tableId: Number(formData.table),
        reservationDate: formData.date,
        startTime: formatTime(startDate),
        endTime: formatTime(endDate),
        partySize: Number(formData.people),
        specialRequests: formData.comments,
        reservationStatus: "Pending",
        createdAt: new Date().toISOString(),
      };

      const res = await fetch("https://localhost:7264/api/TableReservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || `Server responded ${res.status}`);
      }

      const { reservation_id } = await res.json();
      if (pendingTimes.includes(formData.time)) {
  alert(
    `Thanks, ${formData.firstName}! You've requested a time slot that already has a pending reservation.\n\nYou've been added to the waiting list. We'll notify you if the slot becomes available.`
  );
} else {
  alert(
    `Thanks, ${formData.firstName}! Your reservation (#${reservation_id}) is pending confirmation. We'll email you shortly.`
  );
}


      setFormData(initialState);
      setErrors({});
      setReservedTimes([]);
    } catch (err) {
      console.error(err);
      alert("Sorry—something went wrong while saving your booking. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  // Get list of tables that can seat the selected number of people
  const tablesForPeople = Object.entries(tableCapacities)
    .filter(([id, seats]) => seats >= Number(formData.people))
    .map(([id]) => Number(id));

  return (
    <div className="booking-page">
      <main className="booking-main">
        <form className="booking-form" onSubmit={handleSubmit} noValidate>
          <h2>BOOKING</h2>

          <div className="form-row">
            <label htmlFor="date">Date</label>
            <input
              id="date"
              name="date"
              type="date"
              value={formData.date}
              onChange={handleChange}
              required
              aria-invalid={!!errors.date}
              min={today}
            />
            {errors.date && <span className="error">{errors.date}</span>}
          </div>

          <div className="form-row">
            <label htmlFor="people">People</label>
            <select
              id="people"
              name="people"
              value={formData.people}
              onChange={handleChange}
              required
            >
              {[...Array(8)].map((_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1} {i === 0 ? "person" : "people"}
                </option>
              ))}
            </select>
          </div>

          <div className="form-row">
            <label htmlFor="table">Choose a table (R50/seat for 6–8 seaters)</label>
            <select
              id="table"
              name="table"
              value={formData.table}
              onChange={handleChange}
              required
              aria-invalid={!!errors.table}
            >
              <option value="">-- Select a table --</option>

              <optgroup label="2 Seater Tables">
                {[...Array(8)].map((_, i) => {
                  const id = i + 1;
                  return (
                    <option
                      key={`2seater-${id}`}
                      value={id}
                      disabled={!tablesForPeople.includes(id)}
                      title={
                        !tablesForPeople.includes(id)
                          ? `Table ${id} seats 2 only - too small for ${formData.people} people`
                          : ""
                      }
                    >
                      Table {id} (2 seats)
                    </option>
                  );
                })}
              </optgroup>

              <optgroup label="4 Seater Tables">
                {[...Array(4)].map((_, i) => {
                  const id = i + 9;
                  return (
                    <option
                      key={`4seater-${id}`}
                      value={id}
                      disabled={!tablesForPeople.includes(id)}
                      title={
                        !tablesForPeople.includes(id)
                          ? `Table ${id} seats 4 only - too small for ${formData.people} people`
                          : ""
                      }
                    >
                      Table {id} (4 seats)
                    </option>
                  );
                })}
              </optgroup>

              <optgroup label="6 Seater Tables">
                {[...Array(4)].map((_, i) => {
                  const id = i + 13;
                  return (
                    <option
                      key={`6seater-${id}`}
                      value={id}
                      disabled={!tablesForPeople.includes(id)}
                      title={
                        !tablesForPeople.includes(id)
                          ? `Table ${id} seats 6 only - too small for ${formData.people} people`
                          : ""
                      }
                    >
                      Table {id} (6 seats)
                    </option>
                  );
                })}
              </optgroup>

              <optgroup label="8 Seater Tables">
                {[...Array(4)].map((_, i) => {
                  const id = i + 17;
                  return (
                    <option
                      key={`8seater-${id}`}
                      value={id}
                      disabled={!tablesForPeople.includes(id)}
                      title={
                        !tablesForPeople.includes(id)
                          ? `Table ${id} seats 8 only - too small for ${formData.people} people`
                          : ""
                      }
                    >
                      Table {id} (8 seats)
                    </option>
                  );
                })}
              </optgroup>
            </select>
            {errors.table && <span className="error">{errors.table}</span>}
          </div>

          <div className="form-row">
            <label htmlFor="time">Time slot (1-hour bookings, 6:00 to 20:00)</label>
            <select
              id="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
              aria-invalid={!!errors.time}
              disabled={!formData.date || !formData.table} // disable if no date or table selected
            >
            {timeSlots.map(({ start, end }) => {
  const isReserved = reservedTimes.includes(start);
  const isPending = pendingTimes.includes(start);

  return (
    <option
      key={start}
      value={start}
      disabled={isReserved}
      title={
        isReserved
          ? `Time slot ${start} - ${end} is fully booked`
          : isPending
          ? `Time slot ${start} - ${end} already requested — you’ll be added to waiting list`
          : ""
      }
    >
      {`${start} - ${end}${isPending && !isReserved ? "  (You will be added to a waiting list. This slot has been requested.)" : ""}`}
    </option>
  );
})}
            </select>
            {errors.time && <span className="error">{errors.time}</span>}
          </div>

          <div className="form-split">
            <div className="form-row">
              <label htmlFor="firstName">First name</label>
              <input
                id="firstName"
                name="firstName"
                type="text"
                value={formData.firstName}
                onChange={handleChange}
                required
                aria-invalid={!!errors.firstName}
              />
              {errors.firstName && <span className="error">{errors.firstName}</span>}
            </div>

            <div className="form-row">
              <label htmlFor="lastName">Last name</label>
              <input
                id="lastName"
                name="lastName"
                type="text"
                value={formData.lastName}
                onChange={handleChange}
                required
                aria-invalid={!!errors.lastName}
              />
              {errors.lastName && <span className="error">{errors.lastName}</span>}
            </div>
          </div>

          <div className="form-split">
            <div className="form-row">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                aria-invalid={!!errors.email}
              />
              {errors.email && <span className="error">{errors.email}</span>}
            </div>

            <div className="form-row">
              <label htmlFor="phone">Phone</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                aria-invalid={!!errors.phone}
              />
              {errors.phone && <span className="error">{errors.phone}</span>}
            </div>
          </div>

          <div className="form-row">
            <label htmlFor="comments">Comments (optional)</label>
            <textarea
              id="comments"
              name="comments"
              rows="3"
              value={formData.comments}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn-book" disabled={submitting}>
            {submitting ? "Sending…" : "Book a table"}
          </button>
        </form>
      </main>
    </div>
  );
}
