import React, { useState } from "react";
import "./Styles/License.css";

import {
  ShieldCheck,
  Info,
  CircleCheck,
  XCircle,
  Copy,
  ExternalLink,
  Mail,
} from "lucide-react";

// --- License & Citation data - swap with real content later ---
const CITATION_FORMATS = {
  BibTeX: `@dataset{misra2024bhatkhande,
  title     = {Bhatkhande Dataset: A Collection of Hindustani Music Compositions},
  author    = {Chandan Misra and Attreye Chakraborty},
  year      = {2024},
  version   = {1.0},
  publisher = {Music Information \\& Computing Lab (MIC Lab), XIM University},
  note      = {116 normalized XML compositions derived from Kramik Pustak Malika (Vol. 2, 1923) by Pt. Vishnu Narayan Bhatkhande},
  url       = {https://github.com/cmisra/Sangeet},
  license   = {CC-BY-4.0}
}`,
  APA: `C. Misra and A. Chakraborty (2024). Bhatkhande Dataset: A collection of Hindustani music compositions (Version 1.0) [Dataset]. Music Information & Computing Lab (MIC Lab), XIM University. https://github.com/cmisra/Sangeet`,
  IEEE: `C. Misra and A. Chakraborty, "Bhatkhande Dataset: A Collection of Hindustani Music Compositions," Music Information & Computing Lab (MIC Lab), XIM University, 2024. [Online]. Available: https://github.com/cmisra/Sangeet`,
  MLA: `Chandan Misra and Attreye Chakraborty. Bhatkhande Dataset: A Collection of Hindustani Music Compositions. Version 1.0, Music Information & Computing Lab (MIC Lab), XIM University, 2024, https://github.com/cmisra/Sangeet.`,
};

const LICENSE_SUMMARY = [
  { label: "License", value: "Creative Commons Attribution 4.0 International (CC BY 4.0)", type: "text" },
  { label: "Allows Commercial Use", value: true, type: "bool" },
  { label: "Allows Modifications", value: true, type: "bool" },
  { label: "Requires Attribution", value: true, type: "bool" },
  { label: "Additional Restrictions", value: false, type: "bool" },
];

const CITATION_DETAILS = [
  ["Dataset Name", "Bhatkhande Dataset: A Collection of Hindustani Music Compositions"],
  ["Original Source", "Kramik Pustak Malika (Vol. 2, 1923) by Pt. Vishnu Narayan Bhatkhande"],
  ["Dataset Contents", "116 compositions across 3 Raags (Bhairav, Poorvi, Todi) and 10 Taals"],
  ["Notation System", "Bhatkhande Notation System (Ome Bhatkhande encoding)"],
  ["Curators", "Dr. Chandan Misra, Attreye Chakraborty"],
  ["Affiliation", "Music Information & Computing Lab (MIC Lab), XIM University, Bhubaneswar, India"],
  ["Contact", { type: "email", value: "miclab@xim.edu.in" }],
];

export default function LicenseCitation() {
  const [activeFormat, setActiveFormat] = useState("BibTeX");
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(CITATION_FORMATS[activeFormat]);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <>
      <div className="lic-layout">
        {/* License card */}
        <div className="lic-card">
          <div className="lic-card-header">
            <span className="lic-icon-badge">
              <ShieldCheck size={22} />
            </span>
            <div>
              <h2 className="lic-card-title">License</h2>
              <p className="lic-card-desc">
                The Bhatkhande Dataset is released under Creative Commons license:
              </p>
            </div>
          </div>

          <div className="lic-badge-box">
            <span className="lic-cc-mark">CC</span>
            <span className="lic-cc-mark">i</span>
            <strong>Creative Commons Attribution 4.0 International (CC BY 4.0)</strong>
          </div>

          <p className="lic-terms-label">This license allows you to:</p>
          <ul className="lic-list">
            <li>
              <strong>Share</strong> - copy and redistribute the material in any medium or format
            </li>
            <li>
              <strong>Adapt</strong> - remix, transform, and build upon the material for any purpose,
              even commercially.
            </li>
          </ul>

          <p className="lic-terms-label">Under the following terms:</p>
          <ul className="lic-list">
            <li>
              <strong>Attribution</strong> - You must give appropriate credit, provide a link to the
              license, and indicate if changes were made. You may do so in any reasonable manner, but
              not in any way that suggests the licensor endorses you or your use.
            </li>
          </ul>

          <div className="lic-success-banner">
            <CircleCheck size={18} />
            <span>
              You are free to use this dataset for research, educational and commercial purposes,
              provided you give appropriate credit to the original creator.
            </span>
          </div>

          <h3 className="lic-subheading">License Summary</h3>
          <table className="lic-summary-table">
            <tbody>
              {LICENSE_SUMMARY.map((row) => (
                <tr key={row.label}>
                  <td>{row.label}</td>
                  <td>
                    {row.type === "text" ? (
                      row.value
                    ) : row.value ? (
                      <span className="lic-yes">
                        <CircleCheck size={14} /> Yes
                      </span>
                    ) : (
                      <span className="lic-no">
                        <XCircle size={14} /> No
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="lic-footer-text">
            Full license text is available at:
            <br />
            <a
              href="https://creativecommons.org/licenses/by/4.0/"
              target="_blank"
              rel="noreferrer"
              className="lic-link"
            >
              https://creativecommons.org/licenses/by/4.0/ <ExternalLink size={12} />
            </a>
          </p>
        </div>

        {/* How to Cite card */}
        <div className="lic-card">
          <h2 className="lic-card-title">How to Cite</h2>
          <p className="lic-card-desc">
            If you use the Bhatkhande Dataset in your research or work, please cite it using one of
            the following formats.
          </p>

          <div className="lic-format-tabs">
            {Object.keys(CITATION_FORMATS).map((fmt) => (
              <button
                key={fmt}
                className={`lic-format-tab ${activeFormat === fmt ? "lic-format-tab-active" : ""}`}
                onClick={() => setActiveFormat(fmt)}
              >
                {fmt}
              </button>
            ))}
          </div>

          <div className="lic-code-box">
            <button className="lic-copy-btn" onClick={handleCopy} title="Copy citation">
              <Copy size={14} />
              {copied ? "Copied" : ""}
            </button>
            <pre>{CITATION_FORMATS[activeFormat]}</pre>
          </div>

          <div className="lic-info-banner">
            <Info size={16} />
            <span>
              Please cite the dataset in any publications, presentations, or projects that use this
              data.
            </span>
          </div>

          <h3 className="lic-subheading">Citation Details</h3>
          <table className="lic-details-table">
            <tbody>
              {CITATION_DETAILS.map(([label, value]) => (
                <tr key={label}>
                  <td>{label}</td>
                  <td>
                    {typeof value === "object" && value.type === "email" ? (
                      <a href={`mailto:${value.value}`} className="lic-link">
                        <Mail size={13} /> {value.value}
                      </a>
                    ) : (
                      value
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="lic-footer-note">
        <Info size={16} />
        <span>For any questions related to the license or citation, please contact the dataset maintainers.</span>
        <span className="lic-updated">Last updated: May 15, 2024</span>
      </div>
    </>
  );
}