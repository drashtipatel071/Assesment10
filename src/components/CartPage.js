import React from "react";
import { useCart } from "../context/CartContext";

export default function CartPage({ onShowToast }) {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const tax = subtotal * 0.08;
  const shipping = subtotal > 150 ? 0 : subtotal > 0 ? 15 : 0;
  const total = subtotal + tax + shipping;

  const handleCheckout = () => {
    if (cart.length === 0) return;
    clearCart();
    if (onShowToast) {
      onShowToast("Order placed successfully! Thank you for shopping with us. 🎉");
    }
  };

  return (
    <div className="cartPage">
      <h2>🛒 Your Shopping Cart</h2>

      {cart.length === 0 ? (
        <div className="empty-cart-state">
          <p>Your cart is empty. Start adding some premium products!</p>
        </div>
      ) : (
        <div className="cart-grid-container">
          {/* Cart Items List */}
          <div className="cart-items-list">
            {cart.map((item) => (
              <div className="cartItem" key={item.id}>
                <img src={item.image} alt={item.title} />

                <div className="cartItem-details">
                  <h3>{item.title}</h3>
                  <p className="cartItem-price">${Number(item.price).toFixed(2)}</p>

                  <div className="cartItem-actions">
                    <div className="qty-selector">
                      <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                    </div>

                    <button 
                      className="cartItem-remove-btn"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Cart Summary Card */}
          <div className="cart-summary-card">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Estimated Tax (8%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-row total-row">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <p className="shipping-hint">
              {subtotal < 150 
                ? `Add $${(150 - subtotal).toFixed(2)} more for FREE shipping!`
                : "Your order qualifies for FREE shipping!"}
            </p>

            <button className="checkout-btn" onClick={handleCheckout}>
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}