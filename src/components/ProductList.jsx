<<<<<<< HEAD
// src/components/ProductList.jsx

import React from "react";
import ProductCard from "./ProductCard";
import EmptyState from "./EmptyState";

export default function ProductList({ products }) {
  if (products.length === 0) {
    return <EmptyState />;
=======
import React from "react";
import ProductCard from "./ProductCard";

export default function ProductList({
  products,
  search,
  category,
  sort,
}) {
  let filtered = [...products];

  // Search by title and category
  filtered = filtered.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  );

  // Category filter
  if (category !== "all") {
    filtered = filtered.filter(
      (p) => p.category === category
    );
  }

  // Sort by price
  if (sort === "low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filtered.sort((a, b) => b.price - a.price);
>>>>>>> 299fb121ab8fbac17b3fcf6abba82709f787b8e0
  }

  return (
    <div className="grid">
<<<<<<< HEAD
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
=======
      {filtered.length > 0 ? (
        filtered.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))
      ) : (
        <h2 className="noProducts">
          No products found
        </h2>
      )}
>>>>>>> 299fb121ab8fbac17b3fcf6abba82709f787b8e0
    </div>
  );
}