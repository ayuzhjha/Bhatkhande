import React, { useMemo, useState } from "react";
import "./Styles/DataField.css";

import {
  Database,
  FileText,
  Layers,
  Table2,
  Link2,
  Search,
  Copy,
  Info,
} from "lucide-react";

const FIELDS = [
  // INFO & COMPOSITION METADATA (10)
  { name: "TITLE", section: "INFO", type: "xs:string", cardinality: "1", description: "Composition index and source volume title", example: "Composition 107 Volume 2 Kramik Pustak Malika" },
  { name: "COMPOSER", section: "INFO", type: "xs:string", cardinality: "1", description: "Composer / author of the notation", example: "Vishnu Narayan Bhatkhande" },
  { name: "NOTATION-SYSTEM", section: "INFO", type: "xs:string", cardinality: "1", description: "Notation system used in the file", example: "Bhatkhande" },
  { name: "YEAR", section: "INFO", type: "xs:gYear", cardinality: "1", description: "Year of source publication", example: "1923" },
  { name: "GENRE", section: "INFO", type: "xs:string", cardinality: "1", description: "Musical genre of the composition", example: "Hindusthani Sangeet" },
  { name: "ADDITIONAL", section: "INFO", type: "xs:anyURI", cardinality: "1", description: "NDL IIT Kharagpur reference URL for the source", example: "http://ndl.iitkgp.ac.in/document/..." },
  { name: "CATEGORY", section: "INFO", type: "xs:string", cardinality: "1", description: "Raag category label on COMPOSITION", example: "Bhairav" },
  { name: "RAAG_REF", section: "INFO", type: "xs:string", cardinality: "1", description: "Foreign-key ID linking to raags.xml (R001–R003)", example: "R001" },
  { name: "TAAL_REF", section: "INFO", type: "xs:string", cardinality: "1", description: "Foreign-key ID linking to taals.xml (T001–T011)", example: "T001" },
  { name: "SOURCE_FILE", section: "INFO", type: "xs:string", cardinality: "1", description: "Original unnormalized XML filename with page number", example: "Bhairav-1-168.xml" },

  // TAAL (taals.xml) (10)
  { name: "TAAL_NAME", section: "TAAL", type: "xs:string", cardinality: "1", description: "Name of the taal (10 distinct taals across T001–T011)", example: "Tritaal" },
  { name: "BIBHAGA", section: "TAAL", type: "xs:positiveInteger", cardinality: "1", description: "Number of vibhaag (divisions) in the taal cycle", example: "4" },
  { name: "MAATRA", section: "TAAL", type: "xs:positiveInteger", cardinality: "1", description: "Total beats (maatra) in one cycle", example: "16" },
  { name: "AVARTANA", section: "TAAL", type: "xs:positiveInteger", cardinality: "1", description: "Number of cycles per repetition", example: "1" },
  { name: "BEAT_PATTERN", section: "TAAL", type: "xs:string", cardinality: "1", description: "Hyphen-separated beat count per vibhaag", example: "4-4-4-4" },
  { name: "ALTERNATE_BEAT_PATTERN", section: "TAAL", type: "xs:string", cardinality: "0..1", description: "Alternate beat grouping if applicable (NA when unused)", example: "NA" },
  { name: "TAALI_COUNT", section: "TAAL", type: "xs:positiveInteger", cardinality: "1", description: "Number of taali (clap) beats in the cycle", example: "3" },
  { name: "KHALI_COUNT", section: "TAAL", type: "xs:positiveInteger", cardinality: "1", description: "Number of khali (wave) beats in the cycle", example: "1" },
  { name: "TAALI_INDEX", section: "TAAL", type: "xs:string", cardinality: "1", description: "Hyphen-separated 1-based taali beat positions", example: "1-5-13" },
  { name: "KHALI_INDEX", section: "TAAL", type: "xs:string", cardinality: "1", description: "Hyphen-separated 1-based khali beat position(s)", example: "9" },

  // RAAG (raags.xml) (9)
  { name: "RAAG_NAME", section: "RAAG", type: "xs:string", cardinality: "1", description: "Name of the Raag (Bhairav, Poorvi, Todi)", example: "Bhairav" },
  { name: "THAAT", section: "RAAG", type: "xs:string", cardinality: "1", description: "Parent thaat classification of the raag", example: "Bhairav" },
  { name: "AROHANA", section: "RAAG", type: "xs:string", cardinality: "1", description: "Ascending scale in Ome Bhatkhande notation", example: "s-R-g-m-p-D-n-su" },
  { name: "AVAROHANA", section: "RAAG", type: "xs:string", cardinality: "1", description: "Descending scale in Ome Bhatkhande notation", example: "su-n-D-p-m-g-R-s" },
  { name: "VADI", section: "RAAG", type: "xs:string", cardinality: "1", description: "Primary (most prominent) swara of the raag", example: "D" },
  { name: "SAMVADI", section: "RAAG", type: "xs:string", cardinality: "1", description: "Secondary prominent swara of the raag", example: "R" },
  { name: "JAATI", section: "RAAG", type: "xs:string", cardinality: "1", description: "Ascent–descent note count classification", example: "Sampoorna-Sampoorna" },
  { name: "PAKAD", section: "RAAG", type: "xs:string", cardinality: "0..1", description: "Characteristic melodic catchphrase of the raag", example: "s-g-m-p-D-p" },
  { name: "CATEGORY", section: "RAAG", type: "xs:string", cardinality: "1", description: "Raag group label inside raags.xml", example: "Bhairav" },

  // SHEET (COMPOSITION/SHEET) (6)
  { name: "TOTAL_LINES", section: "SHEET", type: "xs:positiveInteger", cardinality: "1", description: "Total number of LINE elements in the sheet", example: "7" },
  { name: "LINES", section: "SHEET", type: "xs:complexType", cardinality: "1", description: "Container element wrapping all LINE entries", example: "<LINES>...</LINES>" },
  { name: "LINE", section: "SHEET", type: "xs:complexType", cardinality: "1..*", description: "Single notation line indexed by @INDEX", example: '<LINE INDEX="0">' },
  { name: "ROW", section: "SHEET", type: "xs:complexType", cardinality: "1..*", description: "Row inside a line indexed by @INDEX", example: '<ROW INDEX="0">' },
  { name: "COL", section: "SHEET", type: "xs:complexType", cardinality: "1..*", description: "Vibhaag column cell inside a row indexed by @INDEX", example: '<COL INDEX="0">' },
  { name: "CONTENT", section: "SHEET", type: "xs:string", cardinality: "1..*", description: "Symbolic swarlipi notation inside a COL cell", example: "R g R g" },
].map((f, i) => ({ id: `${f.section}-${i}`, ...f }));

