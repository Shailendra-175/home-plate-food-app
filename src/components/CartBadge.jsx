import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

function CartBadge() {
  const { getCartCount } = useContext(CartContext);
  const count = getCartCount();

  return (
    <Link to="/cart" className="cart-wrapper">
        <span className="cart-label">Cart</span>
      <div className="cart-icon-wrapper">
        {/* cart icon */}
        <span className="cart-icon">🛒</span>

        {/* count inside cart */}
      {count > 0 && <span className="cart-count">{count}</span>}

      </div>
    
    </Link>
  );
}

export default CartBadge;
