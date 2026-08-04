import React, { useState } from "react";
import {
  Music, Disc3, CircleDot, Target, Layers, Shapes,
  FileText, Calendar, Type, CheckCircle2,
  SlidersHorizontal, ChevronDown, X, Search as SearchIcon
} from "lucide-react";
import "./Search.css";

// --- Static option lists (swap these for API data / props as needed) ---
const RAAG_OPTIONS = ["Yaman", "Bhairav", "Bhupali", "Bageshri", "Malkauns", "Kafi", "Todi", "Bhairavi"];
const TAAL_OPTIONS = ["Teentaal", "Ektaal", "Jhaptaal", "Rupak", "Dadra", "Keherwa"];
const VADI_OPTIONS = ["Sa", "Re", "Ga", "Ma", "Pa", "Dha", "Ni"];
const SAMVADI_OPTIONS = ["Sa", "Re", "Ga", "Ma", "Pa", "Dha", "Ni"];
const THAAT_OPTIONS = ["Bilawal", "Kalyan", "Khamaj", "Bhairav", "Bhairavi", "Kafi", "Asavari", "Todi", "Purvi", "Marwa"];
const JAATI_OPTIONS = ["Audav", "Shadav", "Sampoorna"];
const NOTATION_OPTIONS = ["Bhatkhande", "Paluskar"];

