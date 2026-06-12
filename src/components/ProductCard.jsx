<<<<<<< HEAD
// src/components/ProductCard.jsx

import React from "react";

export default function ProductCard({ product }) {
  return (
    <div className="card">
      <div className="image-box">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
        />

        <span className="stock">
          {product.stock}
        </span>
      </div>

      <div className="card-body">
        <h2>{product.title}</h2>

        <span className="badge">
          {product.category}
        </span>

        <div className="card-info">
          <h3>
            ${product.price.toLocaleString()}
          </h3>

          <p>⭐ {product.rating}</p>
        </div>

        <button type="button">
          View Product
        </button>
=======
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
>>>>>>> 299fb121ab8fbac17b3fcf6abba82709f787b8e0
      </div>
    </div>
  );
}