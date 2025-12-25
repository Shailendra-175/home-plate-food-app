import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import snacksData from "../data/snacksData";

function Snacks() {
  const { addToCart } = useContext(CartContext);

  return (
    <section className="snacks-page">
      <h1>Healthy Snacks for Kids 🍎</h1>
      <div className="snack-grid">
        {snacksData.map((snack) => (
          <div key={snack.id} className="snack-card">
            <img src={snack.image} alt={snack.name} />
            <h3>{snack.name}</h3>
            <p>{snack.description}</p>
            <p className="price">₹{snack.price}</p>
            <button onClick={() => addToCart(snack)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Snacks;