// --- Dummy results data - swap this for your real API/dataset response later ---
const DUMMY_RESULTS = [
  { id: 1, fileName: "Bhairav-1-168.xml", raag: "Bhairav", taal: "Tritaal", vadi: "D", samvadi: "R", thaat: "Bhairav", jaati: "Sampurna", pageNo: 168, year: 1923 },
  { id: 2, fileName: "Bhairav-2-169.xml", raag: "Bhairav", taal: "Ektal", vadi: "D", samvadi: "R", thaat: "Bhairav", jaati: "Sampurna", pageNo: 169, year: 1923 },
  { id: 3, fileName: "Bhairav-3-170.xml", raag: "Bhairav", taal: "Jhaptaal", vadi: "D", samvadi: "R", thaat: "Bhairav", jaati: "Sampurna", pageNo: 170, year: 1923 },
  { id: 4, fileName: "Bhairav-4-171.xml", raag: "Bhairav", taal: "Rupak", vadi: "D", samvadi: "R", thaat: "Bhairav", jaati: "Sampurna", pageNo: 171, year: 1923 },
  { id: 5, fileName: "Bhairav-5-172.xml", raag: "Bhairav", taal: "Tritaal", vadi: "D", samvadi: "R", thaat: "Bhairav", jaati: "Sampurna", pageNo: 172, year: 1923 },
];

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
  const [currentPage, setCurrentPage] = useState(1);
  const [isCollapsed, setIsCollapsed] = useState(false);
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

  const handleReset = () => {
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
    setIsCollapsed(false);
  };

  const handleSearch = () => {
    // Wire this up to your actual search/query logic (API call, context, router state, etc.)
    console.log("Search with filters:", filters);
    setIsCollapsed(true);
  };

  // Build active filter summary for collapsed view — each has icon + color theme
  const activeFilters = [
    filters.raag      && { label: "Raag",     value: filters.raag,     icon: Music,        color: "tag-violet" },
    filters.taal      && { label: "Taal",     value: filters.taal,     icon: Disc3,        color: "tag-amber" },
    filters.vadi      && { label: "Vadi",     value: filters.vadi,     icon: CircleDot,    color: "tag-emerald" },
    filters.samvadi   && { label: "Samvadi",  value: filters.samvadi,  icon: Target,       color: "tag-cyan" },
    filters.thaat     && { label: "Thaat",    value: filters.thaat,    icon: Layers,       color: "tag-rose" },
    filters.jaati     && { label: "Jaati",    value: filters.jaati,    icon: Shapes,       color: "tag-sky" },
    filters.notation  && { label: "Notation", value: filters.notation, icon: FileText,     color: "tag-indigo" },
    (filters.yearFrom || filters.yearTo) && {
      label: "Year",
      value: `${filters.yearFrom || "*"} – ${filters.yearTo || "*"}`,
      icon: Calendar,
      color: "tag-orange",
    },
    filters.searchText    && { label: "Text",  value: filters.searchText,  icon: Type,          color: "tag-teal" },
    filters.onlyWithPakad && { label: "Pakad", value: "Yes",               icon: CheckCircle2,  color: "tag-fuchsia" },
  ].filter(Boolean);

  return (
    <div className="search-page">
      <div className={`search-card ${isCollapsed ? "search-card--collapsed" : ""}`}>
        {/* --- COLLAPSED VIEW --- */}
        {isCollapsed && (
          <div className="search-collapsed-bar">
            {/* Top row: badge + modify button */}
            <div className="search-collapsed-top">
              <div className="search-collapsed-left">
                <div className="search-collapsed-indicator">
                  <SlidersHorizontal size={16} />
                  <span>{activeFilters.length} filter{activeFilters.length !== 1 ? "s" : ""} applied</span>
                </div>
              </div>

              <button
                className="search-btn search-btn-expand"
                onClick={() => setIsCollapsed(false)}
              >
                <ChevronDown size={15} />
                Modify Search
              </button>
            </div>

            {/* Filter tags row */}
            <div className="search-collapsed-tags">
              {activeFilters.length > 0 ? (
                activeFilters.map((f, i) => {
                  const Icon = f.icon;
                  return (
                    <span key={i} className={`search-filter-tag ${f.color}`}>
                      <Icon size={13} className="search-filter-tag-icon" />
                      <span className="search-filter-tag-label">{f.label}</span>
                      <span className="search-filter-tag-value">{f.value}</span>
                    </span>
                  );
                })
              ) : (
                <span className="search-collapsed-empty">No filters applied — showing all results</span>
              )}
            </div>
          </div>
        )}

        {/* Expandable filter body */}
        {!isCollapsed && (
          <>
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

            {/* Search by text row + actions */}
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
          </>
        )}
      </div>

      {/* Search Results */}
      <div className="results-card">
        <div className="results-header">
          <h2 className="results-title">
            Search Results <span className="results-count">(42 compositions found)</span>
          </h2>
          <div className="results-actions">
            <button className="results-btn">
              <svg className="search-icon-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 3v12" />
                <path d="M7 10l5 5 5-5" />
                <path d="M5 21h14" />
              </svg>
              Export Results (CSV)
            </button>
            <button className="results-btn">
              <svg className="search-icon-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="7" height="18" rx="1" />
                <rect x="14" y="3" width="7" height="18" rx="1" />
              </svg>
              Columns
              <svg className="search-icon-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
          </div>
        </div>

        <div className="results-table-wrap">
          <table className="results-table">
            <thead>
              <tr>
                <th>#</th>
                <th>File Name</th>
                <th>Raag</th>
                <th>Taal</th>
                <th>Vadi</th>
                <th>Samvadi</th>
                <th>Thaat</th>
                <th>Jaati</th>
                <th>Page No.</th>
                <th>Year</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {DUMMY_RESULTS.map((row, idx) => (
                <tr key={row.id}>
                  <td>{idx + 1}</td>
                  <td>{row.fileName}</td>
                  <td>{row.raag}</td>
                  <td>{row.taal}</td>
                  <td>{row.vadi}</td>
                  <td>{row.samvadi}</td>
                  <td>{row.thaat}</td>
                  <td>{row.jaati}</td>
                  <td>{row.pageNo}</td>
                  <td>{row.year}</td>
                  <td>
                    <div className="results-actions-cell">
                      <button className="icon-btn view-btn" title="View">
                        <svg className="search-icon-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      </button>
                      <button className="icon-btn download-btn" title="Download">
                        <svg className="search-icon-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                          <polyline points="7 10 12 15 17 10" />
                          <line x1="12" y1="15" x2="12" y2="3" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="results-footer">
          <div className="pagination">
            <button className="page-btn" onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}>
              <svg className="search-icon-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            {[1, 2, 3, 4, 5].map((p) => (
              <button
                key={p}
                className={`page-btn ${p === currentPage ? "page-btn-active" : ""}`}
                onClick={() => setCurrentPage(p)}
              >
                {p}
              </button>
            ))}
            <button className="page-btn" onClick={() => setCurrentPage((p) => Math.min(5, p + 1))}>
              <svg className="search-icon-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
          <span className="results-showing">Showing 1 to 10 of 42 results</span>
        </div>
      </div>
    </div>
  );
}

