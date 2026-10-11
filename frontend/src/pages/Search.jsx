import React, { useState } from "react";
import SearchBox from "./SearchComponent/SearchBox/SearchBox";
import Results from "./SearchComponent/Results/Results";
import Analytics from "./SearchComponent/Analytics/Analytics";
import "./search.css";

export default function Search() {
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [results, setResults] = useState([]);

  const handleSearch = async (filters) => {
    setHasSearched(true);
    setSelectedRow(null);

    try {
      const response = await fetch("/api/search/compositions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(filters),
      });

      if (!response.ok) {
        throw new Error(`Search failed: ${response.status} `);
      }

      const data = await response.json();
      setResults(data.results ?? []);
    } catch (error) {
      console.error("Search error:", error);
      setResults([]);
      alert("Search failed. Please try again.");
    }
  };

  const handleReset = () => {
    setHasSearched(false);
    setSelectedRow(null);
    setResults([]);
  };

  const handleView = (row) => {
    setSelectedRow(row);
  };

  const handleCloseAnalytics = () => {
    setSelectedRow(null);
  };

  return (
    <div className="search-page">
      <SearchBox onSearch={handleSearch} onReset={handleReset} />

      {hasSearched && (
        <Results
          results={results}
          onView={handleView}
          selectedId={selectedRow?.id ?? null}
        />
      )}

      {selectedRow && (
        <Analytics
          composition={selectedRow}
          onClose={handleCloseAnalytics}
        />
      )}
    </div>
  );
}