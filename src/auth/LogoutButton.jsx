// components/LogoutButton.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

export default function LogoutButton() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    alert("You’ve been logged out.");
    navigate("/login");

  };

  return (
    <button onClick={handleLogout} className="btn-logout">
      Logout
    </button>
  );
}
