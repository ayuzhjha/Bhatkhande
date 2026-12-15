import React from "react";
import {
  CheckCircle,
  WarningAmber,
} from "@mui/icons-material";

import "./DataQuality.css";

function pct(part, total) {
  if (!total) return "0%";
  const val = (part / total) * 100;
  return Number.isInteger(val) ? `${val}%` : `${val.toFixed(2)}%`;
}

const DataQuality = ({ dataQuality = {} }) => {
  const total = dataQuality.totalCompositions || 0;
  const validXml = dataQuality.validXml || 0;
  const completeMetadata = dataQuality.completeMetadata || 0;
  const missingPakad = dataQuality.missingPakad || 0;
  const missingTaal = dataQuality.missingTaal || 0;
  const duplicates = dataQuality.duplicates || 0;
  const emptySheets = dataQuality.emptySheets || 0;

  const checks = [
    [
      "XML Validity",
      `${validXml} / ${total} files valid`,
      pct(validXml, total),
      validXml === total ? "success" : "warning",
    ],
    [
      "Required Metadata",
      `${completeMetadata} / ${total} complete`,
      pct(completeMetadata, total),
      completeMetadata === total ? "success" : "warning",
    ],
    [
      "Missing Pakad",
      `${missingPakad} compositions`,
      pct(missingPakad, total),
      missingPakad === 0 ? "success" : "warning",
    ],
    [
      "Missing Taal",
      `${missingTaal} compositions`,
      pct(missingTaal, total),
      missingTaal === 0 ? "success" : "warning",
    ],
    [
      "Duplicate Files",
      `${duplicates} duplicates`,
      pct(duplicates, total),
      duplicates === 0 ? "success" : "warning",
    ],
    [
      "Empty Sheets",
      `${emptySheets} sheets`,
      pct(emptySheets, total),
      emptySheets === 0 ? "success" : "warning",
    ],
  ];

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
