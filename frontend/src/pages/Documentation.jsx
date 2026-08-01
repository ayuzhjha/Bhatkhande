import React, { useState } from "react";
import "./Documentation.css";

import {
  Music4,
  FileText,
  BookOpen,
  CalendarDays,
  HelpCircle,
  Layers,
  Code2,
  Quote,
  ShieldCheck,
  Search,
  ChevronDown,
  Mail,
  Info,
} from "lucide-react";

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

// --- FAQ data - swap questions/answers with real content later ---
const FAQ_CATEGORIES = [
  {
    id: "general",
    name: "General",
    icon: HelpCircle,
    colorClass: "faq-cat-blue",
    questions: [
      "What is the Bhatkhande Dataset?",
      "Who created this dataset?",
      "What notation system is used?",
      "What is the source of the compositions?",
      "Is the dataset free to use?",
      "How many compositions are included?",
    ],
  },
  {
    id: "data",
    name: "Data & Content",
    icon: Layers,
    colorClass: "faq-cat-green",
    questions: [
      "Which raags are included in the dataset?",
      "What musical elements are annotated?",
      "Are the lyrics (bol) included?",
      "Are taals (rhythmic cycles) specified?",
      "Are all compositions in the same format?",
      "How are the compositions organized?",
    ],
  },
  {
    id: "technical",
    name: "Technical",
    icon: Code2,
    colorClass: "faq-cat-purple",
    questions: [
      "In what format is the dataset available?",
      "How is the XML file structured?",
      "What does each XML file represent?",
      "Which character encoding is used?",
      "How can I validate the XML files?",
      "What software/tools are recommended?",
    ],
  },
  {
    id: "usage",
    name: "Usage & Citation",
    icon: Quote,
    colorClass: "faq-cat-orange",
    questions: [
      "How should I cite the Bhatkhande Dataset?",
      "Can I use this dataset in commercial projects?",
      "Do I need to inform you if I use this dataset?",
      "Where can I find the citation in BibTeX format?",
    ],
  },
  {
    id: "license",
    name: "License",
    icon: ShieldCheck,
    colorClass: "faq-cat-teal",
    questions: [
      "Under which license is the dataset released?",
      "What are the terms of the license?",
      "What is required for attribution?",
    ],
  },
];

function splitInTwo(arr) {
  const mid = Math.ceil(arr.length / 2);
  return [arr.slice(0, mid), arr.slice(mid)];
}

