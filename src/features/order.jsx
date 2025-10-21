import React, { useContext, useState, useEffect } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
import "../styles/order.css";
import Footer from "../components/footer";
 
export default function Order() {
  const { cart, removeItem, clearCart } = useContext(CartContext);
  const [orderType, setOrderType] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [error, setError] = useState("");
  const [token, setToken] = useState(null); //  store token locally in component state
 
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (storedToken) {
      setToken(storedToken);
    } else {
      setError("Authentication token missing. Please log in again.");
    }
  }, []);
 
  const calculateTotal = () =>
    cart.reduce((total, item) => total + item.price * (item.quantity || 1), 0);
 
  const groupedCart = cart.reduce((acc, item) => {
    const existingItem = acc.find((i) => i.title === item.title);
    if (existingItem) {
      existingItem.quantity = (existingItem.quantity || 1) + 1;
    } else {
      acc.push({ ...item, quantity: 1 });
    }
    return acc;
  }, []);
 
  const submitOrder = async () => {
    if (!orderType) {
      setError("Please select an order type.");
      return;
    }
 
    if (!token) {
      setError("Authentication token missing. Please log in again.");
      return;
    }
 
    setIsSubmitting(true);SVGFEMergeElement
    setError("");
    setSubmitSuccess(false);
 
    const totalAmount = calculateTotal();
    const taxAmount = totalAmount * 0.15;
    const finalAmount = totalAmount + taxAmount;

 
    const orderData = {
      orderType: orderType,
      totalAmount: totalAmount.toFixed(2),
      taxAmount: taxAmount.toFixed(2),
      finalAmount: finalAmount.toFixed(2),
      orderStatus: "Received",
      items: groupedCart.map((item) => ({
        itemId: item.itemId,
        quantity: item.quantity,
      })),
    };
 
    try {
      const res = await fetch("https://localhost:7264/api/Orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
          "Authentication": `Bearer ${token}`,
        },
        body: JSON.stringify(orderData),
      });
      if (res.ok) {
        setSubmitSuccess(true);
        clearCart();
      } else {
        const errData = await res.json();
        setError(errData.message || "Failed to submit order.");
      }
    } catch (err) {
      setError("Error connecting to server.");
      
    } finally {
      setIsSubmitting(false);
    }
  };
 
  return (
    <div>
      <div className="order-container">
        <h1 className="order-title">Your Cart</h1>
 
       {submitSuccess && (
  <p className="success-text">Order placed successfully!</p>
)}

{cart.length === 0 && !submitSuccess ? (
  <div className="empty-cart">
    <p>Your cart is empty.</p>
    <Link className="back-link" to="/menu">
      Back to menu
    </Link>
  </div>
)    : (
          <>
            <ul className="cart-list">
              {groupedCart.map((item, idx) => (
                <li key={idx} className="cart-item">
                  <div className="cart-item-details">
                    <strong>{item.title}</strong>
                  </div>
                  <div className="cart-item-subtotal">
                    R{(item.price * (item.quantity || 2)).toFixed(1)}
                  </div>
                  <button className="remove-btn" onClick={() => removeItem(idx)}>
                    Remove
                  </button>
                </li>
              ))}
            </ul>
 
            <div className="cart-total">
              <h3>Total: R{calculateTotal().toFixed(1)}</h3>
            </div>
 
            <div className="order-type-section">
              <label htmlFor="orderType"><strong>Select Order Type:</strong></label>
              <select
                id="orderType"
                value={orderType}
                onChange={(e) => setOrderType(e.target.value)}
                className="order-type-select"
              >
                <option value="">-- Select --</option>
                <option value="in-store">Pick-Up</option>
                <option value="online">Delivery</option>
              </select>
            </div>
 
            {error && <p className="error-text">{error}</p>}
            
            <div className="cart-actions">
              <button className="clear-btn" onClick={clearCart}>
                Clear Cart
              </button>
              <Link to="/menu" className="continue-link">
                Continue Shopping
              </Link>
            </div>
 
            <button
              className="submit-order-btn"
              onClick={submitOrder}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Submit Order"}
            </button>
          </>
        )}
      </div>
      <Footer />
    </div>
  );
}