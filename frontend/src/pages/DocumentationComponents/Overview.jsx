import React, { useState } from "react";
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
  Check,
} from "lucide-react";

const overviewStats = [
  { icon: Music4, value: "116", label: "Compositions", note: "Across 3 Raags", tone: "blue" },
  { icon: FileText, value: "118", label: "XML Files", note: "116 compositions + raags & taals", tone: "green" },
  { icon: BookOpen, value: "168 - 486", label: "Pages (Source)", note: "Kramik Pustak Malika Vol. 2", tone: "orange" },
  { icon: CalendarDays, value: "1923", label: "Year of Publication", note: "Original publication", tone: "purple" },
];

const datasetSummary = [
  ["Raags", "Bhairav (42), Poorvi (35), Todi (39)"],
  ["Taals", "10 Distinct Taals (11 entries)"],
  ["Jaatis", "Sampoorna-Sampoorna"],
  ["Notation System", "Bhatkhande"],
  ["Lookup Files", "raags.xml, taals.xml"],
  ["Total Compositions", "116"],
];

const namingExamples = ["Bhairav-001.xml", "Poorvi-001.xml", "Todi-001.xml"];

const xmlItems = [
  ["INFO", "Title, composer, notation system, year, genre, and source URL."],
  ["RAAG_REF", "Reference ID (R001–R003) linking to raags.xml."],
  ["TAAL_REF", "Reference ID (T001–T011) linking to taals.xml."],
  ["SHEET", "Notation grid under TOTAL_LINES and LINES/LINE/ROW/COL/CONTENT."],
];

const metadataRows = [
  ["RAAG_NAME", "Name of the Raag (Bhairav, Poorvi, Todi)"],
  ["THAAT", "Thaat classification"],
  ["AROHANA", "Ascending scale (e.g. s-R-g-m-p-D-n-su)"],
  ["AVAROHANA", "Descending scale (e.g. su-n-D-p-m-g-R-s)"],
  ["VADI", "Vadi (primary note)"],
  ["SAMVADI", "Samvadi (secondary note)"],
  ["JAATI", "Jaati (Sampoorna-Sampoorna)"],
  ["PAKAD", "Characteristic phrase (e.g. s-g-m-p-D-p)"],
  ["CATEGORY", "Raag category label"],
];

const notationRows = [
  ["s R r G g m M p D d N n", "Swar (Notes)", "R g R g"],
  ["su, Ru, gu, mu, pu", "Taar Saptak (Upper)", "Ru - su gu"],
  ["sl, Dl, nl, nil", "Mandra Saptak (Lower)", "Dl-nl-s"],
  ["-", "Sustain / Beat fill", "n D - g"],
  ["<sup>...</sup>", "Kan / Grace note", "<sup>s</sup>R"],
  ["(m)", "Parenthesized / Optional note", "m g (m)"],
  ["@, #, !, $", "Ornament markers", "@mg, #m"],
];

const dataFields = [
  ["Normalized References", "Compositions link to raags.xml via RAAG_REF and taals.xml via TAAL_REF"],
  ["Grid Hierarchy", "Notation stored in LINES -> LINE -> ROW -> COL -> CONTENT with INDEX attributes"],
  ["Source Traceability", "Original filename preserved in SOURCE_FILE and NDL link in ADDITIONAL"],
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
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(citationText);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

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
          <div className="overview-code-pill">{`{Raag}-{Index}.xml`}</div>
          <div className="overview-list-wrap">
            <h3>Examples (compositions/&#123;raag&#125;/)</h3>
            <ul className="overview-bullet-list">
              {namingExamples.map((example) => (
                <li key={example}>{example}</li>
              ))}
            </ul>
          </div>
          <div className="overview-callout">
            <BadgeInfo size={16} />
            <span>
              <strong>Index:</strong> Zero-padded composition number within the raag. Original filenames (e.g. <code>Bhairav-1-168.xml</code>) are stored in <code>SOURCE_FILE</code>.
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
        <Card title="2. XML Structure" subtitle="Normalized composition hierarchy across every file">
          <pre className="overview-code-block">
            {`<COMPOSITION id="Bhairav-001">
  <INFO>...</INFO>
  <CATEGORY>Bhairav</CATEGORY>
  <RAAG_REF>R001</RAAG_REF>
  <TAAL_REF>T001</TAAL_REF>
  <SHEET>...</SHEET>
  <SOURCE_FILE>Bhairav-1-168.xml</SOURCE_FILE>
</COMPOSITION>`}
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

        <Card title="3. Raag Metadata (raags.xml)" subtitle="Each RAAG entry in raags.xml contains:">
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
            <button type="button" className="overview-copy-btn" onClick={handleCopy} aria-label="Copy citation">
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </Card>
      </section>

      <Card title="7. License" subtitle="This dataset is released for academic and research purposes.">
        <div className="overview-license-box">
          <span className="overview-license-badge">CC BY 4.0</span>
          <p>Creative Commons Attribution 4.0 International</p>
          <div className="overview-license-note">{footerText}</div>
        </div>
      </Card>
    </div>
  );
}