import React, { useMemo, useState } from "react";
import "./Styles/DataField.css";

import {
  Database,
  FileText,
  Layers,
  Table2,
  Link2,
  Search,
  Download,
  Copy,
  Info,
} from "lucide-react";

// --- Field dataset - swap with real generated data / CSV import later ---
const FIELDS = [
  // INFO (12)
  { name: "COMPOSITION_ID", section: "INFO", type: "xs:string", cardinality: "1", description: "Unique identifier of the composition", example: "BH-0042" },
  { name: "COMPOSITION_TITLE", section: "INFO", type: "xs:string", cardinality: "1", description: "Title of the composition", example: "Piya Bin" },
  { name: "AUTHOR", section: "INFO", type: "xs:string", cardinality: "1", description: "Author of the musical composition", example: "Pt. Vishnu Narayan Bhatkhande" },
  { name: "SOURCE_BOOK", section: "INFO", type: "xs:string", cardinality: "1", description: "Source book name (Kramik Pustak Malika)", example: "Kramik Pustak Malika" },
  { name: "VOLUME_NO", section: "INFO", type: "xs:string", cardinality: "1", description: "Volume number in the book series", example: "Vol. 2" },
  { name: "PAGE_NO", section: "INFO", type: "xs:positiveInteger", cardinality: "1", description: "Page number in the source book", example: "124" },
  { name: "NOTATION_SYSTEM", section: "INFO", type: "xs:string", cardinality: "1", description: "Notation system used (Bhatkhande)", example: "Bhatkhande" },
  { name: "YEAR", section: "INFO", type: "xs:gYear", cardinality: "0..1", description: "Year of original publication", example: "1910" },
  { name: "LANGUAGE", section: "INFO", type: "xs:string", cardinality: "1", description: "Language of the source (Hindi)", example: "Hindi" },
  { name: "COMPOSITION_TYPE", section: "INFO", type: "xs:string", cardinality: "1", description: "Form of the composition (e.g. Khyal, Bandish)", example: "Khyal" },
  { name: "DIGITIZED_BY", section: "INFO", type: "xs:string", cardinality: "0..1", description: "Person/team who digitized the entry", example: "Dataset Team" },
  { name: "REMARKS", section: "INFO", type: "xs:string", cardinality: "0..1", description: "Free-text notes about the composition", example: "Verified against 2nd edition" },

  // TAAL (10)
  { name: "TAAL_NAME", section: "TAAL", type: "xs:string", cardinality: "1", description: "Name of the taal (e.g. Tritaal)", example: "Tritaal" },
  { name: "MAATRA", section: "TAAL", type: "xs:positiveInteger", cardinality: "1", description: "Total number of maatra in the taal", example: "16" },
  { name: "TAALI", section: "TAAL", type: "xs:string", cardinality: "1..*", description: "Positions of taali (stressed beats)", example: "1, 5, 13" },
  { name: "KHAALI", section: "TAAL", type: "xs:string", cardinality: "1..*", description: "Positions of khaali (unstressed beats)", example: "9" },
  { name: "LAY", section: "TAAL", type: "xs:string", cardinality: "0..1", description: "Tempo indication (Vilambit, Madhya, Drut)", example: "Madhya" },
  { name: "VIBHAAG", section: "TAAL", type: "xs:positiveInteger", cardinality: "1", description: "Number of vibhaag (sections) in the cycle", example: "4" },
  { name: "THEKA", section: "TAAL", type: "xs:string", cardinality: "0..1", description: "Bol pattern of the taal's basic rhythmic syllables", example: "Dha Dhin Dhin Dha" },
  { name: "JATI", section: "TAAL", type: "xs:string", cardinality: "0..1", description: "Classification of the taal by matra count per vibhaag", example: "Chatasra" },
  { name: "GATI", section: "TAAL", type: "xs:string", cardinality: "0..1", description: "Subdivision pattern of each beat", example: "Chaturasra" },
  { name: "SAM", section: "TAAL", type: "xs:positiveInteger", cardinality: "1", description: "Position of the sam (first beat) in the cycle", example: "1" },

  // RAAG (12)
  { name: "RAAG_NAME", section: "RAAG", type: "xs:string", cardinality: "1", description: "Name of the Raag", example: "Bhairav" },
  { name: "THAAT", section: "RAAG", type: "xs:string", cardinality: "1", description: "Parent thaat of the raag", example: "Bhairav" },
  { name: "AROHANA", section: "RAAG", type: "xs:string", cardinality: "1", description: "Ascending note sequence", example: "S r G m P d N S'" },
  { name: "AVAROHANA", section: "RAAG", type: "xs:string", cardinality: "1", description: "Descending note sequence", example: "S' N d P m G r S" },
  { name: "VADI", section: "RAAG", type: "xs:string", cardinality: "0..1", description: "Most important note of the raag", example: "d" },
  { name: "SAMVADI", section: "RAAG", type: "xs:string", cardinality: "0..1", description: "Second most important note", example: "r" },
  { name: "JAATI", section: "RAAG", type: "xs:string", cardinality: "0..1", description: "Classification by note count (Aud./Shad./Sam.)", example: "Sampurna - Sampurna" },
  { name: "PAKAD", section: "RAAG", type: "xs:string", cardinality: "0..1", description: "Characteristic melodic phrase of the raag", example: "S, r S, d, S r G" },
  { name: "SAMAY", section: "RAAG", type: "xs:string", cardinality: "0..1", description: "Time of day traditionally associated with the raag", example: "Early morning" },
  { name: "VARJIT_SWAR", section: "RAAG", type: "xs:string", cardinality: "0..1", description: "Notes omitted from the raag", example: "None" },
  { name: "RAAG_ANGA", section: "RAAG", type: "xs:string", cardinality: "0..1", description: "Poorvang / Uttarang classification", example: "Poorvang" },
  { name: "RAAG_TYPE", section: "RAAG", type: "xs:string", cardinality: "0..1", description: "Odava / Shadava / Sampurna classification", example: "Sampurna" },

  // SHEET (24)
  { name: "TOTAL_LINES", section: "SHEET", type: "xs:positiveInteger", cardinality: "1", description: "Total number of lines in the sheet", example: "42" },
  { name: "LINE_NO", section: "SHEET", type: "xs:positiveInteger", cardinality: "1..*", description: "Sequential line number in the sheet", example: "1" },
  { name: "LINE_TYPE", section: "SHEET", type: "xs:string", cardinality: "1..*", description: "Section type (Sthayi, Antara, Sanchari, Abhog)", example: "Sthayi" },
  { name: "SWAR_TEXT", section: "SHEET", type: "xs:string", cardinality: "1..*", description: "Notation text (swar sequence) for the line", example: "S r G m P" },
  { name: "BOL_TEXT", section: "SHEET", type: "xs:string", cardinality: "1..*", description: "Lyric syllables aligned with the swar text", example: "Pi-ya bin" },
  { name: "MATRA_COUNT", section: "SHEET", type: "xs:positiveInteger", cardinality: "1..*", description: "Number of maatra spanned by the line", example: "16" },
  { name: "TAAL_CYCLE_NO", section: "SHEET", type: "xs:positiveInteger", cardinality: "1..*", description: "Taal cycle number the line belongs to", example: "1" },
  { name: "OCTAVE_MARK", section: "SHEET", type: "xs:string", cardinality: "0..*", description: "Octave indicator (mandra / madhya / taar)", example: "taar" },
  { name: "MEEND", section: "SHEET", type: "xs:string", cardinality: "0..*", description: "Glide marking between notes", example: "G~m" },
  { name: "GAMAK", section: "SHEET", type: "xs:string", cardinality: "0..*", description: "Ornamentation marking", example: "G(gamak)" },
  { name: "KAN_SWAR", section: "SHEET", type: "xs:string", cardinality: "0..*", description: "Grace note marking", example: "(r)G" },
  { name: "KRINTAN", section: "SHEET", type: "xs:string", cardinality: "0..*", description: "Pluck / hammer-on ornament marking", example: "S/G" },
  { name: "MURKI", section: "SHEET", type: "xs:string", cardinality: "0..*", description: "Fast turn ornament marking", example: "GrS" },
  { name: "PAUSE_MARKER", section: "SHEET", type: "xs:string", cardinality: "0..*", description: "Rest / pause marking within a line", example: "," },
  { name: "SAM_MARKER", section: "SHEET", type: "xs:string", cardinality: "0..*", description: "Marks the sam beat position in the line", example: "X" },
  { name: "STANZA_NO", section: "SHEET", type: "xs:positiveInteger", cardinality: "0..1", description: "Stanza number within the section", example: "1" },
  { name: "SPACING_TAG", section: "SHEET", type: "xs:string", cardinality: "0..*", description: "Layout spacing metadata for rendering", example: "wide" },
  { name: "ALIGNMENT_TAG", section: "SHEET", type: "xs:string", cardinality: "0..*", description: "Alignment of bol to swar for rendering", example: "center" },
  { name: "SYLLABLE_COUNT", section: "SHEET", type: "xs:positiveInteger", cardinality: "0..1", description: "Number of syllables in the line", example: "5" },
  { name: "TRANSLITERATION", section: "SHEET", type: "xs:string", cardinality: "0..1", description: "Roman transliteration of the bol text", example: "piya bin" },
  { name: "PAGE_REF", section: "SHEET", type: "xs:positiveInteger", cardinality: "0..1", description: "Source page reference for the line", example: "124" },
  { name: "LINE_NOTES", section: "SHEET", type: "xs:string", cardinality: "0..1", description: "Free-text annotation for the line", example: "Repeat with variation" },
  { name: "VERSE_NO", section: "SHEET", type: "xs:positiveInteger", cardinality: "0..1", description: "Verse number within the composition", example: "2" },
  { name: "REPEAT_MARK", section: "SHEET", type: "xs:string", cardinality: "0..*", description: "Marks repeated phrases within the line", example: "x2" },
].map((f, i) => ({ id: `${f.section}-${i}`, ...f }));

