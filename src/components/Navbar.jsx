import React from "react";
import { useCart } from "../context/CartContext";

export default function Navbar({ setPage, currentPage }) {
  const { cart } = useCart();

  return (
    <nav className="navbar">
      <div className="logo" onClick={() => setPage("home")}>
        <span>🛒</span> ProShop
      </div>

      <div className="navLinks">
        <button
          className={currentPage === "home" ? "active" : ""}
          onClick={() => setPage("home")}
        >
          🏠 Home
        </button>

        <button
          className={currentPage === "contact" ? "active" : ""}
          onClick={() => setPage("contact")}
        >
          📞 Contact
        </button>

        <button
          className={`cartBtn ${currentPage === "cart" ? "active" : ""}`}
          onClick={() => setPage("cart")}
        >
          🛒 Cart
          {cart.length > 0 && <span className="cartBadge">{cart.length}</span>}
        </button>
      </div>
    </nav>
  );
}