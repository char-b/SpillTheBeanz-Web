import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import CustomerApp from '../features/CustomerApp.jsx';  // Adjust path if needed
// Add other customer routes here if you have

const CustomerRoutes = () => {
  return (
    <Routes>
      <Route path="/*" element={<CustomerApp />} />
      {/* Add more customer routes here */}
      <Route path="*" element={<Navigate to="" replace />} />
    </Routes>
  );
};

export default CustomerRoutes;
