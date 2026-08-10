import React from "react";
import {
  CheckCircle,
  WarningAmber,
} from "@mui/icons-material";

import "./DataQuality.css";

const checks = [
  ["XML Validity", "116 / 116 files valid", "100%", "success"],
  ["Required Metadata", "116 / 116 complete", "100%", "success"],
  ["Missing Pakad", "3 compositions", "2.59%", "warning"],
  ["Missing Taal", "0 compositions", "0%", "success"],
  ["Duplicate Files", "0 duplicates", "0%", "success"],
  ["Encoding Issues", "0 issues", "0%", "success"],
];

const DataQuality = () => {
  return (
    <section className="data-quality-card">

      <h2>Data Quality Overview</h2>

      <div className="quality-grid">
        {checks.map(([title, detail, value, type]) => (
          <div className="quality-item" key={title}>

            <div className={`quality-icon ${type}`}>
              {type === "warning" ? (
                <WarningAmber />
              ) : (
                <CheckCircle />
              )}
            </div>

            <div className="quality-content">
              <strong>{title}</strong>
              <span>{detail}</span>
              <b>{value}</b>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
};

export default DataQuality;