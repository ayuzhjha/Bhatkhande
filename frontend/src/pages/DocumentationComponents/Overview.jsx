import React from "react";
import "./Styles/Overview.css";

import {
  Music4,
  FileText,
  BookOpen,
  CalendarDays,
  Music2,
  FileBadge2,
  GraduationCap,
  BadgeInfo,
  LayoutGrid,
  PenLine,
  Rows3,
  Workflow,
  Quote,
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
  ["INFO", "Stores composition information including title, composer and metadata."],
  ["TAAL", "Stores rhythmic cycle details."],
  ["RAAG", "Stores melodic properties such as Arohana, Avarohana, Vadi and Samvadi."],
  ["SHEET", "Contains complete Bhatkhande notation."],
];

const metadataRows = [
  ["RAAG_NAME", "Name of the Raag"],
  ["THAAT", "Parent Thaat"],
  ["AROHANA", "Ascending Notes"],
  ["AVAROHANA", "Descending Notes"],
  ["VADI", "Most Important Swar"],
  ["SAMVADI", "Second Important Swar"],
  ["PAKAD", "Characteristic Phrase"],
];

const notationRows = [
  ["S R G M", "Shuddh Swaras"],
  ["r g d n", "Komal Swaras"],
  ["M'", "Tivra Madhyam"],
  ["|", "Measure Line"],
  ["0", "Rest"],
  ["( )", "Meend Ornament"],
];

const dataFields = [
  ["ROW", "Notation Row"],
  ["COLUMN", "Cell Position"],
  ["SYMBOL", "Musical Symbol"],
  ["TEXT", "Lyrics / Annotation"],
];

const pipelineSteps = [
  "Source Book",
  "Manual Annotation",
  "XML Encoding",
  "Validation",
  "XML Dataset",
];

const citationText = `Misra, Chandan et al.

SANGEET:
An XML Dataset for Hindustani
Music Information Retrieval.

CMMR 2023.`;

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
          <span className="overview-kicker">Documentation</span>
          <h2>1. Overview</h2>
          <p>
            The Bhatkhande Dataset is a collection of Hindustani music compositions transcribed in the notation system of Pt. Vishnu Narayan Bhatkhande from the book series <strong>"Kramik Pustak Malika"</strong>.
          </p>
        </div>

        <div className="overview-hero-chip">
          <Music2 size={18} />
          <span>Hindustani Music Dataset</span>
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

      <section className="overview-row overview-row-3">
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

        <Card title="3. Raag Metadata" subtitle="Primary musical attributes captured in the XML">
          <table className="overview-data-table">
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
          <table className="overview-data-table">
            <tbody>
              {notationRows.map(([symbol, meaning]) => (
                <tr key={symbol}>
                  <td>{symbol}</td>
                  <td>{meaning}</td>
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

        <Card title="6. Processing Pipeline" subtitle="From source book to structured dataset">
          <div className="overview-pipeline">
            {pipelineSteps.map((step, index) => (
              <React.Fragment key={step}>
                <div className="overview-pipeline-step">
                  <Workflow size={16} />
                  <span>{step}</span>
                </div>
                {index < pipelineSteps.length - 1 ? <div className="overview-pipeline-arrow">↓</div> : null}
              </React.Fragment>
            ))}
          </div>
        </Card>
      </section>

      <Card title="7. License & Citation" subtitle="Use the dataset with attribution">
        <div className="overview-citation-grid">
          <div className="overview-citation-box">
            <p>If you use this dataset in your research, please cite the following paper.</p>
            <pre>{citationText}</pre>
          </div>

          <div className="overview-license-box">
            <span className="overview-license-badge">CC BY-NC 4.0</span>
            <p>Attribution required. Commercial use is governed by the project’s published terms.</p>
          </div>
        </div>
      </Card>
    </div>
  );
}