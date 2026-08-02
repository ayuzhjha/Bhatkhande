import React, { useState } from "react";
import "./Documentation.css";

import {
  Music4,
  FileText,
  BookOpen,
  CalendarDays,
  HelpCircle,
  Scale,
} from "lucide-react";

import Faq from "./DocumentationComponents/Faq";
import LicenseAndCitation from "./DocumentationComponents/LicenseandCitation";

const TABS = [
  "Overview",
  "Data Structure",
  "XML Schema",
  "Notation Guide",
  "Data Fields",
  "Processing Pipeline",
  "License & Citation",
  "FAQ",
];

function BookIcon() {
  return (
    <svg
      className="doc-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg
      className="doc-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

export default function Documentation() {
  const [activeTab, setActiveTab] = useState("Overview");

  const isFaq = activeTab === "FAQ";
  const isLicense = activeTab === "License & Citation";

  return (
    <div className="doc-page">
      {/* Header */}

      <div className="doc-header">
        <div className="doc-header-left">
          {isFaq ? (
            <HelpCircle className="doc-icon" color="#2563eb" />
          ) : isLicense ? (
            <Scale className="doc-icon" color="#2563eb" />
          ) : (
            <BookIcon />
          )}

          <div>
            <h1 className="doc-title">
              {isFaq
                ? "Frequently Asked Questions (FAQ)"
                : isLicense
                ? "License & Citation"
                : "Documentation"}
            </h1>

            <p className="doc-subtitle">
              {isFaq
                ? "Find answers to common questions about the Bhatkhande Dataset."
                : isLicense
                ? "Information about the usage license of this dataset and how to cite it in your work."
                : "Complete guide to the Bhatkhande Hindustani Music Dataset"}
            </p>
          </div>
        </div>

        <button className="doc-download-btn">
          <DownloadIcon />

          {isFaq
            ? "Download FAQ (PDF)"
            : isLicense
            ? "Download License (TXT)"
            : "Download Documentation (PDF)"}
        </button>
      </div>

      {/* Navigation Tabs */}

      <div className="doc-tabs">
        {TABS.map((tab) => (
          <button
            key={tab}
            className={`doc-tab ${activeTab === tab ? "doc-tab-active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "Overview" && (
        <>
          <div className="overview-grid">
            {/* Left Card */}
            <div className="overview-card">
              <h2 className="overview-heading">1. Overview</h2>

              <p className="overview-description">
                The Bhatkhande Dataset is a collection of Hindustani music
                compositions transcribed in the notation system of Pt. Vishnu
                Narayan Bhatkhande from the book series
                <strong> "Kramik Pustak Malika"</strong>.
              </p>

              <div className="overview-stats">
                <div className="stat-box">
                  <div className="stat-icon blue">
                    <Music4 size={26} />
                  </div>

                  <div>
                    <h3>116</h3>
                    <h4>Compositions</h4>
                    <p>Across 3 Raags</p>
                  </div>
                </div>

                <div className="stat-box">
                  <div className="stat-icon green">
                    <FileText size={26} />
                  </div>

                  <div>
                    <h3>116</h3>
                    <h4>XML Files</h4>
                    <p>Well Structured</p>
                  </div>
                </div>

                <div className="stat-box">
                  <div className="stat-icon orange">
                    <BookOpen size={26} />
                  </div>

                  <div>
                    <h3>168-220</h3>
                    <h4>Pages</h4>
                    <p>Source Book</p>
                  </div>
                </div>

                <div className="stat-box">
                  <div className="stat-icon purple">
                    <CalendarDays size={26} />
                  </div>

                  <div>
                    <h3>1923</h3>
                    <h4>Publication</h4>
                    <p>Original Year</p>
                  </div>
                </div>
              </div>

              <p className="overview-footer">
                The dataset includes compositions in three raags
                <strong> Bhairav</strong>,<strong> Todi</strong>, and
                <strong> Poorvi</strong>. Each composition is encoded in XML
                format with detailed musical information including raag
                metadata, taal information and swaralipi notation.
              </p>
            </div>

            {/* Dataset Contents */}
            <div className="dataset-card">
              <h2>Dataset Contents</h2>

              <table>
                <tbody>
                  <tr>
                    <td>Raags</td>
                    <td>Bhairav, Todi, Poorvi</td>
                  </tr>

                  <tr>
                    <td>Taals</td>
                    <td>7 Types</td>
                  </tr>

                  <tr>
                    <td>Jaatis</td>
                    <td>5 Types</td>
                  </tr>

                  <tr>
                    <td>Notation</td>
                    <td>Bhatkhande</td>
                  </tr>

                  <tr>
                    <td>XML Files</td>
                    <td>116</td>
                  </tr>

                  <tr>
                    <td>Total Compositions</td>
                    <td>116</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Naming Convention */}
            <div className="naming-card">
              <h2>File Naming Convention</h2>

              <div className="file-format">{"{Raag}-{Index}-{Page}.xml"}</div>

              <h4>Examples</h4>

              <ul>
                <li>Bhairav-1-168.xml</li>

                <li>Todi-5-142.xml</li>

                <li>Poorvi-12-185.xml</li>
              </ul>

              <div className="info-box">
                <strong>Index:</strong> Composition number within the raag.
                <br />
                <strong>Page:</strong> Page number in the source book.
              </div>
            </div>
          </div>

          {/* =====================================================
    XML STRUCTURE
===================================================== */}

          <div className="xml-section">
            {/* XML Structure */}

            <div className="xml-card">
              <h2 className="section-heading">2. XML Structure</h2>

              <p className="section-text">
                Every XML file follows the same hierarchical structure for
                consistency and easier retrieval.
              </p>

              <pre className="xml-preview">
                {`<SWARALIPI>

  <INFO>
  </INFO>

  <TAAL>
  </TAAL>

  <RAAG>
  </RAAG>

  <SHEET>
  </SHEET>

</SWARALIPI>`}
              </pre>

              <div className="xml-items">
                <div className="xml-item">
                  <span className="xml-tag">INFO</span>

                  <p>
                    Stores composition information including title, composer and
                    metadata.
                  </p>
                </div>

                <div className="xml-item">
                  <span className="xml-tag">TAAL</span>

                  <p>Stores rhythmic cycle details.</p>
                </div>

                <div className="xml-item">
                  <span className="xml-tag">RAAG</span>

                  <p>
                    Stores melodic properties including Arohana, Avarohana, Vadi
                    and Samvadi.
                  </p>
                </div>

                <div className="xml-item">
                  <span className="xml-tag">SHEET</span>

                  <p>Contains complete Bhatkhande notation.</p>
                </div>
              </div>
            </div>

            {/* Metadata */}

            <div className="metadata-card">
              <h2 className="section-heading">3. Raag Metadata</h2>

              <table className="meta-table">
                <thead>
                  <tr>
                    <th>Element</th>

                    <th>Description</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td>RAAG_NAME</td>

                    <td>Name of the Raag</td>
                  </tr>

                  <tr>
                    <td>THAAT</td>

                    <td>Parent Thaat</td>
                  </tr>

                  <tr>
                    <td>AROHANA</td>

                    <td>Ascending Notes</td>
                  </tr>

                  <tr>
                    <td>AVAROHANA</td>

                    <td>Descending Notes</td>
                  </tr>

                  <tr>
                    <td>VADI</td>

                    <td>Most Important Swar</td>
                  </tr>

                  <tr>
                    <td>SAMVADI</td>

                    <td>Second Important Swar</td>
                  </tr>

                  <tr>
                    <td>PAKAD</td>

                    <td>Characteristic Phrase</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Notation */}

            <div className="notation-card">
              <h2 className="section-heading">4. Notation Guide</h2>

              <table className="meta-table">
                <thead>
                  <tr>
                    <th>Notation</th>

                    <th>Meaning</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td>S R G M</td>

                    <td>Shuddh Swaras</td>
                  </tr>

                  <tr>
                    <td>r g d n</td>

                    <td>Komal Swaras</td>
                  </tr>

                  <tr>
                    <td>M'</td>

                    <td>Tivra Madhyam</td>
                  </tr>

                  <tr>
                    <td>|</td>

                    <td>Measure Line</td>
                  </tr>

                  <tr>
                    <td>0</td>

                    <td>Rest</td>
                  </tr>

                  <tr>
                    <td>( )</td>

                    <td>Meend Ornament</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* ===========================================
    DATA REPRESENTATION
=========================================== */}

          <div className="bottom-grid">
            {/* Data Representation */}

            <div className="bottom-card">
              <h2 className="section-heading">5. Data Representation</h2>

              <p className="section-text">
                Musical notation is stored using a structured matrix where each
                row represents one line of notation from the original Bhatkhande
                manuscript.
              </p>

              <table className="meta-table">
                <thead>
                  <tr>
                    <th>Field</th>

                    <th>Description</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td>ROW</td>

                    <td>Notation Row</td>
                  </tr>

                  <tr>
                    <td>COLUMN</td>

                    <td>Cell Position</td>
                  </tr>

                  <tr>
                    <td>SYMBOL</td>

                    <td>Musical Symbol</td>
                  </tr>

                  <tr>
                    <td>TEXT</td>

                    <td>Lyrics / Annotation</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Processing Pipeline */}
             <div className="bottom-card">
              <h2 className="section-heading">6. Processing Pipeline</h2>

              <div className="pipeline">
                <div className="step">📖 Source Book</div>

                <div className="arrow">↓</div>

                <div className="step">📝 Manual Annotation</div>

                <div className="arrow">↓</div>

                <div className="step">🧾 XML Encoding</div>

                <div className="arrow">↓</div>

                <div className="step">✔ Validation</div>

                <div className="arrow">↓</div>

                <div className="step">💾 XML Dataset</div>
              </div>
            </div>
          </div>


          {/* ===========================================
    CITATION
=========================================== */}

          <div className="citation-card">
            <h2 className="section-heading">7. License & Citation</h2>

            <p>
              If you use this dataset in your research, please cite the
              following paper.
            </p>

            <pre className="citation-box">
              {`Misra, Chandan et al.

SANGEET:
An XML Dataset for Hindustani
Music Information Retrieval.

CMMR 2023.`}
            </pre>

            <div className="license-box">
            Dataset intended for academic and research purposes only.
            </div>
          </div>
        </>
      )}

      {activeTab === "FAQ" && <Faq />}

      {activeTab === "License & Citation" && <LicenseAndCitation />}
    </div>
  );
}