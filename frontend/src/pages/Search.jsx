import { useState } from "react";
import "./Search.css";

function CalendarIcon() {
  return (
    <svg className="sc-calendar-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

function SearchIcon({ className }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function ResetIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="1 4 1 10 7 10" />
      <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
    </svg>
  );
}

function Dropdown({ label, placeholder, value, onChange }) {
  return (
    <div className="sc-field">
      <label className="sc-label">{label}</label>
      <select className="sc-select" value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">{placeholder}</option>
      </select>
    </div>
  );
}

export default function Search() {
  const [raag, setRaag] = useState("");
  const [taal, setTaal] = useState("");
  const [vadi, setVadi] = useState("");
  const [samvadi, setSamvadi] = useState("");
  const [thaat, setThaat] = useState("");
  const [jaati, setJaati] = useState("");
  const [notation, setNotation] = useState("");
  const [yearFrom, setYearFrom] = useState("");
  const [yearTo, setYearTo] = useState("");
  const [searchText, setSearchText] = useState("");
  const [onlyPakad, setOnlyPakad] = useState(false);

  const handleReset = () => {
    setRaag(""); setTaal(""); setVadi(""); setSamvadi("");
    setThaat(""); setJaati(""); setNotation("");
    setYearFrom(""); setYearTo(""); setSearchText(""); setOnlyPakad(false);
  };

  const handleSearch = () => {
    console.log({ raag, taal, vadi, samvadi, thaat, jaati, notation, yearFrom, yearTo, searchText, onlyPakad });
  };

  return (
    <div className="sc-card">
      <h2 className="sc-title">Search Compositions</h2>

      <div className="sc-grid">
        <Dropdown label="Raag" placeholder="Select Raag" value={raag} onChange={setRaag} />
        <Dropdown label="Taal" placeholder="Select Taal" value={taal} onChange={setTaal} />
        <Dropdown label="Vadi" placeholder="Select Vadi" value={vadi} onChange={setVadi} />
        <Dropdown label="Samvadi" placeholder="Select Samvadi" value={samvadi} onChange={setSamvadi} />

        <Dropdown label="Thaat" placeholder="Select Thaat" value={thaat} onChange={setThaat} />
        <Dropdown label="Jaati" placeholder="Select Jaati" value={jaati} onChange={setJaati} />
        <Dropdown label="Notation System" placeholder="Select Notation System" value={notation} onChange={setNotation} />

        <div className="sc-field">
          <label className="sc-label">Year (From - To)</label>
          <div className="sc-year-row">
            <div className="sc-year-input-wrap">
              <input
                type="text"
                placeholder="From"
                value={yearFrom}
                onChange={(e) => setYearFrom(e.target.value)}
                className="sc-input sc-year-input"
              />
              <CalendarIcon />
            </div>
            <span className="sc-year-separator">-</span>
            <div className="sc-year-input-wrap">
              <input
                type="text"
                placeholder="To"
                value={yearTo}
                onChange={(e) => setYearTo(e.target.value)}
                className="sc-input sc-year-input"
              />
              <CalendarIcon />
            </div>
          </div>
        </div>
      </div>

      <div className="sc-bottom-row">
        <div className="sc-search-text-wrap">
          <label className="sc-label">Search by Text</label>
          <div className="sc-search-input-wrap">
            <input
              type="text"
              placeholder="Search in Raag Name / Pakad / Note..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="sc-input sc-search-input"
            />
            <SearchIcon className="sc-search-icon" />
          </div>
        </div>

        <label className="sc-checkbox-label">
          <input
            type="checkbox"
            checked={onlyPakad}
            onChange={(e) => setOnlyPakad(e.target.checked)}
            className="sc-checkbox"
          />
          Show only compositions with Pakad
        </label>

        <div className="sc-button-row">
          <button onClick={handleSearch} className="sc-btn sc-btn-search">
            <SearchIcon />
            Search
          </button>
          <button onClick={handleReset} className="sc-btn sc-btn-reset">
            <ResetIcon />
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
