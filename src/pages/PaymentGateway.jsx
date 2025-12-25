
import React, { useState,useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from 'uuid';  // npm i uuid
import { CartContext } from "../context/CartContext"; 
import "../App.css";

function PaymentGateway() {
    const location = useLocation();
    const navigate = useNavigate();
    const { customer, item, cart, mode, total } = location.state || {};
    console.log("🛒 PaymentGateway received:", location.state);  // ✅ ADD THIS
    console.log("Total:", total);  // ✅ ADD THIS
    const [loading, setLoading] = useState(false);
    const [method, setMethod] = useState("UPI"); // "UPI" or "CARD"
    if (!total) {
        return <p>No payment data found. Please start checkout again.</p>;
    }



    const handleEditAddress = () => {
        navigate("/checkout", {
            state: {
                mode,
                item,
                cart,
                editMode: true,      // tells CheckoutPage we are editing
                customer,            // you can use this later to prefill
            },
        });
    };
    const { clearCart } = useContext(CartContext); 



    const handlePayment = async () => {
        setLoading(true);

        // Simulate payment processing (3 seconds)
        await new Promise(resolve => setTimeout(resolve, 3000));

        // Generate order ID
        const orderId = `ORD-${uuidv4().slice(0, 8).toUpperCase()}`;
        clearCart();
    console.log("🛒 Cart cleared in PaymentGateway! (9 items removed)");

        navigate("/order-confirmation", {
            state: {
                orderId,
                customer,
                item,
                cart,
                total,
                method,
                status: "SUCCESS"
            }
        });

        setLoading(false);
    };

    return (
        <div className="payment-page">
            <h1>💳 Payment</h1>

            <div className="payment-methods">
                <button
                    type="button"
                    className={`method-card ${method === "UPI" ? "active" : ""}`}
                    onClick={() => setMethod("UPI")}
                >
                    <h3>UPI</h3>
                    <p>Pay using UPI apps (PhonePe, GPay, Paytm)</p>
                </button>

                <button
                    type="button"
                    className={`method-card ${method === "CARD" ? "active" : ""}`}
                    onClick={() => setMethod("CARD")}
                >
                    <h3>Card</h3>
                    <p>Pay using Credit / Debit card</p>
                </button>
                <p className="pay-amount">Amount to pay: ₹{total}</p>

            </div>


            <button
                onClick={handlePayment}
                disabled={loading}
                className="pay-now-btn"
            >
                {loading ? "Processing..." : `Pay ₹${total}`}
            </button>
        </div>
    );
}
export default PaymentGateway;