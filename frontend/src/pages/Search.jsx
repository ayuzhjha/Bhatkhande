import React, { useState } from "react";
import SearchBox from "./SearchComponent/SearchBox/SearchBox";
import Results from "./SearchComponent/Results/Results";
import Analytics from "./SearchComponent/Analytics/Analytics";
import "./search.css";

/**
 * Search
 * ------
 * Root page. Owns only the two things every child needs to be coordinated on:
 *   - hasSearched   -> whether the Results section should be visible at all
 *   - selectedRow   -> which composition's Analytics panel (if any) is open
 *
 * SearchBox, Results and Analytics are otherwise self-contained (own state,
 * own markup, own CSS) so each can be dropped into another page on its own.
 *
 * Flow:
 *   1. Only the search form is visible.
 *   2. User clicks "Search" -> Results table appears below the (now collapsed) form.
 *   3. User clicks the eye icon on a row -> Analytics for that file appears below Results.
 */
export default function Search() {
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);

  const handleSearch = () => {
    setHasSearched(true);
    // Start a new search fresh -> close any previously open analytics panel
    setSelectedRow(null);
  };

  const handleReset = () => {
    setHasSearched(false);
    setSelectedRow(null);
  };

  const handleView = (row) => {
    setSelectedRow(row);
  };

  const handleCloseAnalytics = () => setSelectedRow(null);

  return (
    <div className="search-page">
      <SearchBox onSearch={handleSearch} onReset={handleReset} />

      {hasSearched && (
        <Results onView={handleView} selectedId={selectedRow?.id ?? null} />
      )}

      {selectedRow && (
        <Analytics composition={selectedRow} onClose={handleCloseAnalytics} />
      )}
    </div>
  );
}
