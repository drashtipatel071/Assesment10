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
          category={category}
          setCategory={setCategory}
          sort={sort}
          setSort={setSort}
          categories={categories}
        />
      </div>

      <ProductList products={filteredProducts} />
    </div>
  );
}