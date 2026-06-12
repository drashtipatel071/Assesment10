import React, { useState } from "react";
import { useCart } from "../context/CartContext";

export default function ProductDetailsModal({ product, onClose, onShowToast }) {
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  if (!product) return null;

  const ratingRate = product.rating && typeof product.rating === "object" 
    ? product.rating.rate 
    : (product.rating || 0);
    
  const ratingCount = product.rating && typeof product.rating === "object" 
    ? product.rating.count 
    : null;
    
  const stockStatus = product.stock || (product.id % 7 === 0 ? "Limited" : "In Stock");

  const handleAddToCart = () => {
    addToCart(product, qty);
    if (onShowToast) {
      onShowToast(`Added ${qty} × ${product.title.slice(0, 20)}... to cart!`);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>&times;</button>

        <div className="modal-grid">
          <div className="modal-image-container">
            <img src={product.image} alt={product.title} />
          </div>

          <div className="modal-info">
            <span className="modal-category">{product.category}</span>
            <h1 className="modal-title">{product.title}</h1>

            <div className="modal-rating">
              <span className="stars">⭐ {ratingRate}</span>
              {ratingCount !== null && (
                <span className="reviews">({ratingCount} verified reviews)</span>
              )}
              <span className={`modal-stock ${stockStatus.toLowerCase().replace(" ", "-")}`}>
                {stockStatus}
              </span>
            </div>

            <div className="modal-price">${Number(product.price).toFixed(2)}</div>

            <div className="modal-description">
              <h3>Description</h3>
              <p>{product.description || "This premium item is crafted with outstanding care and top-tier materials to deliver exceptional value and style."}</p>
            </div>

            <div className="modal-actions">
              <div className="qty-selector">
                <button onClick={() => setQty(Math.max(1, qty - 1))}>-</button>
                <span>{qty}</span>
                <button onClick={() => setQty(Math.min(10, qty + 1))}>+</button>
              </div>

              <button className="modal-add-btn" onClick={handleAddToCart}>
                🛒 Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
