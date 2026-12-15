import React, { useState, useEffect } from "react";
import {
  Music, Disc3, CircleDot, Target, Layers, Shapes,
  FileText, Calendar, Type, CheckCircle2,
  SlidersHorizontal, ChevronDown,
} from "lucide-react";
import { FormControl, Select, MenuItem } from "@mui/material";
import "./SearchBox.css";


// // --- Static option lists (swap for API data / props as needed) ---
// const RAAG_OPTIONS = ["Yaman", "Bhairav", "Bhupali", "Bageshri", "Malkauns", "Kafi", "Todi", "Bhairavi"];
// const TAAL_OPTIONS = ["Teentaal", "Ektaal", "Jhaptaal", "Rupak", "Dadra", "Keherwa"];
// const VADI_OPTIONS = ["Sa", "Re", "Ga", "Ma", "Pa", "Dha", "Ni"];
// const SAMVADI_OPTIONS = ["Sa", "Re", "Ga", "Ma", "Pa", "Dha", "Ni"];
// const THAAT_OPTIONS = ["Bilawal", "Kalyan", "Khamaj", "Bhairav", "Bhairavi", "Kafi", "Asavari", "Todi", "Purvi", "Marwa"];
// const JAATI_OPTIONS = ["Audav", "Shadav", "Sampoorna"];
// const NOTATION_OPTIONS = ["Bhatkhande", "Paluskar"];

const INITIAL_FILTERS = {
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
};

