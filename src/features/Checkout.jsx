import React, { useContext } from "react";
import { CartContext } from "../context/CartContext.jsx";
import { useNavigate } from "react-router-dom";
import "../styles/checkout.css";

export default function Checkout() {
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * (item.quantity || 1),
    0
  );

  const proceedToPayment = () => {
    navigate("/payment", {
      state: { total: totalPrice },
    });
  };

  return (
    <div className="checkout-summary">
      <h2>Order Summary</h2>
      {cart.map((item) => (
        <div key={item.id} className="summary-item">
          <span>
            {item.name} x{item.quantity || 1}
          </span>
          <span>R {(item.price * (item.quantity || 1)).toFixed(2)}</span>
        </div>
      ))}
      <div className="summary-total">
        <span>Total:</span>
        <span>R {totalPrice.toFixed(2)}</span>
      </div>

      <button
        className="pay-btn"
        onClick={proceedToPayment}
        disabled={!cart.length}
      >
        Proceed to Payment
      </button>
    </div>
  );
}