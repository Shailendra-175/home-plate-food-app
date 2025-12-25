import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom"; 
import proteinSnacks from "../data/proteinSnacks";
import "../App.css"; // Import CSS

function ProteinSnacksCart() {
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();
  return (
    <div className="protein-snacks-cart">
      <h1 className="pscart-heading">Protein-Rich Snacks</h1>
      <div className="pscart-grid">
        {proteinSnacks.map((snack, index) => (
          <div key={index} className="pscart-card">
            <img src={snack.image} alt={snack.name} className="pscart-image" />
            <h3 className="pscart-name">{snack.name}</h3>
            <p className="pscart-price">₹{snack.price}</p>
            <button className="pscart-button"
            onClick={() =>{
                addToCart({
                  id: snack.id || snack.name,
                  name: snack.name,
                  price: snack.price,
                  image: snack.image,
                });
                navigate("/cart");
              }}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProteinSnacksCart;
