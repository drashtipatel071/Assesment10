<<<<<<< HEAD
// src/App.js

import React, { useState, useEffect } from "react";
import "./App.css";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";
import ProductList from "./components/ProductList";

import productsData from "./data/products";

export default function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");
  const [filteredProducts, setFilteredProducts] = useState(productsData);

  // Categories for Filter Dropdown
  const categories = [
    "All",
    ...new Set(productsData.map((item) => item.category)),
  ];

  // Assignment Requirement: useEffect for filtering
  useEffect(() => {
    let filtered = [...productsData];

    // SEARCH
    filtered = filtered.filter((item) => {
      const keyword = search.toLowerCase();

      return (
        item.title.toLowerCase().includes(keyword) ||
        item.category.toLowerCase().includes(keyword)
      );
    });

    // CATEGORY FILTER
    if (category !== "All") {
      filtered = filtered.filter(
        (item) => item.category === category
      );
    }

    // SORTING
    if (sort === "low") {
      filtered.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      filtered.sort((a, b) => b.price - a.price);
    }

    if (sort === "rating") {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    setFilteredProducts(filtered);
  }, [search, category, sort]);

  return (
    <div className="app">
      <Header />

      <div className="controls">
        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <FilterBar
=======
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
>>>>>>> 299fb121ab8fbac17b3fcf6abba82709f787b8e0
          category={category}
          setCategory={setCategory}
          sort={sort}
          setSort={setSort}
<<<<<<< HEAD
          categories={categories}
        />
      </div>

      <ProductList products={filteredProducts} />
    </div>
=======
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
>>>>>>> 299fb121ab8fbac17b3fcf6abba82709f787b8e0
  );
}