const SECTION_META = {
  INFO: { label: "INFO", badgeClass: "df-badge-info", dotClass: "df-dot-info" },
  TAAL: { label: "TAAL", badgeClass: "df-badge-taal", dotClass: "df-dot-taal" },
  RAAG: { label: "RAAG", badgeClass: "df-badge-raag", dotClass: "df-dot-raag" },
  SHEET: { label: "SHEET", badgeClass: "df-badge-sheet", dotClass: "df-dot-sheet" },
};

const PAGE_SIZE = 15;

function buildXPath(field) {
  if (field.section === "SHEET") {
    return field.name === "TOTAL_LINES"
      ? "/swarlipi/SHEET/TOTAL_LINES"
      : `/swarlipi/SHEET/LINE/${field.name}`;
  }
  return `/swarlipi/${field.section}/${field.name}`;
}

function buildValidation(field) {
  if (field.type === "xs:positiveInteger") return "Must be a positive integer";
  if (field.type === "xs:gYear") return "Must be a valid 4-digit year";
  if (field.cardinality.includes("*")) return "Must contain at least one value";
  return "Must be a non-empty string";
}

function buildAppliesTo(field) {
  return field.section === "SHEET" ? "All composition lines" : "All compositions";
}

function buildRelated(field) {
  const siblings = FIELDS.filter(
    (f) => f.section === field.section && f.name !== field.name
  );
  return siblings.slice(0, 4).map((f) => f.name);
}

