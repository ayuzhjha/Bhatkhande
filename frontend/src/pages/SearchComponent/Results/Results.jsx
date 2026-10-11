import React, { useState } from "react";
import { Eye, Download, ArrowDownToLine, Columns3, ChevronDown } from "lucide-react";
import "./Results.css";

export default function Results({ results = [], onView, selectedId }) {
  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 10;
  const totalCount = results.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));

  const paginatedResults = results.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  return (
    <div className="results-card">
      <div className="results-header">
        <h2 className="results-title">
          Search Results{" "}
          <span className="results-count">
            ({totalCount} compositions found)
          </span>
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
            {paginatedResults.map((row, idx) => (
              <tr
                key={row.id ?? row.fileName}
                className={
                  row.id === selectedId ? "results-row--active" : ""
                }
              >
                <td>{(currentPage - 1) * pageSize + idx + 1}</td>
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
                      className={`icon-btn view-btn ${row.id === selectedId ? "view-btn--active" : ""
                        }`}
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

            {results.length === 0 && (
              <tr>
                <td colSpan={11} style={{ textAlign: "center" }}>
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
            disabled={currentPage === 1}
            onClick={() =>
              setCurrentPage((p) => Math.max(1, p - 1))
            }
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

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              className={`page-btn ${p === currentPage ? "page-btn-active" : ""
                }`}
              onClick={() => setCurrentPage(p)}
            >
              {p}
            </button>
          ))}

          <button
            className="page-btn"
            disabled={currentPage === totalPages}
            onClick={() =>
              setCurrentPage((p) => Math.min(totalPages, p + 1))
            }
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
          Showing{" "}
          {totalCount === 0 ? 0 : (currentPage - 1) * pageSize + 1}
          {" to "}
          {Math.min(currentPage * pageSize, totalCount)}
          {" of "}
          {totalCount} results
        </span>
      </div>
    </div>
  );
}
