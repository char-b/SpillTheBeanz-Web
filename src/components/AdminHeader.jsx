import React, { useState } from 'react';
import logo from '../assets/STB-logo.png';
import '../styles/headerstyle.css';

import AdminMenu from '../features/AdminMenu.jsx';
import AdminOrders from '../features/AdminOrders.jsx';
import AdminReservations from '../features/AdminReservations.jsx';
import LogoutButton from "../auth/LogoutButton";

function AdminHeader() {
  const [activeView, setActiveView] = useState("menu");

  const renderView = () => {
    switch (activeView) {
      case "menu":
        return <AdminMenu />;
      case "orders":
        return <AdminOrders />;
      case "reservations":
        return <AdminReservations />;
      default:
        return <AdminMenu />;
    }
  };

  return (
    <>
      <header>
        <div className="header-logo">
          <img src={logo} alt="Spill The Beanz Logo" width="120" />
        </div>

        <nav className="header-nav">
          <button onClick={() => setActiveView("menu")}>Admin Menu</button>
          <button onClick={() => setActiveView("orders")}>Customer Orders</button>
          <button onClick={() => setActiveView("reservations")}>Customer Reservations</button>
          {localStorage.getItem("token") && <LogoutButton />}
        </nav>
      </header>

      <main>
        {renderView()}
      </main>
    </>
  );
};

export default AdminHeader;
