import React, { useState, useEffect, useRef } from "react";
import { Languages, AudioLines } from "lucide-react";
import SearchBox from "./SearchComponent/SearchBox/SearchBox";
import Results from "./SearchComponent/Results/Results";
import Analytics from "./SearchComponent/Analytics/Analytics";
import "./search.css";

const LANGUAGE_OPTIONS = [
  { key: "ome-bhatkhande-bangla", label: "Ome Bhatkhande Bangla" },
  { key: "ome-bhatkhande-eng", label: "Ome Bhatkhande English" },
  { key: "ome-bhatkhande-hindi", label: "Ome Bhatkhande Hindi" },
  { key: "ome-bhatkhande-punjabi", label: "Ome Bhatkhande Punjabi" },
  { key: "ome-swarlipi", label: "Ome Swarlipi" },
];

export default function Search() {
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [results, setResults] = useState([]);
  const [language, setLanguage] = useState("ome-bhatkhande-eng");
  const [languageOpen, setLanguageOpen] = useState(false);
  const langRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) {
        setLanguageOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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

  const currentLabel = LANGUAGE_OPTIONS.find((o) => o.key === language)?.label ?? language;

  return (
    <div className="search-page">
      {/* Language switcher bar */}
      <div className="search-page-header">
        <h1 className="search-header-title"> <AudioLines size={32} color="#000000ff" /> Search Compositions </h1>
        <div className="language-switcher" ref={langRef}>
          <button
            type="button"
            className="browse-view-btn"
            onClick={() => setLanguageOpen((prev) => !prev)}
          >
            <Languages size={18} />
            {currentLabel}
          </button>

          {languageOpen && (
            <div className="language-menu">
              {LANGUAGE_OPTIONS.map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  className={language === opt.key ? "selected" : ""}
                  onClick={() => {
                    setLanguage(opt.key);
                    setLanguageOpen(false);
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <SearchBox onSearch={handleSearch} onReset={handleReset} language={language} />

      {hasSearched && (
        <Results
          results={results}
          onView={handleView}
          selectedId={selectedRow?.id ?? null}
          language={language}
        />
      )}

      {selectedRow && (
        <Analytics
          composition={selectedRow}
          onClose={handleCloseAnalytics}
          language={language}
        />
      )}
    </div>
  );
}