const COMPOSITION_TOP_LEVEL = new Set(["CATEGORY", "RAAG_REF", "TAAL_REF", "SOURCE_FILE"]);

const SECTION_META = {
  INFO: { label: "INFO", badgeClass: "df-badge-info", dotClass: "df-dot-info" },
  TAAL: { label: "TAAL", badgeClass: "df-badge-taal", dotClass: "df-dot-taal" },
  RAAG: { label: "RAAG", badgeClass: "df-badge-raag", dotClass: "df-dot-raag" },
  SHEET: { label: "SHEET", badgeClass: "df-badge-sheet", dotClass: "df-dot-sheet" },
};

const PAGE_SIZE = 15;

function buildXPath(field) {
  if (field.section === "INFO") {
    return COMPOSITION_TOP_LEVEL.has(field.name)
      ? `/COMPOSITION/${field.name}`
      : `/COMPOSITION/INFO/${field.name}`;
  }
  if (field.section === "RAAG") {
    return `/RAAGS/RAAG/${field.name}`;
  }
  if (field.section === "TAAL") {
    return `/TAALS/TAAL/${field.name}`;
  }
  if (field.section === "SHEET") {
    if (field.name === "TOTAL_LINES" || field.name === "LINES") {
      return `/COMPOSITION/SHEET/${field.name}`;
    }
    if (field.name === "LINE") return "/COMPOSITION/SHEET/LINES/LINE";
    if (field.name === "ROW") return "/COMPOSITION/SHEET/LINES/LINE/ROW";
    if (field.name === "COL") return "/COMPOSITION/SHEET/LINES/LINE/ROW/COL";
    return "/COMPOSITION/SHEET/LINES/LINE/ROW/COL/CONTENT";
  }
  return `/${field.name}`;
}

