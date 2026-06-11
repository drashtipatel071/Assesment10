import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import Loader from "./components/Loader";
import CartPage from "./components/CartPage";
import HomePage from "./components/HomePage";
import ContactPage from "./components/ContactPage";
import { CartProvider } from "./context/CartContext";
import "./App.css";

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("");

  // PAGE STATE
  const [page, setPage] = useState("home");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  return (
    <CartProvider>
      <div className="app">
        <Navbar
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          sort={sort}
          setSort={setSort}
          setPage={setPage}
        />

        {loading ? (
          <Loader />
        ) : page === "home" ? (
          <ProductList
            products={products}
            search={search}
            category={category}
            sort={sort}
          />
        ) : page === "cart" ? (
          <CartPage />
        ) : (
          <ContactPage />
        )}
      </div>
    </CartProvider>
  );
}