function FilterSelect({ label, value, onChange, options = [], font = "" }) {
  const style = font ? { fontFamily: font } : {};
  return (
    <div className="search-field">
      <label className="search-label">{label}</label>
      <FormControl fullWidth size="small">
        <Select
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          displayEmpty
          renderValue={(selected) => {
            if (!selected) {
              return <span style={{ color: "#94a3b8" }}>Select {label}</span>;
            }
            return <span style={style}>{selected}</span>;
          }}
          sx={{
            height: "40px",
            backgroundColor: "rgba(255, 255, 255, 0.95)",
            borderRadius: "9px",
            fontSize: "14px",
            color: "#334155",
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: "#cbd5e1",
              borderRadius: "9px",
              transition: "border-color 0.2s ease, box-shadow 0.2s ease",
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: "#94a3b8",
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: "#3b82f6",
              borderWidth: "1.5px",
              boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.15)",
            },
            "& .MuiSelect-select": {
              padding: "0 12px",
              height: "40px",
              display: "flex",
              alignItems: "center",
              boxSizing: "border-box",
              ...style,
            },
            "& .MuiSelect-icon": {
              color: "#94a3b8",
              right: "8px",
            },
          }}
          MenuProps={{
            slotProps: {
              PaperProps: {
                sx: {
                  maxHeight: 280,
                  borderRadius: "10px",
                  marginTop: "6px",
                  boxShadow:
                    "0 10px 25px -5px rgba(0, 0, 0, 0.12), 0 8px 10px -6px rgba(0, 0, 0, 0.08)",
                  border: "1px solid #e2e8f0",
                  "& .MuiList-root": {
                    padding: "6px",
                  },
                  "& .MuiMenuItem-root": {
                    fontSize: "14px",
                    borderRadius: "6px",
                    padding: "8px 12px",
                    margin: "2px 0",
                    color: "#334155",
                    transition: "all 0.15s ease",
                    "&:hover": {
                      backgroundColor: "#f1f5f9",
                      color: "#1e293b",
                    },
                    "&.Mui-selected": {
                      backgroundColor: "#e0e7ff",
                      color: "#3730a3",
                      fontWeight: 600,
                      "&:hover": {
                        backgroundColor: "#c7d2fe",
                      },
                    },
                  },
                },
              },
            },
          }}
        >
          <MenuItem value="">
            <span style={{ color: "#94a3b8" }}>Select {label}</span>
          </MenuItem>
          {options.map((opt) => (
            <MenuItem key={opt} value={opt} style={style}>
              {opt}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </div>
  );
}


const LANGUAGE_FONTS = {
  "ome-bhatkhande-bangla": "OmeBhatkhandeBangla",
  "ome-bhatkhande-eng": "OmeBhatkhandeEnglish",
  "ome-bhatkhande-hindi": "OmeBhatkhandeHindi",
  "ome-bhatkhande-punjabi": "OmeBhatkhandePunjabi",
  "ome-swarlipi": "OmeSwaralipi",
};

export default function SearchBox({ onSearch, onReset, language = "ome-bhatkhande-eng", initialRaag = "" }) {
  const currentFont = LANGUAGE_FONTS[language] || "OmeBhatkhandeEnglish";

  const [isCollapsed, setIsCollapsed] = useState(Boolean(initialRaag));
  const [filters, setFilters] = useState({ ...INITIAL_FILTERS, raag: initialRaag });

  useEffect(() => {
    if (initialRaag) {
      setFilters((f) => ({ ...f, raag: initialRaag }));
      setIsCollapsed(true);
    }
  }, [initialRaag]);

  const [options, setOptions] = useState(null);

  useEffect(() => {
    const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";
    fetch(`${API_BASE}/api/search/options`)
      .then((res) => res.json())
      .then((data) => {
        setOptions(data);
      })
      .catch(err => console.error("Failed to get Search Options", err));
  }, []);

  //searchOptions 

  const RAAG_OPTIONS = options?.raag || [];
  const TAAL_OPTIONS = options?.taal || [];
  const VADI_OPTIONS = options?.vadi || [];
  const SAMVADI_OPTIONS = options?.samvadi || [];
  const THAAT_OPTIONS = options?.thaat || [];
  const JAATI_OPTIONS = options?.jaati || [];
  const NOTATION_OPTIONS = options?.notation || [];

  const update = (key) => (value) => setFilters((f) => ({ ...f, [key]: value }));

  const handleReset = () => {
    setFilters(INITIAL_FILTERS);
    setIsCollapsed(false);
    onReset?.();
  };

  const handleSearch = () => {
    setIsCollapsed(true);
    onSearch?.(filters);
  };

  // Build active filter summary for the collapsed view — each has icon + color theme
  const activeFilters = [
    filters.raag && { label: "Raag", value: filters.raag, icon: Music, color: "tag-violet" },
    filters.taal && { label: "Taal", value: filters.taal, icon: Disc3, color: "tag-amber" },
    filters.vadi && { label: "Vadi", value: filters.vadi, icon: CircleDot, color: "tag-emerald" },
    filters.samvadi && { label: "Samvadi", value: filters.samvadi, icon: Target, color: "tag-cyan" },
    filters.thaat && { label: "Thaat", value: filters.thaat, icon: Layers, color: "tag-rose" },
    filters.jaati && { label: "Jaati", value: filters.jaati, icon: Shapes, color: "tag-sky" },
    filters.notation && { label: "Notation", value: filters.notation, icon: FileText, color: "tag-indigo" },
    (filters.yearFrom || filters.yearTo) && {
      label: "Year",
      value: `${filters.yearFrom || "*"} – ${filters.yearTo || "*"}`,
      icon: Calendar,
      color: "tag-orange",
    },
    filters.searchText && { label: "Text", value: filters.searchText, icon: Type, color: "tag-teal" },
    filters.onlyWithPakad && { label: "Pakad", value: "Yes", icon: CheckCircle2, color: "tag-fuchsia" },
  ].filter(Boolean);

  return (
    <div className={`search-card ${isCollapsed ? "search-card--collapsed" : ""}`}>
      {/* --- COLLAPSED VIEW --- */}
      {isCollapsed && (
        <div className="search-collapsed-bar">
          <div className="search-collapsed-top">
            <div className="search-collapsed-left">
              <div className="search-collapsed-indicator">
                <SlidersHorizontal size={16} />
                <span>{activeFilters.length} filter{activeFilters.length !== 1 ? "s" : ""} applied</span>
              </div>
            </div>

            <button className="search-btn search-btn-expand" onClick={() => setIsCollapsed(false)}>
              <ChevronDown size={15} />
              Modify Search
            </button>
          </div>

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
          {/* Row 1 */}
          <div className="search-grid">
            <FilterSelect label="Raag" value={filters.raag} onChange={update("raag")} options={RAAG_OPTIONS} />
            <FilterSelect label="Taal" value={filters.taal} onChange={update("taal")} options={TAAL_OPTIONS} />
            <FilterSelect label="Vadi" value={filters.vadi} onChange={update("vadi")} options={VADI_OPTIONS} isMusical />
            <FilterSelect label="Samvadi" value={filters.samvadi} onChange={update("samvadi")} options={SAMVADI_OPTIONS} isMusical />
          </div>

          {/* Row 2 */}
          <div className="search-grid">
            <FilterSelect label="Thaat" value={filters.thaat} onChange={update("thaat")} options={THAAT_OPTIONS} />
            <FilterSelect label="Jaati" value={filters.jaati} onChange={update("jaati")} options={JAATI_OPTIONS} />
            <FilterSelect label="Notation System" value={filters.notation} onChange={update("notation")} options={NOTATION_OPTIONS} />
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
  );
}