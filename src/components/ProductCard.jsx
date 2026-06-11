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
      </div>
    </div>
  );
}