function buildSnippet(field) {
  if (field.name === "RAAG_NAME") {
    return `<RAAG>
  <RAAG_NAME>Bhairav</RAAG_NAME>
  <THAAT>Bhairav</THAAT>
  <AROHANA> S r G m P d N S' </AROHANA>
  <AVAROHANA> S' N d P m G r S </AVAROHANA>
  <VADI>d</VADI>
  <SAMVADI>r</SAMVADI>
  <JAATI>Sampurna - Sampurna</JAATI>
</RAAG>`;
  }

  const wrapper =
    field.section === "SHEET" && field.name !== "TOTAL_LINES"
      ? "LINE"
      : field.section;

  const siblings = FIELDS.filter(
    (f) =>
      f.section === field.section &&
      f.name !== field.name &&
      (field.name === "TOTAL_LINES" ? f.name === "TOTAL_LINES" : true)
  ).slice(0, 2);

  const lines = [field, ...siblings]
    .filter((v, idx, arr) => arr.findIndex((x) => x.name === v.name) === idx)
    .map((f) => `  <${f.name}>${f.example}</${f.name}>`)
    .join("\n");

  return `<${wrapper}>\n${lines}\n</${wrapper}>`;
}

function getFieldDetail(field) {
  if (!field) return null;
  if (field.name === "RAAG_NAME") {
    return {
      ...field,
      required: true,
      appliesTo: "All compositions",
      xpath: "/swarlipi/RAAG/RAAG_NAME",
      validation: "Must be a valid raag name as per dataset taxonomy",
      related: ["THAAT", "AROHANA", "AVAROHANA", "VADI", "SAMVADI"],
      about:
        "This field identifies the raag to which the composition belongs. It is the primary key used for categorization and search/filter operations.",
      snippet: buildSnippet(field),
    };
  }

  return {
    ...field,
    required: field.cardinality === "1" || field.cardinality === "1..*",
    appliesTo: buildAppliesTo(field),
    xpath: buildXPath(field),
    validation: buildValidation(field),
    related: buildRelated(field),
    about: `This field is part of the ${field.section} section and is used wherever ${field.section.toLowerCase()}-level metadata is recorded for a composition.`,
    snippet: buildSnippet(field),
  };
}

