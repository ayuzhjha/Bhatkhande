import React, { useState } from "react";
import "./Search.css";

// --- Static option lists (swap these for API data / props as needed) ---
const RAAG_OPTIONS = ["Yaman", "Bhairav", "Bhupali", "Bageshri", "Malkauns", "Kafi", "Todi", "Bhairavi"];
const TAAL_OPTIONS = ["Teentaal", "Ektaal", "Jhaptaal", "Rupak", "Dadra", "Keherwa"];
const VADI_OPTIONS = ["Sa", "Re", "Ga", "Ma", "Pa", "Dha", "Ni"];
const SAMVADI_OPTIONS = ["Sa", "Re", "Ga", "Ma", "Pa", "Dha", "Ni"];
const THAAT_OPTIONS = ["Bilawal", "Kalyan", "Khamaj", "Bhairav", "Bhairavi", "Kafi", "Asavari", "Todi", "Purvi", "Marwa"];
const JAATI_OPTIONS = ["Audav", "Shadav", "Sampoorna"];
const NOTATION_OPTIONS = ["Bhatkhande", "Paluskar"];

function FilterSelect({ label, value, onChange, options }) {
  return (
    <div className="search-field">
      <label className="search-label">{label}</label>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="search-select">
        <option value="">Select {label}</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function Search() {
  const [filters, setFilters] = useState({
    raag: "",
    taal: "",
    vadi: "",
    samvadi: "",
    thaat: "",
    jaati: "",
    notation: "",
    yearFrom: "",
    yearTo: "",
    searchText: "",
    onlyWithPakad: false,
  });

  const update = (key) => (value) => setFilters((f) => ({ ...f, [key]: value }));

  const handleReset = () =>
    setFilters({
      raag: "",
      taal: "",
      vadi: "",
      samvadi: "",
      thaat: "",
      jaati: "",
      notation: "",
      yearFrom: "",
      yearTo: "",
      searchText: "",
      onlyWithPakad: false,
    });

  const handleSearch = () => {
    // Wire this up to your actual search/query logic (API call, context, router state, etc.)
    console.log("Search with filters:", filters);
  };

  return (
    <div className="search-page">
      <div className="search-card">
        <h1 className="search-title">Search Compositions</h1>

        {/* Row 1 */}
        <div className="search-grid">
          <FilterSelect label="Raag" value={filters.raag} onChange={update("raag")} options={RAAG_OPTIONS} />
          <FilterSelect label="Taal" value={filters.taal} onChange={update("taal")} options={TAAL_OPTIONS} />
          <FilterSelect label="Vadi" value={filters.vadi} onChange={update("vadi")} options={VADI_OPTIONS} />
          <FilterSelect label="Samvadi" value={filters.samvadi} onChange={update("samvadi")} options={SAMVADI_OPTIONS} />
        </div>

        {/* Row 2 */}
        <div className="search-grid">
          <FilterSelect label="Thaat" value={filters.thaat} onChange={update("thaat")} options={THAAT_OPTIONS} />
          <FilterSelect label="Jaati" value={filters.jaati} onChange={update("jaati")} options={JAATI_OPTIONS} />
          <FilterSelect
            label="Notation System"
            value={filters.notation}
            onChange={update("notation")}
            options={NOTATION_OPTIONS}
          />
          <div className="search-field">
            <label className="search-label">Year (From - To)</label>
            <div className="search-date-row">
              <div className="search-date-input-wrap">
                <input
                  type="text"
                  value={filters.yearFrom}
                  onChange={(e) => update("yearFrom")(e.target.value)}
                  placeholder="From"
                  className="search-date-input"
                />
                <svg className="search-icon-inline search-date-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
              </div>
              <span className="search-date-sep">-</span>
              <div className="search-date-input-wrap">
                <input
                  type="text"
                  value={filters.yearTo}
                  onChange={(e) => update("yearTo")(e.target.value)}
                  placeholder="To"
                  className="search-date-input"
                />
                <svg className="search-icon-inline search-date-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Search by text row + actions, all on one line like the reference */}
        <div className="search-text-block">
          <label className="search-label">Search by Text</label>
          <div className="search-text-row">
            <div className="search-text-input-wrap">
              <input
                type="text"
                value={filters.searchText}
                onChange={(e) => update("searchText")(e.target.value)}
                placeholder="Search in Raag Name / Pakad / Note..."
                className="search-text-input"
              />
              <svg className="search-icon-inline search-text-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </div>
            <label className="search-checkbox-label">
              <input
                type="checkbox"
                checked={filters.onlyWithPakad}
                onChange={(e) => update("onlyWithPakad")(e.target.checked)}
                className="search-checkbox"
              />
              Show only compositions with Pakad
            </label>

            <div className="search-actions">
              <button onClick={handleSearch} className="search-btn search-btn-primary">
                <svg className="search-icon-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="7" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                Search
              </button>
              <button onClick={handleReset} className="search-btn search-btn-secondary">
                <svg className="search-icon-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="1 4 1 10 7 10" />
                  <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
                </svg>
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

