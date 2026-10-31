import React from "react";
import { Eye, ArrowDownToLine, Columns3, ChevronDown } from "lucide-react";
import Loader from "../../../components/loaders/Loader";
import "./Results.css";

const LANGUAGE_FONTS = {
  "ome-bhatkhande-bangla": "OmeBhatkhandeBangla",
  "ome-bhatkhande-eng": "OmeBhatkhandeEnglish",
  "ome-bhatkhande-hindi": "OmeBhatkhandeHindi",
  "ome-bhatkhande-punjabi": "OmeBhatkhandePunjabi",
  "ome-swarlipi": "OmeSwaralipi",
};

function getPageNumbers(current, total, windowSize = 2) {
  const pages = [];
  const start = Math.max(1, current - windowSize);
  const end = Math.min(total, current + windowSize);
  for (let p = start; p <= end; p++) pages.push(p);
  return pages;
}

function downloadComposition(fileName) {
  const link = document.createElement("a");
  link.href = `/api/search/compositions/${encodeURIComponent(fileName)}/download`;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export default function Results({
  results,
  total,
  page,
  totalPages,
  pageSize,
  loading = false,
  onPageChange,
  onView,
  onExport,
  exporting = false,
  selectedId,
  language = "ome-bhatkhande-eng",
}) {
  const currentFont = LANGUAGE_FONTS[language] || "OmeBhatkhandeEnglish";

  return (
    <div className="results-card">
      <div className="results-header">
        <h2 className="results-title">
          Search Results{" "}
          <span className="results-count">
            ({total} compositions found)
          </span>
        </h2>

        <div className="results-actions">
          <button className="results-btn" onClick={onExport}
            disabled={exporting || total === 0}
          >
            <ArrowDownToLine size={16} className="search-icon-inline" />
            {exporting ? "Exporting..." : "Export Results (CSV)"}
          </button>

          {/* <button className="results-btn">
            <Columns3 size={16} className="search-icon-inline" />
            Columns
            <ChevronDown size={14} className="search-icon-inline" />
          </button> */}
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
              <th>Year</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={10} style={{ textAlign: "center", padding: "48px 0" }}>
                  <Loader />
                </td>
              </tr>
            ) : (
              results.map((row, idx) => (
                <tr
                  key={row.fileName}
                  className={
                    row.fileName === selectedId ? "results-row--active" : ""
                  }
                >
                  <td>{(page - 1) * pageSize + idx + 1}</td>
                  <td>{row.fileName}</td>
                  <td>{row.raag}</td>
                  <td>{row.taal}</td>
                  <td style={{ fontFamily: currentFont, fontWeight: 700 }}>{row.vadi}</td>
                  <td style={{ fontFamily: currentFont, fontWeight: 700 }}>{row.samvadi}</td>
                  <td>{row.thaat}</td>
                  <td>{row.jaati}</td>
                  <td>{row.year}</td>

                  <td>
                    <div className="results-actions-cell">
                      <button
                        className={`icon-btn view-btn ${row.fileName === selectedId ? "view-btn--active" : ""
                          }`}
                        title="View analytics"
                        onClick={() => onView?.(row)}
                      >
                        <Eye size={15} className="search-icon-inline" /> View
                      </button>

                      <button className="action-btn download-btn" onClick={() => downloadComposition(row.fileName)} title="Download">
                        <ArrowDownToLine size={15} className="search-icon-inline" /> Download
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}

            {total === 0 && !loading && (
              <tr>
                <td colSpan={10} style={{ textAlign: "center" }}>
                  No compositions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="results-footer">
        <div className="pagination">
          <button
            className="page-btn"
            disabled={page === 1 || loading}
            onClick={() => onPageChange(page - 1)}
          >
            <svg
              className="search-icon-inline"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          {getPageNumbers(page, totalPages).map((p) => (
            <button
              key={p}
              className={`page-btn ${p === page ? "page-btn-active" : ""}`}
              disabled={loading}
              onClick={() => onPageChange(p)}
            >
              {p}
            </button>
          ))}

          <button
            className="page-btn"
            disabled={page === totalPages || loading}
            onClick={() => onPageChange(page + 1)}
          >
            <svg
              className="search-icon-inline"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

        <span className="results-showing">
          Showing {total === 0 ? 0 : (page - 1) * pageSize + 1}
          {" to "}
          {(page - 1) * pageSize + results.length}
          {" of "}
          {total} results
        </span>
      </div>
    </div>
  );
}
