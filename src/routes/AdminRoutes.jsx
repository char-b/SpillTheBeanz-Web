import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AdminApp from "../features/AdminApp"

const AdminRoutes = () => {
  return (
    <Routes>
      <Route path="/*" element={<AdminApp />} />
      <Route path="*" element={<Navigate to="" replace />} />
    </Routes>
  );
};

export default AdminRoutes;