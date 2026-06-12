import React from "react";
import ProductCard from "./ProductCard";
import EmptyState from "./EmptyState";

export default function ProductList({
  products,
  search,
  category,
  sort,
  onViewDetails,
  onShowToast,
}) {
  let filtered = [...products];

  // Search by title and category
  if (search) {
    const query = search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.title.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
    );
  }

  // Category filter
  if (category && category !== "all") {
    filtered = filtered.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
  }

  // Sorting
  if (sort === "low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sort === "rating") {
    filtered.sort((a, b) => {
      const rateA = a.rating && typeof a.rating === "object" ? a.rating.rate : (a.rating || 0);
      const rateB = b.rating && typeof b.rating === "object" ? b.rating.rate : (b.rating || 0);
      return rateB - rateA;
    });
  }

  if (filtered.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="grid">
      {filtered.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onViewDetails={onViewDetails}
          onShowToast={onShowToast}
        />
      ))}
    </div>
  );
}