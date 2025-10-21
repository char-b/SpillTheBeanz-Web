import React from "react";
import { useLocation, Link } from "react-router-dom";
import "../styles/checkout.css";

export default function PaymentSuccess() {
  const { state } = useLocation();
  const total = state?.total || 0;

  return (
    <div className="payment-result success">
      <h2>Payment Successful</h2>
      <p>Your payment of R {total.toFixed(2)} has been processed.</p>
      <Link to="/menu" className="continue-link">
        Back to Menu
      </Link>
    </div>
  );
}