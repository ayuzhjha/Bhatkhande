import React, { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  Folder,
  FileText,
  Copy,
  Check,
  Info,
  Upload,
  Minus,
} from "lucide-react";

import "./Styles/Datastructure.css";

const ELEMENT_DETAILS = {
  TITLE: {
    path: "COMPOSITION / INFO / TITLE",
    name: "TITLE",
    description: "Title and volume reference of the composition from Kramik Pustak Malika",
    type: "xs:string",
    occurs: "1",
    example: "Composition 107 Volume 2 Kramik Pustak Malika",
    notes: "Identifies the composition index and book volume.",
    parents: ["COMPOSITION", "INFO", "TITLE"],
    related: ["INFO / COMPOSER", "INFO / YEAR", "COMPOSITION / SOURCE_FILE"],
  },
  COMPOSER: {
    path: "COMPOSITION / INFO / COMPOSER",
    name: "COMPOSER",
    description: "Author / compiler of the notation",
    type: "xs:string",
    occurs: "1",
    example: "Vishnu Narayan Bhatkhande",
    notes: "Standardized across all 116 compositions.",
    parents: ["COMPOSITION", "INFO", "COMPOSER"],
    related: ["INFO / TITLE", "INFO / NOTATION-SYSTEM", "INFO / YEAR"],
  },
  "NOTATION-SYSTEM": {
    path: "COMPOSITION / INFO / NOTATION-SYSTEM",
    name: "NOTATION-SYSTEM",
    description: "Notation system used in the transcription",
    type: "xs:string",
    occurs: "1",
    example: "Bhatkhande",
    notes: "All compositions in this dataset follow the Bhatkhande system.",
    parents: ["COMPOSITION", "INFO", "NOTATION-SYSTEM"],
    related: ["INFO / COMPOSER", "INFO / GENRE"],
  },
  YEAR: {
    path: "COMPOSITION / INFO / YEAR",
    name: "YEAR",
    description: "Year of source publication",
    type: "xs:gYear",
    occurs: "1",
    example: "1923",
    notes: "4-digit publication year.",
    parents: ["COMPOSITION", "INFO", "YEAR"],
    related: ["INFO / TITLE", "INFO / ADDITIONAL"],
  },
  GENRE: {
    path: "COMPOSITION / INFO / GENRE",
    name: "GENRE",
    description: "Musical genre of the composition",
    type: "xs:string",
    occurs: "1",
    example: "Hindusthani Sangeet",
    notes: "Recorded in INFO for every composition.",
    parents: ["COMPOSITION", "INFO", "GENRE"],
    related: ["COMPOSITION / CATEGORY", "INFO / NOTATION-SYSTEM"],
  },
  ADDITIONAL: {
    path: "COMPOSITION / INFO / ADDITIONAL",
    name: "ADDITIONAL",
    description: "Reference URL to the digitized source document (NDL)",
    type: "xs:anyURI",
    occurs: "1",
    example: "http://ndl.iitkgp.ac.in/document/...",
    notes: "Links to the corresponding National Digital Library of India record.",
    parents: ["COMPOSITION", "INFO", "ADDITIONAL"],
    related: ["INFO / TITLE", "COMPOSITION / SOURCE_FILE"],
  },
  CATEGORY: {
    path: "COMPOSITION / CATEGORY",
    name: "CATEGORY",
    description: "Primary Raag category of the composition",
    type: "xs:string",
    occurs: "1",
    example: "Bhairav",
    notes: "One of Bhairav (42), Poorvi (35), or Todi (39).",
    parents: ["COMPOSITION", "CATEGORY"],
    related: ["COMPOSITION / RAAG_REF", "RAAGS / RAAG / RAAG_NAME"],
  },
  RAAG_REF: {
    path: "COMPOSITION / RAAG_REF",
    name: "RAAG_REF",
    description: "Foreign-key ID referencing a RAAG entry in raags.xml",
    type: "xs:string",
    occurs: "1",
    example: "R001",
    notes: "Maps to @id in raags.xml (R001 = Bhairav, R002 = Poorvi, R003 = Todi).",
    parents: ["COMPOSITION", "RAAG_REF"],
    related: ["COMPOSITION / TAAL_REF", "COMPOSITION / CATEGORY", "RAAGS / RAAG"],
  },
  TAAL_REF: {
    path: "COMPOSITION / TAAL_REF",
    name: "TAAL_REF",
    description: "Foreign-key ID referencing a TAAL entry in taals.xml",
    type: "xs:string",
    occurs: "1",
    example: "T001",
    notes: "Maps to @id in taals.xml (T001 through T011).",
    parents: ["COMPOSITION", "TAAL_REF"],
    related: ["COMPOSITION / RAAG_REF", "TAALS / TAAL"],
  },
  TOTAL_LINES: {
    path: "COMPOSITION / SHEET / TOTAL_LINES",
    name: "TOTAL_LINES",
    description: "Total number of notation lines in the composition sheet",
    type: "xs:positiveInteger",
    occurs: "1",
    example: "7",
    notes: "Matches the count of LINE elements inside LINES.",
    parents: ["COMPOSITION", "SHEET", "TOTAL_LINES"],
    related: ["SHEET / LINES", "SHEET / LINES / LINE"],
  },
  CONTENT: {
    path: "COMPOSITION / SHEET / LINES / LINE / ROW / COL / CONTENT",
    name: "CONTENT",
    description: "Symbolic Bhatkhande swarlipi notation within a column cell",
    type: "xs:string",
    occurs: "1..*",
    example: "R g R g",
    notes: "Contains swaras, octave suffixes (l, u), sustains (-), and ornament tokens.",
    parents: ["COMPOSITION", "SHEET", "LINES", "LINE", "ROW", "COL", "CONTENT"],
    related: ["COL / @INDEX", "ROW / @INDEX", "LINE / @INDEX"],
  },
  SOURCE_FILE: {
    path: "COMPOSITION / SOURCE_FILE",
    name: "SOURCE_FILE",
    description: "Original unnormalized XML filename before dataset restructuring",
    type: "xs:string",
    occurs: "1",
    example: "Bhairav-1-168.xml",
    notes: "Preserves the original index and source page number.",
    parents: ["COMPOSITION", "SOURCE_FILE"],
    related: ["COMPOSITION / @id", "INFO / TITLE"],
  },
  RAAG_NAME: {
    path: "RAAGS / RAAG / RAAG_NAME",
    name: "RAAG_NAME",
    description: "Name of the Raag in raags.xml",
    type: "xs:string",
    occurs: "1",
    example: "Bhairav",
    notes: "Referenced via COMPOSITION/RAAG_REF.",
    parents: ["RAAGS", "RAAG", "RAAG_NAME"],
    related: ["RAAG / THAAT", "RAAG / VADI", "RAAG / PAKAD"],
  },
  AROHANA: {
    path: "RAAGS / RAAG / AROHANA",
    name: "AROHANA",
    description: "Ascending scale (Aroh) of the Raag",
    type: "xs:string",
    occurs: "1",
    example: "s-R-g-m-p-D-n-su",
    notes: "Swaras separated by '-'. Lowercase = Shuddha (s,g,m,p,n), Uppercase = Komal/Teevra (R,D,M), u = Taar Saptak.",
    parents: ["RAAGS", "RAAG", "AROHANA"],
    related: ["RAAG / AVAROHANA", "RAAG / VADI", "RAAG / SAMVADI", "RAAG / PAKAD"],
  },
  AVAROHANA: {
    path: "RAAGS / RAAG / AVAROHANA",
    name: "AVAROHANA",
    description: "Descending scale (Avroh) of the Raag",
    type: "xs:string",
    occurs: "1",
    example: "su-n-D-p-m-g-R-s",
    notes: "Swaras separated by '-' in Ome Bhatkhande encoding.",
    parents: ["RAAGS", "RAAG", "AVAROHANA"],
    related: ["RAAG / AROHANA", "RAAG / PAKAD"],
  },
  VADI: {
    path: "RAAGS / RAAG / VADI",
    name: "VADI",
    description: "Primary / most prominent note of the Raag",
    type: "xs:string",
    occurs: "1",
    example: "D",
    notes: "Bhairav = D, Poorvi = g, Todi = d.",
    parents: ["RAAGS", "RAAG", "VADI"],
    related: ["RAAG / SAMVADI", "RAAG / AROHANA"],
  },
  SAMVADI: {
    path: "RAAGS / RAAG / SAMVADI",
    name: "SAMVADI",
    description: "Secondary prominent note of the Raag",
    type: "xs:string",
    occurs: "1",
    example: "R",
    notes: "Bhairav = R, Poorvi = n, Todi = g.",
    parents: ["RAAGS", "RAAG", "SAMVADI"],
    related: ["RAAG / VADI", "RAAG / PAKAD"],
  },
  PAKAD: {
    path: "RAAGS / RAAG / PAKAD",
    name: "PAKAD",
    description: "Characteristic melodic catchphrase of the Raag",
    type: "xs:string",
    occurs: "0..1",
    example: "s-g-m-p-D-p",
    notes: "Notes separated by '-'. Used for melodic identification and filtering.",
    parents: ["RAAGS", "RAAG", "PAKAD"],
    related: ["RAAG / AROHANA", "RAAG / AVAROHANA", "RAAG / VADI"],
  },
  TAAL_NAME: {
    path: "TAALS / TAAL / TAAL_NAME",
    name: "TAAL_NAME",
    description: "Name of the rhythmic cycle (Taal) in taals.xml",
    type: "xs:string",
    occurs: "1",
    example: "Tritaal",
    notes: "10 distinct taals across 11 entries (T001–T011).",
    parents: ["TAALS", "TAAL", "TAAL_NAME"],
    related: ["TAAL / MAATRA", "TAAL / BEAT_PATTERN", "COMPOSITION / TAAL_REF"],
  },
};

