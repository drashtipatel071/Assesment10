// src/components/SearchBar.jsx

import React, { useRef, useEffect } from "react";

export default function SearchBar({ search, setSearch }) {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <div className="search-box">
      <input
        ref={inputRef}
        type="text"
        placeholder="Search mobile, laptop, watch..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}