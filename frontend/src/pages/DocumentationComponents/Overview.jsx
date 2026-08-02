import React from "react";
import "./Styles/Overview.css";

import {
  Music4,
  FileText,
  BookOpen,
  CalendarDays,
  BadgeInfo,
  Rows3,
  Quote,
  FileBadge2,
  GraduationCap,
  Copy,
  ChevronRight,
} from "lucide-react";

const overviewStats = [
  { icon: Music4, value: "116", label: "Compositions", note: "Across 3 Raags", tone: "blue" },
  { icon: FileText, value: "116", label: "XML Files", note: "Well-structured", tone: "green" },
  { icon: BookOpen, value: "168 - 220", label: "Pages (Source)", note: "Kramik Pustak Malika", tone: "orange" },
  { icon: CalendarDays, value: "1923", label: "Year of Publication", note: "Original publication", tone: "purple" },
];

const datasetSummary = [
  ["Raags", "Bhairav, Todi, Poorvi"],
  ["Taals", "7 Types"],
  ["Jaatis", "5 Types"],
  ["Notation System", "Bhatkhande"],
  ["Total XML Files", "116"],
  ["Total Compositions", "116"],
];

const namingExamples = ["Bhairav-1-168.xml", "Todi-5-142.xml", "Poorvi-12-185.xml"];

const xmlItems = [
  ["INFO", "General information about the composition."],
  ["TAAL", "Taal (rhythmic cycle) information."],
  ["RAAG", "Raag details, including arohan, avarohan, vadi, etc."],
  ["SHEET", "Swarlipi notation organized in lines, rows and columns."],
];

const metadataRows = [
  ["RAAG_NAME", "Name of the Raag"],
  ["THAAT", "Thaat classification"],
  ["AROHANA", "Ascending scale (Aroh)"],
  ["AVAROHANA", "Descending scale (Avroh)"],
  ["VADI", "Vadi (primary note)"],
  ["SAMVADI", "Samvadi (secondary note)"],
  ["JAATI", "Jaati (Sampurna / Audav / Shadav)"],
  ["PAKAD", "Characteristic phrases"],
];

const notationRows = [
  ["s r g m p d n", "Swar (Notes)", "s r g m p d n"],
  ["S' R' G' M' P' D' N'", "Taar Saptak (Upper)", "S' R' G' M' P' D' N'"],
  ["s, r, g, m, p, d, n,", "Mandra Saptak (Lower)", "s, r, g, m, p, d, n,"],
  ["-", "Sustain", "-"],
  ["|", "Bar line (Matra end)", "p | d n"],
  ["0 0 g m", "Rest / Khali", "0 0 g m"],
  ["(g) m p", "Ornament / Meend", "(g) m p"],
  ["sup", "Octave indicator", "g^"],
];

const dataFields = [
  ["Note Sequence", "Ordered sequence of notes with octave information"],
  ["Frequency Distribution", "Count of each note occurrence"],
  ["Taal Alignment", "Notes mapped to matra positions"],
];

const citationText = `Misra, C., & Chakraborty, A. (2024). Bhatkhande Hindustani Music Dataset: Symbolic Notation of Compositions from Kramik Pustak Malika. XIM University. [Dataset].
https://github.com/cmisra/Sangeet`;

const footerText = "This dataset is released for academic and research purposes.";

function Card({ title, subtitle, children, className = "" }) {
  return (
    <section className={`ov-card ${className}`.trim()}>
      <header className="ov-card-header">
        <div>
          <h2>{title}</h2>
          {subtitle ? <p>{subtitle}</p> : null}
        </div>
      </header>
      {children}
    </section>
  );
}

