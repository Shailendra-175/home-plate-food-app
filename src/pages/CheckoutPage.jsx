import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import CheckoutDetails from "../components/CheckoutDetails";

function CheckoutPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const { mode, item, cart, editMode } = location.state || {};

  const [step, setStep] = useState(editMode ? "address" : "address");
  const [orderData, setOrderData] = useState(null);

  const handleConfirm = async ({ customer, item: selectedItem }) => {
    console.log("🔍 Full cart:", cart);
   console.log("🛒 Cart total calculation:", cart.reduce((sum, it) => sum + it.price * it.quantity, 0));

    const activeItem = selectedItem || cart?.[0] || item || null;

    const total = cart && cart.length > 0
      ? cart.reduce((sum, it) => sum + it.price * (it.quantity || 1), 0)
      : selectedItem ? selectedItem.price * (selectedItem.quantity || 1) : 0;
       console.log("🔍 TOTAL CALCULATED:", total);
    const data = { customer, 
      item: selectedItem || cart?.[0] || item,
       cart: cart || [],
        mode,
         total };
    setOrderData(data);
    navigate("/payment", { state: data });

  };

  return (
    <section className="checkout-page">
      <div className="checkout-container">
        {!item && !cart && (
          <p>No plan found for checkout. Please go back and select a subscription.</p>
        )}
        <CheckoutDetails
          initialItem={item || cart?.[0] || null}
           onConfirm={handleConfirm}
        />
      </div>
    </section>
  );
}

export default CheckoutPage;
