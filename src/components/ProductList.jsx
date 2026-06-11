// src/components/ProductList.jsx

import React from "react";
import ProductCard from "./ProductCard";
import EmptyState from "./EmptyState";

export default function ProductList({ products }) {
  if (products.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </div>
  );
}