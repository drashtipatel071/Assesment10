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
  }

  return (
    <div className="grid">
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
    </div>
  );
}