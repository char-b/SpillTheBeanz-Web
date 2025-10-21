import React from "react";
import { Link } from "react-router-dom";
import "../styles/checkout.css";

export default function PaymentFailure() {
  return (
    <div className="payment-result failure">
      <h2>Payment Failed</h2>
      <p>Something went wrong. Please try again or choose another payment method.</p>
      <Link to="/order" className="retry-link">
        Return to Order
      </Link>
    </div>
  );
};