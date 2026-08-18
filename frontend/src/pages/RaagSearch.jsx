import React, { useState } from "react";
import "./RaagSearch.css";
import Cards from "./RaagComponents/cards";

const THAAT_OPTIONS = ["Bilawal", "Kalyan", "Khamaj", "Bhairav", "Bhairavi", "Kafi", "Asavari", "Todi", "Purvi", "Marwa"];
const JAATI_OPTIONS = ["Audav", "Shadav", "Sampoorna"];
const VADI_OPTIONS = ["Sa", "Re", "Ga", "Ma", "Pa", "Dha", "Ni"];
const NOTATION_OPTIONS = ["Bhatkhande"];

function GridIcon() {
  return (
    <svg className="browse-icon-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

function ListIcon() {
  return (
    <svg className="browse-icon-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="8" y1="6" x2="21" y2="6" />
      <line x1="8" y1="12" x2="21" y2="12" />
      <line x1="8" y1="18" x2="21" y2="18" />
      <line x1="3" y1="6" x2="3.01" y2="6" />
      <line x1="3" y1="12" x2="3.01" y2="12" />
      <line x1="3" y1="18" x2="3.01" y2="18" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg className="browse-icon-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="7" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function ClearIcon() {
  return (
    <svg className="browse-icon-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="1 4 1 10 7 10" />
      <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
    </svg>
  );
}

function FilterSelect({ label, value, onChange, options, allLabel }) {
  return (
    <div className="browse-field">
      <label className="browse-label">{label}</label>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="browse-select">
        <option value="">{allLabel}</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function RaagSearch() {
  const [viewMode, setViewMode] = useState("grid");
  const [filters, setFilters] = useState({
    search: "",
    thaat: "",
    jaati: "",
    vadi: "",
    notation: "",
  });

  const update = (key) => (value) => setFilters((f) => ({ ...f, [key]: value }));

  const handleClearFilters = () =>
    setFilters({ search: "", thaat: "", jaati: "", vadi: "", notation: "" });

  return (
    <div className="browse-page">
      {/* Header */}
      <div className="browse-header">
        <div>
          <h1 className="browse-title">Browse Raag</h1>
          <p className="browse-subtitle">Explore raags in the dataset and their compositions</p>
        </div>
        <div className="browse-view-toggle">
          <button
            className={`browse-view-btn ${viewMode === "grid" ? "browse-view-btn-active" : ""}`}
            onClick={() => setViewMode("grid")}
          >
            <GridIcon />
            Grid View
          </button>
          <button
            className={`browse-view-btn ${viewMode === "list" ? "browse-view-btn-active" : ""}`}
            onClick={() => setViewMode("list")}
          >
            <ListIcon />
            List View
          </button>
        </div>
      </div>

      {/* Filter bar */}
      <div className="browse-filter-card">
        <div className="browse-search-wrap">
          <input
            type="text"
            value={filters.search}
            onChange={(e) => update("search")(e.target.value)}
            placeholder="Search Raag..."
            className="browse-search-input"
          />
          <span className="browse-search-icon">
            <SearchIcon />
          </span>
        </div>

        <FilterSelect label="Thaat" value={filters.thaat} onChange={update("thaat")} options={THAAT_OPTIONS} allLabel="All Thaat" />
        <FilterSelect label="Jaati" value={filters.jaati} onChange={update("jaati")} options={JAATI_OPTIONS} allLabel="All Jaati" />
        <FilterSelect label="Vadi" value={filters.vadi} onChange={update("vadi")} options={VADI_OPTIONS} allLabel="All" />
        <FilterSelect
          label="Notation System"
          value={filters.notation}
          onChange={update("notation")}
          options={NOTATION_OPTIONS}
          allLabel="All"
        />

        <button onClick={handleClearFilters} className="browse-clear-btn">
          <ClearIcon />
          Clear Filters
        </button>
      </div>

      {/* Raag grid/list results go here */}
    </div>
  );
}

