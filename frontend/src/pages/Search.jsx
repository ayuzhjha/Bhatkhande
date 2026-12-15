import React, { useState, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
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

const PAGE_SIZE = 5;
const API_BASE = import.meta.env.VITE_API_URL || "";

export default function Search() {
  const [searchParams] = useSearchParams();
  const initialRaag = searchParams.get("raag") || "";

  const [hasSearched, setHasSearched] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [results, setResults] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [activeFilters, setActiveFilters] = useState(null); // filters used for the last search
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState("ome-bhatkhande-eng");
  const [languageOpen, setLanguageOpen] = useState(false);
  const langRef = useRef(null);
  const [exporting, setExporting] = useState(false);

  // Auto-search when navigated with ?raag=...
  useEffect(() => {
    if (initialRaag) {
      handleSearch({
        raag: initialRaag,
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
    }
  }, [initialRaag]);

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

  const fetchPage = async (pageNumber, filters) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/api/search/compositions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...filters, page: pageNumber, pageSize: PAGE_SIZE }),
      });

      if (!response.ok) {
        throw new Error(`Search failed: ${response.status}`);
      }

      const data = await response.json();
      setResults(data.results ?? []);
      setTotal(data.total ?? 0);
      setTotalPages(data.totalPages || 1);
      setPage(data.page ?? pageNumber);
    } catch (error) {
      console.error("Search error:", error);
      setResults([]);
      setTotal(0);
      setTotalPages(1);
      alert("Search failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Search button: always starts at page 1 and remembers the filters
  const handleSearch = async (filters) => {
    setHasSearched(true);
    setSelectedRow(null);
    setActiveFilters(filters);
    await fetchPage(1, filters);
  };

  // Page buttons: reuse the filters from the last search, not the form's current values
  const handlePageChange = (newPage) => {
    setSelectedRow(null);
    fetchPage(newPage, activeFilters);
  };
  const handleExport = async () => {
    if (!activeFilters) return;
    setExporting(true);
    try {
      const response = await fetch(`${API_BASE}/api/search/compositions/export`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(activeFilters),
      });
      if (!response.ok) throw new Error(`Export failed: ${response.status}`);

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "compositions.csv";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Export error:", error);
      alert("Export failed. Please try again.");
    } finally {
      setExporting(false);
    }
  };

  const handleReset = () => {
    setHasSearched(false);
    setSelectedRow(null);
    setResults([]);
    setTotal(0);
    setTotalPages(1);
    setPage(1);
    setActiveFilters(null);
  };

  const handleView = async (row) => {
    try {
      const response = await fetch(
        `${API_BASE}/api/search/compositions/${encodeURIComponent(row.fileName)}`
      );
      if (!response.ok) throw new Error(`Failed: ${response.status}`);

      const full = await response.json();
      setSelectedRow({ ...row, ...full }); // merge list row + full details
    } catch (error) {
      console.error("View error:", error);
      alert("Could not load composition details.");
    }
  };

  const handleCloseAnalytics = () => {
    setSelectedRow(null);
  };

  const currentLabel = LANGUAGE_OPTIONS.find((o) => o.key === language)?.label ?? language;

  return (
    <div className="search-page">
      {/* Language switcher bar */}
      <div className="search-page-header">
        <h1 className="search-header-title"> <AudioLines size={32} color="#ffffffff" /> Search Compositions </h1>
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

      <SearchBox onSearch={handleSearch} onReset={handleReset} language={language} initialRaag={initialRaag} />

      {hasSearched && (
        <Results
          onExport={handleExport}
          exporting={exporting}
          results={results}
          total={total}
          page={page}
          totalPages={totalPages}
          pageSize={PAGE_SIZE}
          loading={loading}
          onPageChange={handlePageChange}
          onView={handleView}
          selectedId={selectedRow?.fileName ?? null}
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