import React, { useContext, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { CartContext } from "../context/CartContext"; 
import "../App.css";

function OrderConfirmation() {
  const location = useLocation();
   const { clearCart } = useContext(CartContext); 
  const { customer, item, mode } = location.state || {};

  if (!customer || !item) {
    return (
      <div className="cart-page">
        <h1>Order Not Found</h1>
        <Link to="/" className="subscribe-btn veg-btn">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <section className="order-confirmation">
      <div className="confirmation-container">
        <div className="success-icon">✅</div>
        
        <h1>Order Confirmed!</h1>
        <p className="confirmation-message">
          Thank you <strong>{customer.fullName}</strong>! Your order has been placed successfully.
        </p>

        {/* Order Summary */}
        <div className="order-summary">
          <h3>Order Details</h3>
          <div className="summary-item">
            <span>Plan:</span>
            <strong>{item.name}</strong>
          </div>
          <div className="summary-item">
            <span>Price:</span>
            <strong>₹{item.price}</strong>
          </div>
          <div className="summary-item">
            <span>Type:</span>
            <strong>{mode === "BUY_NOW" ? "Buy Now" : "Cart Checkout"}</strong>
          </div>
        </div>

        {/* Delivery Address */}
        <div className="delivery-info">
          <h3>📍 Delivery To:</h3>
          <p><strong>{customer.fullName}</strong></p>
          <p>{customer.address}</p>
          {customer.landmark && <p><em>Landmark: {customer.landmark}</em></p>}
          <p>{customer.city}, {customer.state} - {customer.pincode}</p>
          <p>📱 {customer.mobile}</p>
          {customer.mapLink && (
            <p>
              <a href={customer.mapLink} target="_blank" rel="noopener noreferrer">
                🗺️ View on Google Maps
              </a>
            </p>
          )}
        </div>

        <div className="confirmation-actions">
          <Link to="/" className="subscribe-btn veg-btn">
            ← Back to Home
          </Link>
          <Link to="/cart" className="subscribe-btn nonveg-btn">
            View Cart
          </Link>
        </div>

        <p className="support-text">
          We'll contact you on {customer.mobile} to confirm delivery schedule.
        </p>
      </div>
    </section>
  );
}

export default OrderConfirmation;
