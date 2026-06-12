import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import Loader from "./components/Loader";
import CartPage from "./components/CartPage";
import ContactPage from "./components/ContactPage";
import HomePage from "./components/HomePage";
import CustomDropdown from "./components/CustomDropdown";
import ProductDetailsModal from "./components/ProductDetailsModal";
import Toast from "./components/Toast";
import { CartProvider } from "./context/CartContext";
import { fetchProducts } from "./services/api";
import "./App.css";

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("");

  // ADVANCED STATES
  const [page, setPage] = useState("home");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    fetchProducts()
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to fetch products. Please try again later.");
        setLoading(false);
      });
  }, []);

  const categoryOptions = [
    { value: "all", label: "All Categories" },
    { value: "men's clothing", label: "Men's Clothing" },
    { value: "women's clothing", label: "Women's Clothing" },
    { value: "electronics", label: "Electronics" },
    { value: "jewelery", label: "Jewelry" }
  ];

  const sortOptions = [
    { value: "", label: "Sort By" },
    { value: "low", label: "Price: Low to High" },
    { value: "high", label: "Price: High to Low" },
    { value: "rating", label: "Rating: High to Low" }
  ];

  const triggerToast = (msg) => {
    setToastMessage(""); // clear previous immediately
    setTimeout(() => {
      setToastMessage(msg);
    }, 50);
  };

  return (
    <CartProvider>
      <div className="app">
        {/* Animated Background Bubbles */}
        <div className="bg-bubbles">
          <div className="bubble bubble-1"></div>
          <div className="bubble bubble-2"></div>
        </div>

        <Navbar
          setPage={setPage}
          currentPage={page}
        />

        {loading ? (
          <Loader />
        ) : error ? (
          <div className="error-container">
            <h2>Error</h2>
            <p>{error}</p>
          </div>
        ) : page === "home" ? (
          <>
            <HomePage />
            
            {/* Search and Custom Dropdowns Filter Bar */}
            <div className="search-filter-bar">
              <div className="search-box-container">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <span className="search-icon">🔍</span>
              </div>
              
              <div className="filters-container">
                <CustomDropdown
                  options={categoryOptions}
                  value={category}
                  onChange={setCategory}
                  placeholder="All Categories"
                />

                <CustomDropdown
                  options={sortOptions}
                  value={sort}
                  onChange={setSort}
                  placeholder="Sort By"
                />
              </div>
            </div>

            <ProductList
              products={products}
              search={search}
              category={category}
              sort={sort}
              onViewDetails={setSelectedProduct}
              onShowToast={triggerToast}
            />
          </>
        ) : page === "cart" ? (
          <CartPage onShowToast={triggerToast} />
        ) : (
          <ContactPage />
        )}

        {/* Global Details Modal */}
        <ProductDetailsModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onShowToast={triggerToast}
        />

        {/* Global Toast Notification */}
        <Toast
          message={toastMessage}
          onClose={() => setToastMessage("")}
        />
      </div>
    </CartProvider>
  );
}