export default function Datastructure() {
  const [selectedElement, setSelectedElement] = useState("AROHANA");
  const [copied, setCopied] = useState(false);
  const [treeKey, setTreeKey] = useState(0);
  const [defaultExpand, setDefaultExpand] = useState(true);

  const active = ELEMENT_DETAILS[selectedElement] || ELEMENT_DETAILS.AROHANA;

  const handleExpandAll = () => {
    setDefaultExpand(true);
    setTreeKey((k) => k + 1);
  };

  const handleCollapseAll = () => {
    setDefaultExpand(false);
    setTreeKey((k) => k + 1);
  };

  const copyXML = () => {
    const xml = `<COMPOSITION id="Bhairav-001">
  <INFO>
    <TITLE>Composition 107 Volume 2 Kramik Pustak Malika</TITLE>
    <COMPOSER>Vishnu Narayan Bhatkhande</COMPOSER>
    <NOTATION-SYSTEM>Bhatkhande</NOTATION-SYSTEM>
    <YEAR>1923</YEAR>
    <GENRE>Hindusthani Sangeet</GENRE>
  </INFO>
  <CATEGORY>Bhairav</CATEGORY>
  <RAAG_REF>R001</RAAG_REF>
  <TAAL_REF>T001</TAAL_REF>
  <SHEET>...</SHEET>
  <SOURCE_FILE>Bhairav-1-168.xml</SOURCE_FILE>
</COMPOSITION>`;

    navigator.clipboard.writeText(xml);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 1500);
  };

  return (
    <div className="data-structure-page">
      <div className="ds-content">
        {/* LEFT COLUMN */}
        <div className="ds-card tree-card">
          <div className="ds-card-header">
            <h2>XML Hierarchical Structure</h2>
            <p>Tree view of composition &amp; lookup XML files</p>
          </div>

          <div className="xml-tree" key={treeKey}>
            <TreeNode
              label="COMPOSITION (@id)"
              icon={<Folder size={15} />}
              defaultOpen={defaultExpand}
            >
              <TreeNode label="INFO" icon={<Folder size={15} />} defaultOpen={defaultExpand}>
                <SelectableLeaf label="TITLE" selected={selectedElement === "TITLE"} onClick={() => setSelectedElement("TITLE")} />
                <SelectableLeaf label="COMPOSER" selected={selectedElement === "COMPOSER"} onClick={() => setSelectedElement("COMPOSER")} />
                <SelectableLeaf label="NOTATION-SYSTEM" selected={selectedElement === "NOTATION-SYSTEM"} onClick={() => setSelectedElement("NOTATION-SYSTEM")} />
                <SelectableLeaf label="YEAR" selected={selectedElement === "YEAR"} onClick={() => setSelectedElement("YEAR")} />
                <SelectableLeaf label="GENRE" selected={selectedElement === "GENRE"} onClick={() => setSelectedElement("GENRE")} />
                <SelectableLeaf label="ADDITIONAL" selected={selectedElement === "ADDITIONAL"} onClick={() => setSelectedElement("ADDITIONAL")} />
              </TreeNode>

              <SelectableLeaf label="CATEGORY" selected={selectedElement === "CATEGORY"} onClick={() => setSelectedElement("CATEGORY")} />
              <SelectableLeaf label="RAAG_REF" selected={selectedElement === "RAAG_REF"} onClick={() => setSelectedElement("RAAG_REF")} />
              <SelectableLeaf label="TAAL_REF" selected={selectedElement === "TAAL_REF"} onClick={() => setSelectedElement("TAAL_REF")} />

              <TreeNode label="SHEET" icon={<Folder size={15} />} defaultOpen={defaultExpand}>
                <SelectableLeaf label="TOTAL_LINES" selected={selectedElement === "TOTAL_LINES"} onClick={() => setSelectedElement("TOTAL_LINES")} />
                <TreeNode label="LINES" defaultOpen={defaultExpand}>
                  <TreeNode label="LINE (@INDEX)" defaultOpen={defaultExpand}>
                    <TreeNode label="ROW (@INDEX)" defaultOpen={defaultExpand}>
                      <TreeNode label="COL (@INDEX)" defaultOpen={defaultExpand}>
                        <SelectableLeaf label="CONTENT" selected={selectedElement === "CONTENT"} onClick={() => setSelectedElement("CONTENT")} />
                      </TreeNode>
                    </TreeNode>
                  </TreeNode>
                </TreeNode>
              </TreeNode>

              <SelectableLeaf label="SOURCE_FILE" selected={selectedElement === "SOURCE_FILE"} onClick={() => setSelectedElement("SOURCE_FILE")} />
            </TreeNode>

            <TreeNode label="raags.xml (RAAGS / RAAG @id)" icon={<Folder size={15} />} defaultOpen={defaultExpand}>
              <SelectableLeaf label="RAAG_NAME" selected={selectedElement === "RAAG_NAME"} onClick={() => setSelectedElement("RAAG_NAME")} />
              <SelectableLeaf label="AROHANA" selected={selectedElement === "AROHANA"} onClick={() => setSelectedElement("AROHANA")} />
              <SelectableLeaf label="AVAROHANA" selected={selectedElement === "AVAROHANA"} onClick={() => setSelectedElement("AVAROHANA")} />
              <SelectableLeaf label="VADI" selected={selectedElement === "VADI"} onClick={() => setSelectedElement("VADI")} />
              <SelectableLeaf label="SAMVADI" selected={selectedElement === "SAMVADI"} onClick={() => setSelectedElement("SAMVADI")} />
              <SelectableLeaf label="PAKAD" selected={selectedElement === "PAKAD"} onClick={() => setSelectedElement("PAKAD")} />
            </TreeNode>

            <TreeNode label="taals.xml (TAALS / TAAL @id)" icon={<Folder size={15} />} defaultOpen={defaultExpand}>
              <SelectableLeaf label="TAAL_NAME" selected={selectedElement === "TAAL_NAME"} onClick={() => setSelectedElement("TAAL_NAME")} />
              <TreeLeaf label="BIBHAGA / MAATRA / AVARTANA" />
              <TreeLeaf label="BEAT_PATTERN" />
              <TreeLeaf label="TAALI_COUNT / KHALI_COUNT" />
              <TreeLeaf label="TAALI_INDEX / KHALI_INDEX" />
            </TreeNode>
          </div>

          <div className="tree-actions">
            <button onClick={handleExpandAll}>
              <Upload size={14} />
              Expand All
            </button>

            <button onClick={handleCollapseAll}>
              <Minus size={14} />
              Collapse All
            </button>
          </div>
        </div>

        {/* MIDDLE COLUMN */}
        <div className="ds-card details-card">
          <div className="ds-card-header">
            <h2>Element Details</h2>
            <p>Click any selectable element in the tree to inspect it</p>
          </div>

          <div className="element-details">
            <div className="element-name">{active.path}</div>

            <DetailRow label="Element Name" value={active.name} />
            <DetailRow label="Description" value={active.description} />
            <DetailRow label="Data Type" value={active.type} />
            <DetailRow label="Occurs" value={active.occurs} />
            <DetailRow
              label="Example Value"
              value={<span className="notation">{active.example}</span>}
            />
            <DetailRow label="Notes" value={active.notes} />

            <h3 className="sub-heading">Child Elements</h3>

            <div className="child-table">
              <div className="child-table-header">
                <span>Element</span>
                <span>Type</span>
                <span>Occurs</span>
                <span>Description</span>
              </div>

              <div className="child-table-empty">
                This element has no child elements
              </div>
            </div>

            <h3 className="sub-heading">Parent Hierarchy</h3>

            <div className="parent-hierarchy">
              {active.parents.map((p, idx) => (
                <React.Fragment key={p}>
                  {idx > 0 && <ChevronRight size={14} />}
                  <span>{p}</span>
                </React.Fragment>
              ))}
            </div>

            <h3 className="sub-heading">Related Elements</h3>

            <ul className="related-elements">
              {active.related.map((rel) => (
                <li key={rel}>{rel}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="ds-right-column">
          <div className="ds-card">
            <div className="ds-card-header">
              <h2>XML Example</h2>
              <p>Example snippet from Bhairav-001.xml</p>
            </div>

            <div className="xml-code">
              <button className="copy-xml" onClick={copyXML}>
                {copied ? <Check size={15} /> : <Copy size={15} />}
              </button>

              <pre>
                <code>
                  <XmlLine tag='<COMPOSITION id="Bhairav-001">' />
                  <XmlLine tag="  <INFO>" />
                  <XmlLine tag="    <TITLE>" value="Composition 107 Volume 2..." closing="</TITLE>" />
                  <XmlLine tag="    <COMPOSER>" value="Vishnu Narayan Bhatkhande" closing="</COMPOSER>" />
                  <XmlLine tag="    <NOTATION-SYSTEM>" value="Bhatkhande" closing="</NOTATION-SYSTEM>" />
                  <XmlLine tag="    <YEAR>" value="1923" closing="</YEAR>" />
                  <XmlLine tag="    <GENRE>" value="Hindusthani Sangeet" closing="</GENRE>" />
                  <XmlLine tag="  </INFO>" />
                  <XmlLine tag="  <CATEGORY>" value="Bhairav" closing="</CATEGORY>" />
                  <XmlLine tag="  <RAAG_REF>" value="R001" closing="</RAAG_REF>" />
                  <XmlLine tag="  <TAAL_REF>" value="T001" closing="</TAAL_REF>" />
                  <XmlLine tag="  <SHEET>" value="..." closing="</SHEET>" />
                  <XmlLine tag="  <SOURCE_FILE>" value="Bhairav-1-168.xml" closing="</SOURCE_FILE>" />
                  <XmlLine tag="</COMPOSITION>" />
                </code>
              </pre>
            </div>
          </div>

          <div className="ds-card schema-card">
            <div className="ds-card-header">
              <h2>Schema Information</h2>
            </div>

            <div className="schema-info">
              <SchemaRow label="Composition Root" value="COMPOSITION" />
              <SchemaRow label="Lookup Roots" value="RAAGS, TAALS" />
              <SchemaRow label="Total Elements" value="38" />
              <SchemaRow label="Total Attributes" value="6 (@id, @INDEX)" />
              <SchemaRow label="XML Namespace" value="(No namespace)" />
              <SchemaRow label="Version" value="1.0" />
            </div>
          </div>

          <div className="validation-box">
            <div className="validation-icon">
              <Info size={15} />
            </div>

            <p>
              Each composition references shared metadata in <code>raags.xml</code> (via <code>RAAG_REF</code>) and <code>taals.xml</code> (via <code>TAAL_REF</code>).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* TREE COMPONENTS */

function TreeNode({ label, icon, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="tree-node">
      <div className="tree-row" onClick={() => setOpen(!open)}>
        {children ? (
          open ? (
            <ChevronDown size={13} />
          ) : (
            <ChevronRight size={13} />
          )
        ) : (
          <span className="tree-space" />
        )}

        {icon || <FileText size={14} />}

        <span>{label}</span>
      </div>

      {children && open && <div className="tree-children">{children}</div>}
    </div>
  );
}

function TreeLeaf({ label, icon }) {
  return (
    <div className="tree-row tree-leaf">
      <span className="tree-space" />
      {icon || <FileText size={13} />}
      <span>{label}</span>
    </div>
  );
}

function SelectableLeaf({ label, selected, onClick }) {
  return (
    <div
      className={`tree-row tree-leaf selectable ${selected ? "selected" : ""}`}
      onClick={onClick}
    >
      <span className="tree-space" />
      <FileText size={13} />
      <span>{label}</span>
    </div>
  );
}

/* OTHER COMPONENTS */

function DetailRow({ label, value }) {
  return (
    <div className="detail-row">
      <div className="detail-label">{label}</div>
      <div className="detail-value">{value}</div>
    </div>
  );
}

function SchemaRow({ label, value }) {
  return (
    <div className="schema-row">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function XmlLine({ tag, value, closing }) {
  return (
    <div className="xml-line">
      <span className="xml-tag">{tag}</span>
      {value && <span className="xml-value">{value}</span>}
      {closing && <span className="xml-tag">{closing}</span>}
    </div>
  );
}