function buildValidation(field) {
  if (field.type === "xs:positiveInteger") return "Must be a positive integer";
  if (field.type === "xs:gYear") return "Must be a valid 4-digit year (e.g. 1923)";
  if (field.type === "xs:anyURI") return "Must be a valid URI";
  if (field.type === "xs:complexType") return "Container XML element";
  if (field.cardinality.includes("*")) return "Must contain at least one element";
  return "Must be a non-empty string";
}

function buildAppliesTo(field) {
  if (field.section === "RAAG") return "raags.xml entries (R001–R003)";
  if (field.section === "TAAL") return "taals.xml entries (T001–T011)";
  if (field.section === "SHEET") return "All composition notation sheets";
  return "All 116 composition XML files";
}

function buildRelated(field) {
  const siblings = FIELDS.filter(
    (f) => f.section === field.section && f.name !== field.name
  );
  return siblings.slice(0, 4).map((f) => f.name);
}

function buildSnippet(field) {
  if (field.name === "RAAG_NAME") {
    return `<RAAG id="R001">
  <RAAG_NAME>Bhairav</RAAG_NAME>
  <THAAT>Bhairav</THAAT>
  <AROHANA>s-R-g-m-p-D-n-su</AROHANA>
  <AVAROHANA>su-n-D-p-m-g-R-s</AVAROHANA>
  <VADI>D</VADI>
  <SAMVADI>R</SAMVADI>
  <JAATI>Sampoorna-Sampoorna</JAATI>
  <PAKAD>s-g-m-p-D-p</PAKAD>
</RAAG>`;
  }

  if (field.section === "SHEET") {
    return `<SHEET>
  <TOTAL_LINES>7</TOTAL_LINES>
  <LINES>
    <LINE INDEX="0">
      <ROW INDEX="0">
        <COL INDEX="0">
          <CONTENT>R g R g</CONTENT>
        </COL>
      </ROW>
    </LINE>
  </LINES>
</SHEET>`;
  }

  const wrapper =
    field.section === "INFO" && COMPOSITION_TOP_LEVEL.has(field.name)
      ? "COMPOSITION"
      : field.section;

  const siblings = FIELDS.filter(
    (f) => f.section === field.section && f.name !== field.name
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
      appliesTo: "raags.xml entries (R001–R003)",
      xpath: "/RAAGS/RAAG/RAAG_NAME",
      validation: "Must match one of the raag entries in raags.xml",
      related: ["THAAT", "AROHANA", "AVAROHANA", "VADI", "SAMVADI"],
      about:
        "Identifies the Raag in raags.xml. Compositions reference this entry via COMPOSITION/RAAG_REF.",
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
    about: `This element belongs to the ${field.section} schema group (${buildAppliesTo(field)}).`,
    snippet: buildSnippet(field),
  };
}

export default function DataField() {
  const [searchText, setSearchText] = useState("");
  const [sectionFilter, setSectionFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState(
    () => FIELDS.find((f) => f.name === "RAAG_NAME")?.id || FIELDS[0].id
  );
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
      {/* Stat cards */}
      <div className="df-stats-grid">
        <div className="df-stat-card">
          <span className="df-stat-icon df-stat-icon-blue">
            <Database size={18} />
          </span>
          <div>
            <p className="df-stat-label">Total Fields</p>
            <p className="df-stat-value">{FIELDS.length}</p>
            <p className="df-stat-sub">Across all XML files</p>
          </div>
        </div>
        <div className="df-stat-card">
          <span className="df-stat-icon df-stat-icon-blue">
            <FileText size={18} />
          </span>
          <div>
            <p className="df-stat-label">INFO &amp; Refs</p>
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
            <p className="df-stat-value">6</p>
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
              Attributes (6)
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
            Note: Composition XMLs reference shared metadata in raags.xml (RAAG_REF) and taals.xml (TAAL_REF).
          </div>
        </div>
      </div>
    </div>
  );
}
