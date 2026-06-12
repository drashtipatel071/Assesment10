import React from "react";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product, onViewDetails, onShowToast }) {
  const { addToCart } = useCart();
  
  const ratingRate = product.rating && typeof product.rating === "object" 
    ? product.rating.rate 
    : (product.rating || 0);
    
  const stockStatus = product.stock || (product.id % 7 === 0 ? "Limited" : "In Stock");

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
    if (onShowToast) {
      onShowToast(`Added "${product.title.slice(0, 20)}..." to cart!`);
    }
  };

  return (
    <div className="card" onClick={() => onViewDetails && onViewDetails(product)}>
      <div className="image-box">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
        />

        <span className={`stock ${stockStatus.toLowerCase().replace(" ", "-")}`}>
          {stockStatus}
        </span>
      </div>

      <div className="card-body">
        <h2 title={product.title}>
          {product.title.length > 40 ? `${product.title.slice(0, 40)}...` : product.title}
        </h2>

        <span className="badge">
          {product.category}
        </span>

        <div className="card-info">
          <h3>
            ${Number(product.price).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </h3>

          <p>⭐ {ratingRate}</p>
        </div>

        <button type="button" onClick={handleAddToCart}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}