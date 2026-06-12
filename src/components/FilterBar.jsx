// src/components/FilterBar.jsx

import React from "react";

export default function FilterBar({
  category,
  setCategory,
  sort,
  setSort,
  categories,
}) {
  return (
    <div className="filter-container">
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        {categories.map((cat) => (
          <option
            key={cat}
            value={cat}
          >
            {cat}
          </option>
        ))}
      </select>

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="">
          Sort Products
        </option>

        <option value="low">
          Price Low → High
        </option>

        <option value="high">
          Price High → Low
        </option>

        <option value="rating">
          Top Rating
        </option>
      </select>
    </div>
  );
}