export default function Overview() {
  return (
    <div className="overview-page">
      <section className="overview-hero">
        <div className="overview-hero-copy">
          <span className="overview-kicker">1. Overview</span>
          <h2>Bhatkhande Dataset</h2>
          <p>
            The Bhatkhande Dataset is a collection of Hindustani music compositions transcribed in the notation system of Pt. Vishnu Narayan Bhatkhande from the book series <strong>"Kramik Pustak Malika"</strong>.
          </p>
        </div>
      </section>

      <section className="overview-stats-grid">
        {overviewStats.map((item) => {
          const Icon = item.icon;
          return (
            <article key={item.label} className={`overview-stat tone-${item.tone}`}>
              <div className="overview-stat-icon">
                <Icon size={22} />
              </div>
              <div className="overview-stat-copy">
                <div className="overview-stat-value">{item.value}</div>
                <div className="overview-stat-label">{item.label}</div>
                <div className="overview-stat-note">{item.note}</div>
              </div>
            </article>
          );
        })}
      </section>

      <section className="overview-row overview-row-3 overview-summary-grid">
        <Card title="Dataset Contents" subtitle="A quick summary of the archive">
          <dl className="overview-table-list">
            {datasetSummary.map(([label, value]) => (
              <div key={label} className="overview-table-row">
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </Card>

        <Card title="File Naming Convention" subtitle="Consistent and searchable filenames">
          <div className="overview-code-pill">{`{Raag}-{Index}-{Page}.xml`}</div>
          <div className="overview-list-wrap">
            <h3>Examples</h3>
            <ul className="overview-bullet-list">
              {namingExamples.map((example) => (
                <li key={example}>{example}</li>
              ))}
            </ul>
          </div>
          <div className="overview-callout">
            <BadgeInfo size={16} />
            <span>
              <strong>Index:</strong> Composition number within the raag. <strong>Page:</strong> Page number in the source book.
            </span>
          </div>
        </Card>

        <Card title="Source Snapshot" subtitle="What the dataset is built from">
          <div className="overview-mini-stack">
            <div className="overview-mini-row">
              <FileBadge2 size={16} />
              <span>Kramik Pustak Malika</span>
            </div>
            <div className="overview-mini-row">
              <GraduationCap size={16} />
              <span>Pt. Vishnu Narayan Bhatkhande</span>
            </div>
            <div className="overview-mini-row">
              <Quote size={16} />
              <span>Notation transcribed from the original compositions</span>
            </div>
          </div>
        </Card>
      </section>

      <section className="overview-row overview-row-3">
        <Card title="2. XML Structure" subtitle="The same hierarchy appears in every file">
          <pre className="overview-code-block">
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

          <div className="overview-item-list">
            {xmlItems.map(([name, description]) => (
              <div key={name} className="overview-item-row">
                <span className="overview-tag">{name}</span>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card title="3. Raag Metadata (RAAG Section)" subtitle="Raag section contains the following elements:">
          <table className="overview-data-table overview-data-table-with-example">
            <tbody>
              {metadataRows.map(([field, description]) => (
                <tr key={field}>
                  <td>{field}</td>
                  <td>{description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card title="4. Notation Guide" subtitle="Symbols used in the notation layer">
          <table className="overview-data-table overview-data-table-with-example">
            <tbody>
              {notationRows.map(([symbol, meaning, example]) => (
                <tr key={symbol}>
                  <td>{symbol}</td>
                  <td>{meaning}</td>
                  <td>{example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </section>

      <section className="overview-row overview-row-2">
        <Card title="5. Data Representation" subtitle="How notation is organized across rows and columns">
          <div className="overview-chip-grid">
            {dataFields.map(([field, description]) => (
              <div key={field} className="overview-chip-card">
                <Rows3 size={16} />
                <div>
                  <h3>{field}</h3>
                  <p>{description}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="6. How to Cite" subtitle="If you use this dataset in your research, please cite as:">
          <div className="overview-cite-box">
            <p>{citationText}</p>
            <button type="button" className="overview-copy-btn" aria-label="Copy citation">
              <Copy size={14} />
              Copy
            </button>
          </div>
        </Card>
      </section>

      <Card title="7. License" subtitle="This dataset is released for academic and research purposes.">
        <div className="overview-license-box">
          <span className="overview-license-badge">CC BY-NC 4.0</span>
          <p>Attribution-NonCommercial 4.0 International</p>
          <div className="overview-license-note">{footerText}</div>
        </div>
      </Card>
    </div>
  );
}