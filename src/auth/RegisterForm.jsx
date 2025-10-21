import React, { useState } from 'react';
import { FaUser } from 'react-icons/fa';
import { IoIosLock } from 'react-icons/io';
import { IoMdMail } from 'react-icons/io';
import '../styles/login.css';

const RegisterForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    address: '',
    password: '',
    captchaToken: '',
    confirmPassword: '',
    agree: false,
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));

    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: '',
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    const saPhoneRegex = /^(0[6-8][0-9]{8})$/;
    const fullNameRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ'’-]+(?: [A-Za-zÀ-ÖØ-öø-ÿ'’-]+)+$/;

    if (!fullNameRegex.test(formData.fullName.trim())) {
      newErrors.fullName =
        'Enter your full name (at least two words, letters only — hyphens, apostrophes, and accents allowed)';
    }

    if (!saPhoneRegex.test(formData.phoneNumber.trim())) {
      newErrors.phoneNumber = 'Enter a valid SA phone number (e.g. 0821234567)';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    console.log('Register:', formData);
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Sign Up</h2>

      <div className="input-box">
        <FaUser />
        <input
          type="text"
          name="fullName"
          placeholder="Full name"
          value={formData.fullName}
          onChange={handleChange}
          required
        />
        {errors.fullName && <span className="error">{errors.fullName}</span>}
      </div>

      <div className="input-box">
        <IoMdMail />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>

      <div className="input-box">
        <input
          type="text"
          name="phoneNumber"
          placeholder="Phone Number (e.g. 0821234567)"
          value={formData.phoneNumber}
          onChange={handleChange}
          required
        />
        {errors.phoneNumber && <span className="error">{errors.phoneNumber}</span>}
      </div>

      <div className="input-box">
        <IoIosLock />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />
      </div>

      <div className="input-box">
        <IoIosLock />
        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleChange}
          required
        />
        {errors.confirmPassword && <span className="error">{errors.confirmPassword}</span>}
      </div>

      <div className="signup-promo">
        <h4>Enjoy 20% off your first order!</h4>
      </div>

      <div className="checkbox-container">
        <label>
          <input
            type="checkbox"
            name="agree"
            checked={formData.agree}
            onChange={handleChange}
            required
          />
          I agree to the <a href="#">terms &amp; conditions</a>
        </label>
      </div>

      <button type="submit">Sign Up</button>
    </form>
  );
};

export default RegisterForm;
