import React, { useState } from "react";
import {
  Download,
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

export default function Datastructure() {
  const [selectedElement, setSelectedElement] = useState("AROHANA");
  const [copied, setCopied] = useState(false);

  const copyXML = () => {
    const xml = `<swaralipi>
  <INFO>...</INFO>
  <TAAL>...</TAAL>
  <RAAG>
    <RAAG_NAME>Bhairav</RAAG_NAME>
    <THAAT>Bhairav</THAAT>
    <AROHANA>S r G m P d N S'</AROHANA>
    <AVAROHANA>S' N d P m G r S</AVAROHANA>
    <VADI>D</VADI>
    <SAMVADI>r</SAMVADI>
    <JAATI>Sampurna - Sampurna</JAATI>
    <PAKAD>r G m, P d N d P, m G r S</PAKAD>
  </RAAG>
  <SHEET>...</SHEET>
</swaralipi>`;

    navigator.clipboard.writeText(xml);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 1500);
  };

  return (
    <div className="data-structure-page">
      {/* ================= PAGE HEADER ================= */}

      {/* ================= MAIN 3 COLUMNS ================= */}

      <div className="ds-content">
        {/* =====================================================
            LEFT COLUMN
        ====================================================== */}

        <div className="ds-card tree-card">
          <div className="ds-card-header">
            <h2>XML Hierarchical Structure</h2>

            <p>Tree view of the XML elements</p>
          </div>

          <div className="xml-tree">
            <TreeNode
              label="swaralipi (Root)"
              icon={<Folder size={15} />}
              defaultOpen
            >
              <TreeLeaf label="INFO" icon={<FileText size={15} />} />

              <TreeNode label="TAAL" icon={<Folder size={15} />} defaultOpen>
                <TreeLeaf label="TAAL_NAME" />
                <TreeLeaf label="MAATRA" />
                <TreeLeaf label="TAALI" />
                <TreeLeaf label="KHALI" />
                <TreeLeaf label="VIBHAAG" />
                <TreeLeaf label="LAY" />
              </TreeNode>

              <TreeNode label="RAAG" icon={<Folder size={15} />} defaultOpen>
                <SelectableLeaf
                  label="RAAG_NAME"
                  selected={selectedElement === "RAAG_NAME"}
                  onClick={() => setSelectedElement("RAAG_NAME")}
                />

                <SelectableLeaf
                  label="THAAT"
                  selected={selectedElement === "THAAT"}
                  onClick={() => setSelectedElement("THAAT")}
                />

                <SelectableLeaf
                  label="AROHANA"
                  selected={selectedElement === "AROHANA"}
                  onClick={() => setSelectedElement("AROHANA")}
                />

                <SelectableLeaf
                  label="AVAROHANA"
                  selected={selectedElement === "AVAROHANA"}
                  onClick={() => setSelectedElement("AVAROHANA")}
                />

                <SelectableLeaf
                  label="VADI"
                  selected={selectedElement === "VADI"}
                  onClick={() => setSelectedElement("VADI")}
                />

                <SelectableLeaf
                  label="SAMVADI"
                  selected={selectedElement === "SAMVADI"}
                  onClick={() => setSelectedElement("SAMVADI")}
                />

                <SelectableLeaf
                  label="JAATI"
                  selected={selectedElement === "JAATI"}
                  onClick={() => setSelectedElement("JAATI")}
                />

                <SelectableLeaf
                  label="PAKAD"
                  selected={selectedElement === "PAKAD"}
                  onClick={() => setSelectedElement("PAKAD")}
                />

                <SelectableLeaf
                  label="DESCRIPTION (optional)"
                  selected={selectedElement === "DESCRIPTION"}
                  onClick={() => setSelectedElement("DESCRIPTION")}
                />
              </TreeNode>

              <TreeNode label="SHEET" icon={<Folder size={15} />} defaultOpen>
                <TreeLeaf label="TOTAL_LINES" />

                <TreeNode label="LINE" defaultOpen>
                  <TreeLeaf label="@index (line number)" />

                  <TreeNode label="ROW" defaultOpen>
                    <TreeLeaf label="@index (row number)" />

                    <TreeNode label="COLUMN" defaultOpen>
                      <TreeLeaf label="@index (column number)" />

                      <TreeLeaf label="CONTENT (notation symbols)" />
                    </TreeNode>
                  </TreeNode>
                </TreeNode>
              </TreeNode>
            </TreeNode>
          </div>

          <div className="tree-actions">
            <button>
              <Upload size={14} />
              Expand All
            </button>

            <button>
              <Minus size={14} />
              Collapse All
            </button>
          </div>
        </div>

        {/* =====================================================
            MIDDLE COLUMN
        ====================================================== */}

        <div className="ds-card details-card">
          <div className="ds-card-header">
            <h2>Element Details</h2>

            <p>Details of the selected XML element</p>
          </div>

          <div className="element-details">
            <div className="element-name">RAAG / AROHANA</div>

            <DetailRow label="Element Name" value="AROHANA" />

            <DetailRow
              label="Description"
              value="Ascending scale (Aroh) of the Raag"
            />

            <DetailRow label="Data Type" value="xs:string" />

            <DetailRow label="Occurs" value="1" />

            <DetailRow
              label="Example Value"
              value={<span className="notation">S r G m P d N S'</span>}
            />

            <DetailRow
              label="Notes"
              value={
                <>
                  Notes separated by space. Upper-case = Shuddh, Lower-case =
                  Komal, ' = Taar Saptak
                </>
              }
            />

            {/* CHILD ELEMENTS */}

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

            {/* PARENT HIERARCHY */}

            <h3 className="sub-heading">Parent Hierarchy</h3>

            <div className="parent-hierarchy">
              <span>swaralipi</span>

              <ChevronRight size={14} />

              <span>RAAG</span>

              <ChevronRight size={14} />

              <span>AROHANA</span>
            </div>

            {/* RELATED */}

            <h3 className="sub-heading">Related Elements</h3>

            <ul className="related-elements">
              <li>RAAG / AVAROHANA</li>
              <li>RAAG / VADI</li>
              <li>RAAG / SAMVADI</li>
              <li>RAAG / PAKAD</li>
            </ul>
          </div>
        </div>

        {/* =====================================================
            RIGHT COLUMN
        ====================================================== */}

        <div className="ds-right-column">
          {/* XML EXAMPLE */}

          <div className="ds-card">
            <div className="ds-card-header">
              <h2>XML Example</h2>

              <p>Example snippet from Bhairav-1-168.xml</p>
            </div>

            <div className="xml-code">
              <button className="copy-xml" onClick={copyXML}>
                {copied ? <Check size={15} /> : <Copy size={15} />}
              </button>

              <pre>
                <code>
                  <XmlLine tag="<swaralipi>" />

                  <XmlLine tag="  <INFO>" value="..." closing="</INFO>" />

                  <XmlLine tag="  <TAAL>" value="..." closing="</TAAL>" />

                  <XmlLine tag="  <RAAG>" />

                  <XmlLine
                    tag="    <RAAG_NAME>"
                    value="Bhairav"
                    closing="</RAAG_NAME>"
                  />

                  <XmlLine
                    tag="    <THAAT>"
                    value="Bhairav"
                    closing="</THAAT>"
                  />

                  <XmlLine
                    tag="    <AROHANA>"
                    value="S r G m P d N S'"
                    closing="</AROHANA>"
                  />

                  <XmlLine
                    tag="    <AVAROHANA>"
                    value="S' N d P m G r S"
                    closing="</AVAROHANA>"
                  />

                  <XmlLine tag="    <VADI>" value="D" closing="</VADI>" />

                  <XmlLine tag="    <SAMVADI>" value="r" closing="</SAMVADI>" />

                  <XmlLine
                    tag="    <JAATI>"
                    value="Sampurna - Sampurna"
                    closing="</JAATI>"
                  />

                  <XmlLine
                    tag="    <PAKAD>"
                    value="r G m, P d N d P, m G r S"
                    closing="</PAKAD>"
                  />

                  <XmlLine tag="  </RAAG>" />

                  <XmlLine tag="  <SHEET>" value="..." closing="</SHEET>" />

                  <XmlLine tag="</swaralipi>" />
                </code>
              </pre>
            </div>
          </div>

          {/* SCHEMA INFORMATION */}

          <div className="ds-card schema-card">
            <div className="ds-card-header">
              <h2>Schema Information</h2>
            </div>

            <div className="schema-info">
              <SchemaRow
                label="Schema File"
                value="Bhatkhande_Music_Dataset.xsd"
              />

              <SchemaRow label="Total Elements" value="28" />

              <SchemaRow label="Total Complex Types" value="7" />

              <SchemaRow label="Total Simple Types" value="3" />

              <SchemaRow label="XML Namespace" value="(No namespace)" />

              <SchemaRow label="Version" value="1.0" />
            </div>
          </div>

          {/* INFO */}

          <div className="validation-box">
            <div className="validation-icon">
              <Info size={15} />
            </div>

            <p>
              The XML files in this dataset are well-structured and validated
              against the provided XSD schema.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   TREE COMPONENTS
========================================================= */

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

/* =========================================================
   OTHER COMPONENTS
========================================================= */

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

/* Simple layers icon without adding another dependency */
function LayersIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m12 2 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5" />
      <path d="m3 17 9 5 9-5" />
    </svg>
  );
}