function downloadCsv() {
  const header = "Field Name,Section,Type,Cardinality,Description\n";
  const rows = FIELDS.map(
    (f) =>
      `"${f.name}","${f.section}","${f.type}","${f.cardinality}","${f.description.replace(/"/g, '""')}"`
  ).join("\n");
  const blob = new Blob([header + rows], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "bhatkhande_data_dictionary.csv";
  a.click();
  URL.revokeObjectURL(url);
}

export default function DataField() {
  const [searchText, setSearchText] = useState("");
  const [sectionFilter, setSectionFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState("RAAG-0");
  const [copied, setCopied] = useState(false);

  const types = useMemo(
    () => Array.from(new Set(FIELDS.map((f) => f.type))),
    []
  );

  const filtered = useMemo(() => {
    return FIELDS.filter((f) => {
      const matchesSearch =
        f.name.toLowerCase().includes(searchText.toLowerCase()) ||
        f.description.toLowerCase().includes(searchText.toLowerCase());
      const matchesSection =
        sectionFilter === "all" || f.section === sectionFilter;
      const matchesType = typeFilter === "all" || f.type === typeFilter;
      return matchesSearch && matchesSection && matchesType;
    });
  }, [searchText, sectionFilter, typeFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageRows = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const selectedField =
    FIELDS.find((f) => f.id === selectedId) || FIELDS[0];
  const detail = getFieldDetail(selectedField);

  const sectionCounts = useMemo(() => {
    const counts = { INFO: 0, TAAL: 0, RAAG: 0, SHEET: 0 };
    FIELDS.forEach((f) => (counts[f.section] += 1));
    return counts;
  }, []);

  const handleFilterChange = (setter) => (e) => {
    setter(e.target.value);
    setPage(1);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(detail.snippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="df-page">
      <div className="df-toolbar-header">
        <button className="df-download-csv-btn" onClick={downloadCsv}>
          <Download size={16} />
          Download Data Dictionary (CSV)
        </button>
      </div>

      {/* Stat cards */}
      <div className="df-stats-grid">
        <div className="df-stat-card">
          <span className="df-stat-icon df-stat-icon-blue">
            <Database size={18} />
          </span>
          <div>
            <p className="df-stat-label">Total Fields</p>
            <p className="df-stat-value">{FIELDS.length}</p>
            <p className="df-stat-sub">Across all sections</p>
          </div>
        </div>
        <div className="df-stat-card">
          <span className="df-stat-icon df-stat-icon-blue">
            <FileText size={18} />
          </span>
          <div>
            <p className="df-stat-label">INFO Fields</p>
            <p className="df-stat-value">{sectionCounts.INFO}</p>
          </div>
        </div>
        <div className="df-stat-card">
          <span className="df-stat-icon df-stat-icon-orange">
            <FileText size={18} />
          </span>
          <div>
            <p className="df-stat-label">TAAL Fields</p>
            <p className="df-stat-value">{sectionCounts.TAAL}</p>
          </div>
        </div>
        <div className="df-stat-card">
          <span className="df-stat-icon df-stat-icon-purple">
            <Layers size={18} />
          </span>
          <div>
            <p className="df-stat-label">RAAG Fields</p>
            <p className="df-stat-value">{sectionCounts.RAAG}</p>
          </div>
        </div>
        <div className="df-stat-card">
          <span className="df-stat-icon df-stat-icon-green">
            <Table2 size={18} />
          </span>
          <div>
            <p className="df-stat-label">SHEET Fields</p>
            <p className="df-stat-value">{sectionCounts.SHEET}</p>
          </div>
        </div>
        <div className="df-stat-card">
          <span className="df-stat-icon df-stat-icon-orange">
            <Link2 size={18} />
          </span>
          <div>
            <p className="df-stat-label">Attributes</p>
            <p className="df-stat-value">18</p>
          </div>
        </div>
      </div>

      {/* Main layout */}
      <div className="df-layout">
        {/* Left: table panel */}
        <div className="df-table-panel">
          <h3 className="df-panel-title">All Data Fields</h3>

          <div className="df-filters-row">
            <div className="df-search-wrap">
              <Search size={16} className="df-search-icon" />
              <input
                type="text"
                value={searchText}
                onChange={(e) => {
                  setSearchText(e.target.value);
                  setPage(1);
                }}
                placeholder="Search fields..."
                className="df-search-input"
              />
            </div>
            <select
              value={sectionFilter}
              onChange={handleFilterChange(setSectionFilter)}
              className="df-select"
            >
              <option value="all">All Sections</option>
              <option value="INFO">INFO</option>
              <option value="TAAL">TAAL</option>
              <option value="RAAG">RAAG</option>
              <option value="SHEET">SHEET</option>
            </select>
            <select
              value={typeFilter}
              onChange={handleFilterChange(setTypeFilter)}
              className="df-select"
            >
              <option value="all">All Types</option>
              {types.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div className="df-table-wrap">
            <table className="df-table">
              <thead>
                <tr>
                  <th>Field Name</th>
                  <th>Section</th>
                  <th>Type</th>
                  <th>Cardinality</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                {pageRows.map((f) => (
                  <tr
                    key={f.id}
                    className={f.id === selectedId ? "df-row-active" : ""}
                    onClick={() => setSelectedId(f.id)}
                  >
                    <td className="df-cell-name">{f.name}</td>
                    <td>
                      <span
                        className={`df-badge ${SECTION_META[f.section].badgeClass}`}
                      >
                        {f.section}
                      </span>
                    </td>
                    <td className="df-cell-mono">{f.type}</td>
                    <td>{f.cardinality}</td>
                    <td className="df-cell-desc">{f.description}</td>
                  </tr>
                ))}
                {pageRows.length === 0 && (
                  <tr>
                    <td colSpan={5} className="df-empty-row">
                      No fields match your filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="df-pagination-row">
            <p className="df-pagination-text">
              Showing {pageRows.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1}{" "}
              to {(safePage - 1) * PAGE_SIZE + pageRows.length} of{" "}
              {filtered.length} fields
            </p>
            <div className="df-pagination-controls">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  className={`df-page-btn ${p === safePage ? "df-page-btn-active" : ""}`}
                  onClick={() => setPage(p)}
                >
                  {p}
                </button>
              ))}
              <button
                className="df-page-btn"
                disabled={safePage === totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                {">"}
              </button>
            </div>
          </div>

          <div className="df-legend-row">
            {Object.entries(SECTION_META).map(([key, meta]) => (
              <span key={key} className="df-legend-item">
                <span className={`df-legend-dot ${meta.dotClass}`} />
                {meta.label} ({sectionCounts[key]})
              </span>
            ))}
            <span className="df-legend-item">
              <span className="df-legend-dot df-dot-attr" />
              Attributes (18)
            </span>
          </div>
        </div>

        {/* Right: field details panel */}
        <div className="df-details-panel">
          <h3 className="df-panel-title">Field Details</h3>

          {detail && (
            <>
              <div className="df-detail-header">
                <div className="df-detail-header-left">
                  <span className="df-detail-name">{detail.name}</span>
                  <span
                    className={`df-badge ${SECTION_META[detail.section].badgeClass}`}
                  >
                    {detail.section}
                  </span>
                </div>
                {detail.required && (
                  <span className="df-required-tag">Required Field</span>
                )}
              </div>

              <dl className="df-detail-list">
                <div className="df-detail-row">
                  <dt>Data Type</dt>
                  <dd className="df-cell-mono">{detail.type}</dd>
                </div>
                <div className="df-detail-row">
                  <dt>Cardinality</dt>
                  <dd>{detail.cardinality}</dd>
                </div>
                <div className="df-detail-row">
                  <dt>Description</dt>
                  <dd>{detail.description}</dd>
                </div>
                <div className="df-detail-row">
                  <dt>Example Value</dt>
                  <dd>{detail.example}</dd>
                </div>
                <div className="df-detail-row">
                  <dt>Applies To</dt>
                  <dd>{detail.appliesTo}</dd>
                </div>
                <div className="df-detail-row">
                  <dt>XPath</dt>
                  <dd className="df-cell-mono">{detail.xpath}</dd>
                </div>
                <div className="df-detail-row">
                  <dt>Validation Rules</dt>
                  <dd>{detail.validation}</dd>
                </div>
                <div className="df-detail-row">
                  <dt>Related Fields</dt>
                  <dd className="df-related-wrap">
                    {detail.related.map((r) => (
                      <span key={r} className="df-related-chip">
                        {r}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>

              <div className="df-about-box">
                <Info size={16} className="df-about-icon" />
                <div>
                  <p className="df-about-title">About this Field</p>
                  <p className="df-about-text">{detail.about}</p>
                </div>
              </div>

              <div className="df-snippet-block">
                <div className="df-snippet-header">
                  <span>Example XML Snippet</span>
                  <button className="df-copy-btn" onClick={handleCopy}>
                    <Copy size={14} />
                    {copied ? "Copied" : ""}
                  </button>
                </div>
                <pre className="df-snippet-code">
                  <code>{detail.snippet}</code>
                </pre>
              </div>
            </>
          )}

          <div className="df-note-box">
            Note: All XML files in this dataset conform to the provided XSD
            schema.
          </div>
        </div>
      </div>
    </div>
  );
}