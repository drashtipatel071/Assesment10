// src/components/EmptyState.jsx

import React from "react";

export default function EmptyState() {
  return (
    <div className="empty">
      <h1>No Products Found</h1>

      <p>
        Try changing search or filter
      </p>
    </div>
  );
}