import React from "react";
import { useCart } from "../context/CartContext";

export default function Navbar({
  search,
  setSearch,
  category,
  setCategory,
  sort,
  setSort,
  setPage,
}) {
  const { cart } = useCart();

  return (
    <nav className="navbar">
      <h2>🛒 ProShop</h2>

      {/* SEARCH */}
      <input
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* NAVIGATION BUTTONS */}
      <div className="navLinks">
        <button onClick={() => setPage("home")}>
          🏠 Home
        </button>

        <button onClick={() => setPage("contact")}>
          📞 Contact
        </button>

    
      </div>

      {/* CATEGORY */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="all">All</option>
        <option value="men's clothing">Men</option>
        <option value="women's clothing">Women</option>
        <option value="electronics">Electronics</option>
        <option value="jewelery">Jewelry</option>
      </select>

      {/* SORT */}
      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="">Sort</option>
        <option value="low">Low → High</option>
        <option value="high">High → Low</option>
      </select>

      <button onClick={() => setPage("cart")}>
          🛒 Cart ({cart.length})
        </button>
    </nav>
  );
}