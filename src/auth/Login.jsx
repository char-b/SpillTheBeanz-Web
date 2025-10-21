import React, { useState, useEffect } from 'react';
import { FaUser, FaPhone, FaHouseChimney } from 'react-icons/fa6';
import { IoIosLock } from 'react-icons/io';
import { IoMdMail } from 'react-icons/io';
import { useNavigate } from 'react-router-dom';
import '../styles/loginstyle.css';
import { jwtDecode } from 'jwt-decode';

const AuthForm = ({ setAuth }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [loginData, setLoginData] = useState({ email: '', password: '', role: '', captchaToken : ''});
  const RECAPTCHA_SITE_KEY = '6LdzdWkrAAAAAJQ5a17_r3ApdkH-7TDhiDJkyCBz';
  const [registerData, setRegisterData] = useState({
    role: 'Customer',
    name: '',
    email: '',
    password: '',
    captchaToken : '',
    confirmPassword: '',
    phone_number: '',
    address: '',
    agree: false,
  });

  useEffect(() => {
    const script = document.createElement('script');
    script.src = `https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`;
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const navigate = useNavigate();

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRegisterChange = (e) => {
    const { name, value, type, checked } = e.target;
    setRegisterData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
      
    if (!window.grecaptcha) {
      alert("reCAPTCHA not loaded. Please try again.");
      return;
    }
     try {
    const token = await window.grecaptcha.execute(RECAPTCHA_SITE_KEY, { action: 'login' });

    const endpoint =
      loginData.role === 'Admin'
        ? 'https://localhost:7264/api/Auth/admin/login'
        : 'https://localhost:7264/api/Auth/customer/login';

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginData.email, password: loginData.password, captchaToken: token }),
      });

     if (response.status === 429) {
    alert("Too many login attempts. Please wait a minute before trying again.");
    return;
    }

      if (!response.ok) throw new Error('Invalid credentials');
      const result = await response.json();

      localStorage.setItem('token', result.token); //why is the customer token only being stored? 
      const decoded = jwtDecode(result.token);
      const role = decoded.role || decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];

      setAuth({ isAuthenticated: true, role });

      if (role === 'Admin') {
        navigate('/admin/AdminMenu');
      } else if (role === 'Customer') {
        navigate('/customer');
      } else {
        alert('Unknown role');
      }
    } catch (error) {
      alert('Login failed: ' + error.message);
    }
  };

  const validateRegisterForm = () => {
    const nameRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ'’-]+(?: [A-Za-zÀ-ÖØ-öø-ÿ'’-]+)+$/;
    const phoneRegex = /^(0[6-8][0-9]{8})$/;

    if (!nameRegex.test(registerData.name.trim())) {
      alert("Enter your full name (at least two words, letters, hyphens, apostrophes allowed)");
      return false;
    }

    if (!phoneRegex.test(registerData.phone_number.trim())) {
      alert("Enter a valid SA phone number (e.g. 0821234567)");
      return false;
    }

    if (registerData.password !== registerData.confirmPassword) {
      alert("Passwords do not match");
      return false;
    }

    if (!registerData.agree) {
      alert("Please agree to the terms & conditions.");
      return false;
    }

    return true;
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();

    if (!validateRegisterForm()) return;

    if (!window.grecaptcha) {
    alert("reCAPTCHA not loaded. Please try again.");
    return;
  }
   const captchaToken = await window.grecaptcha.execute(RECAPTCHA_SITE_KEY, { action: 'register' });

    const endpoint = 'https://localhost:7264/api/Auth/register';
    const payload = {
      customerName: registerData.name,
      customerEmail: registerData.email,
      phoneNumber: registerData.phone_number,
      address: registerData.address,
      password: registerData.password,
      captchaToken : captchaToken,
    };

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error('Registration failed');

      alert('Registration successful! You can now log in.');
      setIsLogin(true);
    } catch (error) {
      alert('Registration failed: ' + error.message);
    }
  };

  return (
    <div className="auth-page-wrapper">
      <div className="auth-container">
        <form className="form" onSubmit={isLogin ? handleLoginSubmit : handleRegisterSubmit}>
          <h2>{isLogin ? 'Login' : 'Sign Up'}</h2>

          <div className="input-box">
            <label htmlFor="role">Select Role</label>
            <select
              id="role"
              name="role"
              value={isLogin ? loginData.role : 'Customer'}
              onChange={isLogin ? handleLoginChange : undefined}
              required
              disabled={!isLogin}
            >
              <option value=""></option>
              <option value="Customer">Customer</option>
              <option value="Admin">Admin</option>
            </select>
          </div>

          {!isLogin && (
            <>
              <div className="input-box">
                <div className="input-content">
                  <FaUser />
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={registerData.name}
                    onChange={handleRegisterChange}
                    required
                  />
                </div>
              </div>

              <div className="input-box">
                <div className="input-content">
                  <FaPhone />
                  <input
                    type="text"
                    name="phone_number"
                    placeholder="Phone Number"
                    value={registerData.phone_number}
                    onChange={handleRegisterChange}
                    required
                  />
                </div>
              </div>

              <div className="input-box">
                <div className="input-content">
                  <FaHouseChimney />
                  <input
                    type="text"
                    name="address"
                    placeholder="Address"
                    value={registerData.address}
                    onChange={handleRegisterChange}
                    required
                  />
                </div>
              </div>
            </>
          )}

          <div className="input-box">
            <div className="input-content">
              <IoMdMail />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={isLogin ? loginData.email : registerData.email}
                onChange={isLogin ? handleLoginChange : handleRegisterChange}
                required
              />
            </div>
          </div>

          <div className="input-box">
            <div className="input-content">
              <IoIosLock />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={isLogin ? loginData.password : registerData.password}
                onChange={isLogin ? handleLoginChange : handleRegisterChange}
                required
              />
            </div>
          </div>

          {!isLogin && (
            <>
              <div className="input-box">
                <div className="input-content">
                  <IoIosLock />
                  <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm Password"
                    value={registerData.confirmPassword}
                    onChange={handleRegisterChange}
                    required
                  />
                </div>
              </div>

              <div className="signup-promo">
                <h4>Enjoy 20% off your first order!</h4>
              </div>

              <div className="checkbox-container">
                <label>
                  <input
                    type="checkbox"
                    name="agree"
                    checked={registerData.agree}
                    onChange={handleRegisterChange}
                    required
                  />
                  I agree to the <a href="#">terms &amp; conditions</a>
                </label>
              </div>
            </>
          )}

          <button type="submit">{isLogin ? 'Login' : 'Register'}</button>

          <p className="toggle-auth">
            {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
            <button type="button" onClick={() => setIsLogin(!isLogin)}>
              {isLogin ? 'Register' : 'Login'}
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};

export default AuthForm;
