import { Routes, Route } from 'react-router-dom';
import AdminOrders from './AdminOrders';
import AdminReservations from './AdminReservations.jsx';
import AdminHeader from '../components/AdminHeader.jsx';
import Footer from '../components/AdminFooter.jsx';
import AdminMenu from './AdminMenu.jsx';


function AdminApp () {
  return (
    <>
      <AdminHeader />

      <Routes>
        <Route path="" element={<AdminMenu />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="reservations" element={<AdminReservations />} />
      </Routes>

      <Footer />
    </>
  );
};

export default AdminApp;