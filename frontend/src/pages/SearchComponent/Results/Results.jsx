import React, { useState } from "react";
import { Eye, Download, ArrowDownToLine, Columns3, ChevronDown } from "lucide-react";
import "./Results.css";

// --- Dummy results data — swap for your real API/dataset response later. ---
// Each row also carries the extra fields (arohana, avarohana, pakad, noteSequence,
// frequency) that the Analytics panel needs, so the whole row can just be handed
// to <Analytics composition={row} /> when the eye icon is clicked.
export const DUMMY_RESULTS = [
  {
    id: 1,
    fileName: "Bhairav-1-168.xml",
    raag: "Bhairav",
    taal: "Tritaal",
    taalDetail: "Tritaal (16 Matra)",
    vadi: "D",
    samvadi: "R",
    thaat: "Bhairav",
    jaati: "Sampurna",
    jaatiDetail: "Sampurna - Sampurna",
    arohana: "S r G m P d N S'",
    avarohana: "S' N d P m G r S",
    pakad: "r G m, P d N d P, m G r S",
    notation: "Bhatkhande",
    pageNo: 168,
    year: 1923,
    noteSequence: [
      ["S", "r", "G", "m", "P", "d", "N", "S'"],
      ["S'", "N", "d", "P", "m", "G", "r", "S"],
      ["r", "G", "m", "P", "d", "N", "d", "P"],
      ["m", "G", "r", "S"],
    ],
    frequency: { s: 48, R: 42, r: 37, G: 45, g: 10, m: 38, M: 5, P: 46, d: 39, D: 12, n: 34, N: 41 },
  },
  {
    id: 2,
    fileName: "Bhairav-2-169.xml",
    raag: "Bhairav",
    taal: "Ektal",
    taalDetail: "Ektal (12 Matra)",
    vadi: "D",
    samvadi: "R",
    thaat: "Bhairav",
    jaati: "Sampurna",
    jaatiDetail: "Sampurna - Sampurna",
    arohana: "S r G m P d N S'",
    avarohana: "S' N d P m G r S",
    pakad: "r G m, P d N d P, m G r S",
    notation: "Bhatkhande",
    pageNo: 169,
    year: 1923,
    noteSequence: [
      ["S", "r", "G", "m", "P", "d", "N", "S'"],
      ["S'", "N", "d", "P", "m", "G", "r", "S"],
      ["r", "G", "m", "P", "d", "N", "d", "P"],
      ["m", "G", "r", "S"],
    ],
    frequency: { s: 44, R: 39, r: 33, G: 41, g: 8, m: 35, M: 6, P: 43, d: 36, D: 10, n: 31, N: 38 },
  },
  {
    id: 3,
    fileName: "Bhairav-3-170.xml",
    raag: "Bhairav",
    taal: "Jhaptaal",
    taalDetail: "Jhaptaal (10 Matra)",
    vadi: "D",
    samvadi: "R",
    thaat: "Bhairav",
    jaati: "Sampurna",
    jaatiDetail: "Sampurna - Sampurna",
    arohana: "S r G m P d N S'",
    avarohana: "S' N d P m G r S",
    pakad: "r G m, P d N d P, m G r S",
    notation: "Bhatkhande",
    pageNo: 170,
    year: 1923,
    noteSequence: [
      ["S", "r", "G", "m", "P", "d", "N", "S'"],
      ["S'", "N", "d", "P", "m", "G", "r", "S"],
      ["r", "G", "m", "P", "d", "N", "d", "P"],
      ["m", "G", "r", "S"],
    ],
    frequency: { s: 50, R: 45, r: 40, G: 48, g: 12, m: 41, M: 7, P: 49, d: 42, D: 14, n: 37, N: 44 },
  },
  {
    id: 4,
    fileName: "Bhairav-4-171.xml",
    raag: "Bhairav",
    taal: "Rupak",
    taalDetail: "Rupak (7 Matra)",
    vadi: "D",
    samvadi: "R",
    thaat: "Bhairav",
    jaati: "Sampurna",
    jaatiDetail: "Sampurna - Sampurna",
    arohana: "S r G m P d N S'",
    avarohana: "S' N d P m G r S",
    pakad: "r G m, P d N d P, m G r S",
    notation: "Bhatkhande",
    pageNo: 171,
    year: 1923,
    noteSequence: [
      ["S", "r", "G", "m", "P", "d", "N", "S'"],
      ["S'", "N", "d", "P", "m", "G", "r", "S"],
      ["r", "G", "m", "P", "d", "N", "d", "P"],
      ["m", "G", "r", "S"],
    ],
    frequency: { s: 39, R: 36, r: 29, G: 38, g: 9, m: 32, M: 4, P: 40, d: 33, D: 9, n: 28, N: 35 },
  },
  {
    id: 5,
    fileName: "Bhairav-5-172.xml",
    raag: "Bhairav",
    taal: "Tritaal",
    taalDetail: "Tritaal (16 Matra)",
    vadi: "D",
    samvadi: "R",
    thaat: "Bhairav",
    jaati: "Sampurna",
    jaatiDetail: "Sampurna - Sampurna",
    arohana: "S r G m P d N S'",
    avarohana: "S' N d P m G r S",
    pakad: "r G m, P d N d P, m G r S",
    notation: "Bhatkhande",
    pageNo: 172,
    year: 1923,
    noteSequence: [
      ["S", "r", "G", "m", "P", "d", "N", "S'"],
      ["S'", "N", "d", "P", "m", "G", "r", "S"],
      ["r", "G", "m", "P", "d", "N", "d", "P"],
      ["m", "G", "r", "S"],
    ],
    frequency: { s: 47, R: 41, r: 36, G: 44, g: 11, m: 37, M: 6, P: 45, d: 38, D: 13, n: 33, N: 40 },
  },
];

/**
 * Results
 * -------
 * Props:
 *   onView(row) -> called when the eye icon on a row is clicked
 *   selectedId  -> id of the row whose Analytics panel is currently open (for highlighting)
 */
export default function Results({ onView, selectedId }) {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 5; // dummy — wire up to real pagination later
  const totalCount = 42; // dummy

  return (
    <div className="results-card">
      <div className="results-header">
        <h2 className="results-title">
          Search Results <span className="results-count">({totalCount} compositions found)</span>
        </h2>
        <div className="results-actions">
          <button className="results-btn">
            <ArrowDownToLine size={16} className="search-icon-inline" />
            Export Results (CSV)
          </button>
          <button className="results-btn">
            <Columns3 size={16} className="search-icon-inline" />
            Columns
            <ChevronDown size={14} className="search-icon-inline" />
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
              <tr key={row.id} className={row.id === selectedId ? "results-row--active" : ""}>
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
                    <button
                      className={`icon-btn view-btn ${row.id === selectedId ? "view-btn--active" : ""}`}
                      title="View analytics"
                      onClick={() => onView?.(row)}
                    >
                      <Eye size={16} className="search-icon-inline" />
                    </button>
                    <button className="icon-btn download-btn" title="Download">
                      <Download size={16} className="search-icon-inline" />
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
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              className={`page-btn ${p === currentPage ? "page-btn-active" : ""}`}
              onClick={() => setCurrentPage(p)}
            >
              {p}
            </button>
          ))}
          <button className="page-btn" onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}>
            <svg className="search-icon-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
        <span className="results-showing">Showing 1 to {DUMMY_RESULTS.length} of {totalCount} results</span>
      </div>
    </div>
  );
}