function FaqSection() {
  const [searchText, setSearchText] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [openQuestion, setOpenQuestion] = useState(null);

  const toggleQuestion = (key) =>
    setOpenQuestion((cur) => (cur === key ? null : key));

  const visibleCategories = FAQ_CATEGORIES.filter(
    (cat) => categoryFilter === "all" || categoryFilter === cat.id,
  )
    .map((cat) => ({
      ...cat,
      questions: cat.questions.filter((q) =>
        q.toLowerCase().includes(searchText.toLowerCase()),
      ),
    }))
    .filter((cat) => cat.questions.length > 0);

  return (
    <div className="faq-layout">
      {/* Sidebar */}
      <div className="faq-sidebar">
        <h2 className="faq-sidebar-title">FAQ Categories</h2>
        <div className="faq-cat-list">
          <button
            className={`faq-cat-item ${categoryFilter === "all" ? "faq-cat-item-active" : ""}`}
            onClick={() => setCategoryFilter("all")}
          >
            <span className="faq-cat-icon faq-cat-blue">
              <HelpCircle size={16} />
            </span>
            <span className="faq-cat-name">All</span>
            <span className="faq-cat-count">
              {FAQ_CATEGORIES.reduce((sum, c) => sum + c.questions.length, 0)}
            </span>
          </button>
          {FAQ_CATEGORIES.map((cat) => {
            const CatIcon = cat.icon;
            return (
              <button
                key={cat.id}
                className={`faq-cat-item ${categoryFilter === cat.id ? "faq-cat-item-active" : ""}`}
                onClick={() => setCategoryFilter(cat.id)}
              >
                <span className={`faq-cat-icon ${cat.colorClass}`}>
                  <CatIcon size={16} />
                </span>
                <span className="faq-cat-name">{cat.name}</span>
                <span className="faq-cat-count">{cat.questions.length}</span>
              </button>
            );
          })}
        </div>

        <div className="faq-contact-card">
          <h3 className="faq-contact-title">Still have questions?</h3>
          <p className="faq-contact-text">
            If you cannot find the answer you are looking for, please contact
            the dataset maintainers.
          </p>
          <button className="faq-contact-btn">
            <Mail size={16} />
            Contact Us
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="faq-main">
        <div className="faq-toolbar">
          <div className="faq-search-wrap">
            <Search size={16} className="faq-search-icon" />
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search FAQs..."
              className="faq-search-input"
            />
          </div>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="faq-cat-select"
          >
            <option value="all">All Categories</option>
            {FAQ_CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {visibleCategories.length === 0 && (
          <p className="faq-empty-text">No questions match your search.</p>
        )}

        {visibleCategories.map((cat) => {
          const CatIcon = cat.icon;
          const [colA, colB] = splitInTwo(cat.questions);
          return (
            <div key={cat.id} className="faq-category-block">
              <h3 className={`faq-category-heading ${cat.colorClass}`}>
                <CatIcon size={16} />
                {cat.name}
              </h3>
              <div className="faq-question-grid">
                <div className="faq-question-col">
                  {colA.map((q, i) => {
                    const key = `${cat.id}-${i}`;
                    const isOpen = openQuestion === key;
                    return (
                      <div key={key} className="faq-question-item">
                        <button
                          className="faq-question-btn"
                          onClick={() => toggleQuestion(key)}
                        >
                          <span>
                            {i + 1}. {q}
                          </span>
                          <ChevronDown
                            size={16}
                            className={`faq-chevron ${isOpen ? "faq-chevron-open" : ""}`}
                          />
                        </button>
                        {isOpen && (
                          <p className="faq-answer">Answer coming soon.</p>
                        )}
                      </div>
                    );
                  })}
                </div>
                <div className="faq-question-col">
                  {colB.map((q, i) => {
                    const num = colA.length + i + 1;
                    const key = `${cat.id}-${colA.length + i}`;
                    const isOpen = openQuestion === key;
                    return (
                      <div key={key} className="faq-question-item">
                        <button
                          className="faq-question-btn"
                          onClick={() => toggleQuestion(key)}
                        >
                          <span>
                            {num}. {q}
                          </span>
                          <ChevronDown
                            size={16}
                            className={`faq-chevron ${isOpen ? "faq-chevron-open" : ""}`}
                          />
                        </button>
                        {isOpen && (
                          <p className="faq-answer">Answer coming soon.</p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}

        <div className="faq-footer-note">
          <Info size={16} />
          <span>
            If you have additional questions or need any clarifications, please
            reach out to us.
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Documentation() {
  const [activeTab, setActiveTab] = useState("Overview");

  const isFaq = activeTab === "FAQ";

  return (
    <div className="doc-page">
      {/* Header */}

      <div className="doc-header">
        <div className="doc-header-left">
          {isFaq ? (
            <HelpCircle className="doc-icon" color="#2563eb" />
          ) : (
            <BookIcon />
          )}

          <div>
            <h1 className="doc-title">
              {isFaq ? "Frequently Asked Questions (FAQ)" : "Documentation"}
            </h1>

            <p className="doc-subtitle">
              {isFaq
                ? "Find answers to common questions about the Bhatkhande Dataset."
                : "Complete guide to the Bhatkhande Hindustani Music Dataset"}
            </p>
          </div>
        </div>

        <button className="doc-download-btn">
          <DownloadIcon />

          {isFaq ? "Download FAQ (PDF)" : "Download Documentation (PDF)"}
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
              ðŸ“„ Dataset intended for academic and research purposes only.
            </div>
          </div>
        </>
      )}

      {activeTab === "FAQ" && <FaqSection />}
    </div>
  );
}
