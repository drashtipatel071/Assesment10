import React from "react";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="card">
      <div className="imgBox">
        <img src={product.image} alt={product.title} />
      </div>

      <h3>{product.title.slice(0, 35)}...</h3>
      <p className="category">{product.category}</p>

      <div className="bottom">
        <h4>$ {product.price}</h4>
        <button onClick={() => addToCart(product)}>Add</button>
      </div>
    </div>
  );
}