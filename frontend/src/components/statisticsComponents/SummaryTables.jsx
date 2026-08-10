import React from "react";
import "./SummaryTables.css";

const raags = [
  [
    "Bhairav",
    "Bhairav",
    "D",
    "R",
    "S r G m P N S'",
    "S' N' d P m G r S",
    "42",
  ],
  [
    "Todi",
    "Todi",
    "d",
    "g",
    "S r G m^ d N S'",
    "S' N' d P m^ g r S",
    "39",
  ],
  [
    "Poorvi",
    "Poorvi",
    "d",
    "g",
    "S G M^ P d N S'",
    "S' N d P M^ G r S",
    "35",
  ],
];

const elements = [
  [
    "Notes (Swar)",
    "All swar symbols (12 including variants across octaves)",
    "9,842",
  ],
  [
    "Maatras",
    "Total matra positions",
    "19,376",
  ],
  [
    "Lines",
    "Total lines across all compositions",
    "1,284",
  ],
  [
    "Symbols (Ornaments/Marks)",
    "All alankar and notation marks",
    "2,317",
  ],
];

const SummaryTables = () => {
  return (
    <div className="summary-tables">

      {/* Raag Summary */}
      <article className="summary-card">
        <h2>Raag-wise Summary</h2>

        <div className="summary-table-scroll">
          <table className="summary-table">
            <thead>
              <tr>
                <th>Raag</th>
                <th>Thaat</th>
                <th>Vadi</th>
                <th>Samvadi</th>
                <th>Arohana (Ascending)</th>
                <th>Avarohana (Descending)</th>
                <th>No. of Compositions</th>
              </tr>
            </thead>

            <tbody>
              {raags.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, index) => (
                    <td
                      key={index}
                      className={index === 0 ? "table-link" : ""}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>

      {/* Notation Elements */}
      <article className="summary-card notation-elements-card">
        <h2>Notation Elements (Aggregated)</h2>

        <table className="summary-table elements-table">
          <thead>
            <tr>
              <th>Element</th>
              <th>Description</th>
              <th>Total Count</th>
            </tr>
          </thead>

          <tbody>
            {elements.map((row) => (
              <tr key={row[0]}>
                <td>{row[0]}</td>
                <td>{row[1]}</td>
                <td className="count-cell">{row[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </article>

    </div>
  );
};

export default SummaryTables;