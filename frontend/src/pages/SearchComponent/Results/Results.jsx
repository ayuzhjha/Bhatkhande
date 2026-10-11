import React, { useState } from "react";
import { Eye, ArrowDownToLine, Columns3, ChevronDown } from "lucide-react";
import "./Results.css";

const LANGUAGE_FONTS = {
  "ome-bhatkhande-bangla": "OmeBhatkhandeBangla",
  "ome-bhatkhande-eng": "OmeBhatkhandeEnglish",
  "ome-bhatkhande-hindi": "OmeBhatkhandeHindi",
  "ome-bhatkhande-punjabi": "OmeBhatkhandePunjabi",
  "ome-swarlipi": "OmeSwaralipi",
};

export default function Results({ results, onView, selectedId, language = "ome-bhatkhande-eng" }) {
  const currentFont = LANGUAGE_FONTS[language] || "OmeBhatkhandeEnglish";
  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 5;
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
              {/* <th>Page No.</th> */}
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
                <td style={{ fontFamily: currentFont, fontWeight: 700 }}>{row.vadi}</td>
                <td style={{ fontFamily: currentFont, fontWeight: 700 }}>{row.samvadi}</td>
                <td>{row.thaat}</td>
                <td>{row.jaati}</td>
                {/* <td>{row.pageNo}</td> */}
                <td>{row.year}</td>

                <td>
                  <div className="results-actions-cell">
                    <button
                      className={`icon-btn view-btn ${row.id === selectedId ? "view-btn--active" : ""
                        }`}
                      title="View analytics"
                      onClick={() => onView?.(row)}
                    >
                      <Eye size={15} className="search-icon-inline" /> View
                    </button>

                    <button className="action-btn download-btn" title="Download">
                      <ArrowDownToLine size={15} className="search-icon-inline" /> Download
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {results.length === 0 && (
              <tr>
                <td colSpan={10} style={{ textAlign: "center" }}>
                  {/* <td colSpan={11} style={{ textAlign: "center" }}> */}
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
