import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import AdminRoutes from './routes/AdminRoutes.jsx';
import CustomerRoutes from './routes/CustomerRoutes.jsx';

import Login from './auth/Login.jsx';
import RegisterForm from './auth/RegisterForm.jsx';

import { jwtDecode } from 'jwt-decode';

const App = () => {
  const [auth, setAuth] = useState({ isAuthenticated: false, role: null });

useEffect(() => {
  const token = localStorage.getItem('token');
  if (token) {
    try {
      const decoded = jwtDecode(token);
      const isExpired = decoded.exp * 1000 < Date.now(); // Check if token has expired

      if (isExpired) {
        console.warn('Token has expired');
        localStorage.removeItem('token');
        setAuth({ isAuthenticated: false, role: null });
        return;
      }

      const roleClaim =
        decoded.role || decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];

      setAuth({
        isAuthenticated: true,
        role: roleClaim,
      });
    } catch (error) {
      console.error('Invalid token:', error);
      localStorage.removeItem('token');
      setAuth({ isAuthenticated: false, role: null });
    }
  }
}, []);


  // Protect route by auth + role
  const ProtectedRoute = ({ children, allowedRole }) => {
    if (!auth.isAuthenticated) {
      return <Navigate to="/login" replace />;
    }
    // Compare ignoring case, just in case
    if (allowedRole && auth.role.toLowerCase() !== allowedRole.toLowerCase()) {
      return <Navigate to="/login" replace />;
    }
    return children;
  };

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login setAuth={setAuth} />} />
        <Route path="/register" element={<RegisterForm />} />

        {/* Admin routes */}
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute allowedRole="Admin">
              <AdminRoutes />
            </ProtectedRoute>
          }
        />

        {/* Customer routes */}
        <Route
          path="/customer/*"
          element={
            <ProtectedRoute allowedRole="Customer">
              <CustomerRoutes />
            </ProtectedRoute>
          }
        />

        {/* Redirect root to customer */}
        <Route path="/" element={<Navigate to="/customer" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
