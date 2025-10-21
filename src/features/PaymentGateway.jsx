import React, { useState, useContext, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import "../styles/checkout.css";

export default function PaymentGateway() {
  const { clearCart } = useContext(CartContext);
  const navigate = useNavigate();
  const { state } = useLocation();
  const total = state?.total ?? 0;

  const [form, setForm] = useState({
    name: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });
  const [errors, setErrors] = useState({});

  // If navigated here directly without a total, send user back
  useEffect(() => {
    if (!total) {
      navigate("/order", { replace: true });
    }
  }, [total, navigate]);

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!/^[0-9]{16}$/.test(form.cardNumber.replace(/\s+/g, "")))
      newErrors.cardNumber = "Card number must be 16 digits";
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(form.expiry))
      newErrors.expiry = "Expiry must be MM/YY";
    else {
      const [mm, yy] = form.expiry.split("/");
      const expDate = new Date(`20${yy}`, parseInt(mm), 1);
      if (expDate < new Date()) newErrors.expiry = "Card has expired";
    }
    if (!/^[0-9]{3}$/.test(form.cvv)) newErrors.cvv = "CVV must be 3 digits";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      clearCart();
      navigate("/payment/success", { state: { total } });
    } else {
      navigate("/payment/failure");
    }
  };

  return (
    <div className="payment-gateway">
      <h2>Payment Details</h2>
      <p className="payment-total">Total: R {total.toFixed(2)}</p>

      <form onSubmit={handleSubmit} className="payment-form">
        <div className="form-group">
          <label>Cardholder Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
          />
          {errors.name && <span className="error">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label>Card Number</label>
          <input
            type="text"
            name="cardNumber"
            value={form.cardNumber}
            onChange={handleChange}
            maxLength="16"
          />
          {errors.cardNumber && (
            <span className="error">{errors.cardNumber}</span>
          )}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Expiry (MM/YY)</label>
            <input
              type="text"
              name="expiry"
              value={form.expiry}
              onChange={handleChange}
              placeholder="MM/YY"
              maxLength="5"
            />
            {errors.expiry && <span className="error">{errors.expiry}</span>}
          </div>

          <div className="form-group">
            <label>CVV</label>
            <input
              type="password"
              name="cvv"
              value={form.cvv}
              onChange={handleChange}
              maxLength="3"
            />
            {errors.cvv && <span className="error">{errors.cvv}</span>}
          </div>
        </div>

        <button type="submit" className="pay-btn">
          Pay
        </button>
      </form>
    </div>
  );
}