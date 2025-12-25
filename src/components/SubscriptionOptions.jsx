import React from "react";
import "../App.css";

function SubscriptionOptions({ packageType = "Non-Veg", onAddToCart }) {
  const plans = [
    { id: "monthly", name: "1 Month", price: 6000},
    { id: "trial", name: "7 Days Trial", price: 1500},
  ];

  return (
    <div className="subscription-options">
               
      <div className="subscription-grid">
        {plans.map((plan) => (
          <div key={plan.id} className="subscription-card">
            <h3>{plan.name}</h3>
            <p className="price">₹{plan.price}/-</p>
            <button
              className="subscribe-btn"
              onClick={() => onAddToCart(plan, packageType)}
            >
              Subscribe
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SubscriptionOptions;
