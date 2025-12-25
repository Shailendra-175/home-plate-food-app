import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import CartBadge from "../components/CartBadge";

function Cart() {
  const { cart, increaseQuantity, decreaseQuantity, removeFromCart, clearCart } =
    useContext(CartContext);
  const navigate = useNavigate();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckoutAll = () => {
    console.log("Checkout all items:", cart);
  };

  const handleBuyNowFromCart = () => {
    if (cart.length === 0) return;
    // Pass entire cart to checkout flow
    navigate("/checkout", {
      state: {
         cart: cart, 
        mode: "BUY_NOW_CART",
          total: total  
      }
    });
  };

  return (
    <section className="cart-page">
      <div className="cart-page-header">
         
      <h1>Your <CartBadge /> </h1>   
       </div>
      {cart.length === 0 ? (
        <p>Your cart is empty!</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              {item.image && (
                <img src={item.image} alt={item.name} className="cart-item-image" />
              )}
              <div className="cart-item-details">
                <h3>{item.name}</h3>
                <p>₹{item.price.toFixed(2)} each</p>

                {/* ✅ QUANTITY CONTROLS */}
                <div className="qty-controls">
                    <div className="cart-actions-row">
                  <button
                    onClick={() => decreaseQuantity(item.id)}
                    className="qty-btn"
                    disabled={item.quantity <= 1}
                  >
                    -
                  </button>
                  <span className="qty-number">{item.quantity}</span>
                  <button
                    onClick={() => increaseQuantity(item.id)}
                    className="qty-btn"
                  >
                    +
                  </button>
                </div>

                <p className="item-total">
                  Total: ₹{(item.price * item.quantity).toFixed(2)}
                </p>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="remove-btn"
                >
                  Remove
                </button>
                </div>
              </div>
            </div>
          ))}

          <h2>Total: ₹{total}</h2>
          <button className="checkout-btn" onClick={handleCheckoutAll}>
            Checkout
          </button>
          <button
            className="buy-now-btn"
            onClick={handleBuyNowFromCart}
          >
            Buy Now
          </button>
        </>
      )}
    </section>
  );
}

export default Cart;
