import React from "react";
import "./SummaryTables.css";

const SummaryTables = ({ raagSummary = [], notationElements = [] }) => {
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
              {raagSummary.map((r) => (
                <tr key={r.name}>
                  <td className="table-link">{r.name}</td>
                  <td>{r.thaat}</td>
                  <td>{r.vadi}</td>
                  <td>{r.samvadi}</td>
                  <td>{r.arohana}</td>
                  <td>{r.avarohana}</td>
                  <td>{r.count}</td>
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
            {notationElements.map((item) => (
              <tr key={item.element}>
                <td>{item.element}</td>
                <td>{item.description}</td>
                <td className="count-cell">{Number(item.count).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </article>

    </div>
  );
};

export default SummaryTables;
