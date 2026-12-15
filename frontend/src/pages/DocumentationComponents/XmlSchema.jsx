import React, { useState } from 'react';
import './Styles/XmlSchema.css';

export default function XmlSchema() {
  const [expandedNodes, setExpandedNodes] = useState({
    root: true,
    info: true,
    sheet: true,
    lines: true,
    line: true,
    row: true,
    col: true,
    raags: false,
    taals: false,
  });

  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedImport, setCopiedImport] = useState(false);

  const [selectedFile, setSelectedFile] = useState(null);
  const [validationResult, setValidationResult] = useState(null);
  const [validationOk, setValidationOk] = useState(false);

  const toggleNode = (node) => {
    setExpandedNodes((prev) => ({ ...prev, [node]: !prev[node] }));
  };

  const expandAll = () => {
    setExpandedNodes({
      root: true,
      info: true,
      sheet: true,
      lines: true,
      line: true,
      row: true,
      col: true,
      raags: true,
      taals: true,
    });
  };

  const collapseAll = () => {
    setExpandedNodes({
      root: false,
      info: false,
      sheet: false,
      lines: false,
      line: false,
      row: false,
      col: false,
      raags: false,
      taals: false,
    });
  };

  const handleCopyCode = (text, type) => {
    navigator.clipboard.writeText(text);
    if (type === 'code') {
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } else {
      setCopiedImport(true);
      setTimeout(() => setCopiedImport(false), 2000);
    }
  };

  const handleValidate = async () => {
    if (!selectedFile) {
      setValidationOk(false);
      setValidationResult('Please select an XML file first');
      return;
    }

    try {
      const text = await selectedFile.text();
      const doc = new DOMParser().parseFromString(text, 'application/xml');
      const parseErr = doc.querySelector('parsererror');
      if (parseErr) {
        setValidationOk(false);
        setValidationResult('Invalid XML syntax');
        return;
      }

      const root = doc.documentElement.tagName;
      if (root === 'COMPOSITION') {
        const required = ['INFO', 'CATEGORY', 'RAAG_REF', 'TAAL_REF', 'SHEET', 'SOURCE_FILE'];
        const missing = required.filter((tag) => !doc.querySelector(`COMPOSITION > ${tag}`));
        if (missing.length > 0) {
          setValidationOk(false);
          setValidationResult(`Missing required element(s): ${missing.join(', ')}`);
          return;
        }
        setValidationOk(true);
        setValidationResult('Valid COMPOSITION XML file');
      } else if (root === 'RAAGS' || root === 'TAALS') {
        setValidationOk(true);
        setValidationResult(`Valid ${root} lookup XML file`);
      } else {
        setValidationOk(false);
        setValidationResult(`Unexpected root <${root}>; expected COMPOSITION, RAAGS, or TAALS`);
      }
    } catch {
      setValidationOk(false);
      setValidationResult('Could not read the selected file');
    }
  };

  const xsdCode = `<?xml version="1.0" encoding="UTF-8"?>
<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema"
           elementFormDefault="qualified">

  <xs:element name="COMPOSITION">
    <xs:complexType>
      <xs:sequence>
        <xs:element name="INFO" type="InfoType"/>
        <xs:element name="CATEGORY" type="xs:string"/>
        <xs:element name="RAAG_REF" type="xs:string"/>
        <xs:element name="TAAL_REF" type="xs:string"/>
        <xs:element name="SHEET" type="SheetType"/>
        <xs:element name="SOURCE_FILE" type="xs:string"/>
      </xs:sequence>
      <xs:attribute name="id" type="xs:string" use="required"/>
    </xs:complexType>
  </xs:element>

  <xs:complexType name="InfoType">
    <xs:sequence>
      <xs:element name="TITLE" type="xs:string"/>
      <xs:element name="COMPOSER" type="xs:string"/>
      <xs:element name="NOTATION-SYSTEM" type="xs:string"/>
      <xs:element name="YEAR" type="xs:gYear"/>
      <xs:element name="GENRE" type="xs:string"/>
      <xs:element name="ADDITIONAL" type="xs:anyURI"/>
    </xs:sequence>
  </xs:complexType>
</xs:schema>`;

  return (
    <div className="xml-schema-content-wrapper">
      {/* 1. KEY METRICS CARDS ROW */}
      <div className="metrics-grid">
        <MetricCard
          icon={<CodeTagIcon />}
          iconBg="bg-blue"
          title="Root Element"
          value={<span className="code-badge">COMPOSITION</span>}
        />
        <MetricCard
          icon={<GlobeIcon />}
          iconBg="bg-emerald"
          title="Target Namespace"
          value="(No Namespace)"
        />
        <MetricCard
          icon={<StackIcon />}
          iconBg="bg-purple"
          title="Total Elements"
          value="38"
        />
        <MetricCard
          icon={<NodesIcon />}
          iconBg="bg-amber"
          title="Complex Types"
          value="9"
        />
        <MetricCard
          icon={<CircleTIcon />}
          iconBg="bg-cyan"
          title="Attributes"
          value="6"
        />
        <MetricCard
          icon={<TagIcon />}
          iconBg="bg-rose"
          title="Schema Version"
          value="1.0"
        />
      </div>

      {/* 2. THREE-COLUMN SECTION */}
      <div className="three-column-grid">
        {/* COL 1: SCHEMA EXPLORER */}
        <div className="card-box explorer-card">
          <div>
            <h3 className="card-title">SCHEMA EXPLORER</h3>
            <p className="card-subtitle">Explore elements and attributes</p>

            <div className="tree-container">
              <TreeNode label="COMPOSITION" isFolder expanded={expandedNodes.root} onToggle={() => toggleNode('root')}>
                <TreeAttribute label="@id (composition ID)" />
                <TreeNode label="INFO" isFolder expanded={expandedNodes.info} onToggle={() => toggleNode('info')}>
                  <TreeLeaf label="TITLE" />
                  <TreeLeaf label="COMPOSER" />
                  <TreeLeaf label="NOTATION-SYSTEM" />
                  <TreeLeaf label="YEAR" />
                  <TreeLeaf label="GENRE" />
                  <TreeLeaf label="ADDITIONAL" />
                </TreeNode>

                <TreeLeaf label="CATEGORY" />
                <TreeLeaf label="RAAG_REF" />
                <TreeLeaf label="TAAL_REF" />

                <TreeNode label="SHEET" isFolder expanded={expandedNodes.sheet} onToggle={() => toggleNode('sheet')}>
                  <TreeLeaf label="TOTAL_LINES" />
                  <TreeNode label="LINES" isFolder expanded={expandedNodes.lines} onToggle={() => toggleNode('lines')}>
                    <TreeNode label="LINE" isFolder expanded={expandedNodes.line} onToggle={() => toggleNode('line')}>
                      <TreeAttribute label="@INDEX (line index)" />
                      <TreeNode label="ROW" isFolder expanded={expandedNodes.row} onToggle={() => toggleNode('row')}>
                        <TreeAttribute label="@INDEX (row index)" />
                        <TreeNode label="COL" isFolder expanded={expandedNodes.col} onToggle={() => toggleNode('col')}>
                          <TreeAttribute label="@INDEX (column index)" />
                          <TreeContent label="CONTENT (notation symbols)" />
                        </TreeNode>
                      </TreeNode>
                    </TreeNode>
                  </TreeNode>
                </TreeNode>

                <TreeLeaf label="SOURCE_FILE" />
              </TreeNode>

              <TreeNode label="RAAGS (raags.xml)" isFolder expanded={expandedNodes.raags} onToggle={() => toggleNode('raags')}>
                <TreeAttribute label="RAAG/@id (R001–R003)" />
                <TreeLeaf label="RAAG_NAME" />
                <TreeLeaf label="THAAT" />
                <TreeLeaf label="AROHANA" />
                <TreeLeaf label="AVAROHANA" />
                <TreeLeaf label="VADI" />
                <TreeLeaf label="SAMVADI" />
                <TreeLeaf label="JAATI" />
                <TreeLeaf label="PAKAD" />
                <TreeLeaf label="CATEGORY" />
              </TreeNode>

              <TreeNode label="TAALS (taals.xml)" isFolder expanded={expandedNodes.taals} onToggle={() => toggleNode('taals')}>
                <TreeAttribute label="TAAL/@id (T001–T011)" />
                <TreeLeaf label="TAAL_NAME" />
                <TreeLeaf label="BIBHAGA" />
                <TreeLeaf label="MAATRA" />
                <TreeLeaf label="AVARTANA" />
                <TreeLeaf label="BEAT_PATTERN" />
                <TreeLeaf label="ALTERNATE_BEAT_PATTERN" />
                <TreeLeaf label="TAALI_COUNT / KHALI_COUNT" />
                <TreeLeaf label="TAALI_INDEX / KHALI_INDEX" />
              </TreeNode>
            </div>
          </div>

          <div className="tree-actions">
            <button onClick={expandAll}>↑ Expand All</button>
            <button onClick={collapseAll}>Collapse All</button>
          </div>
        </div>

        {/* COL 2: SCHEMA DIAGRAM */}
        <div className="card-box diagram-card">
          <div>
            <h3 className="card-title">SCHEMA DIAGRAM</h3>
            <p className="card-subtitle">Visual representation of the XML structure</p>

            <div className="diagram-wrapper">
              <div className="diagram-root">COMPOSITION (@id)</div>
              <div className="diagram-branches">
                <DiagramBox title="INFO" sub="Metadata & URL" />
                <DiagramBox title="RAAG_REF / TAAL_REF" sub="Foreign Keys" />
                <DiagramBox title="CATEGORY / SOURCE" sub="Class & File" />
                <DiagramBox title="SHEET" sub="Notation Grid" active />
              </div>

              <div className="diagram-vertical-flow">
                <div className="flow-box line-box">LINES → LINE (@INDEX)</div>
                <span className="arrow">↓</span>
                <div className="flow-box row-box">ROW (@INDEX)</div>
                <span className="arrow">↓</span>
                <div className="flow-box col-box">COL (@INDEX)</div>
                <span className="arrow">↓</span>
                <div className="flow-box content-box">CONTENT (Symbols)</div>
              </div>
            </div>
          </div>

          <div className="element-groups-section">
            <h4 className="groups-title">Element Groups</h4>
            <div className="table-responsive">
              <table className="groups-table">
                <thead>
                  <tr>
                    <th>Group</th>
                    <th>Elements</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="font-medium">Composition Info</td>
                    <td className="font-mono blue">TITLE, COMPOSER, NOTATION-SYSTEM, YEAR, GENRE, ADDITIONAL</td>
                    <td className="text-muted">Bibliographic metadata and NDL link</td>
                  </tr>
                  <tr>
                    <td className="font-medium">References</td>
                    <td className="font-mono blue">CATEGORY, RAAG_REF, TAAL_REF, SOURCE_FILE</td>
                    <td className="text-muted">Links to raags.xml, taals.xml, and original file</td>
                  </tr>
                  <tr>
                    <td className="font-medium">Raag Lookup (raags.xml)</td>
                    <td className="font-mono blue">RAAG_NAME, THAAT, AROHANA, AVAROHANA, VADI, SAMVADI, JAATI, PAKAD, CATEGORY</td>
                    <td className="text-muted">Shared raag definitions (R001–R003)</td>
                  </tr>
                  <tr>
                    <td className="font-medium">Taal Lookup (taals.xml)</td>
                    <td className="font-mono blue">TAAL_NAME, BIBHAGA, MAATRA, AVARTANA, BEAT_PATTERN, ALTERNATE_BEAT_PATTERN, TAALI_COUNT, KHALI_COUNT, TAALI_INDEX, KHALI_INDEX</td>
                    <td className="text-muted">Shared taal definitions (T001–T011)</td>
                  </tr>
                  <tr>
                    <td className="font-medium">Notation Content</td>
                    <td className="font-mono blue">SHEET (TOTAL_LINES, LINES, LINE, ROW, COL, CONTENT)</td>
                    <td className="text-muted">Swarlipi notation organized in a grid</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* COL 3: SCHEMA SOURCE XSD & VALIDATION */}
        <div className="column-stack">
          <div className="card-box code-card">
            <div className="card-header-flex">
              <div>
                <h3 className="card-title">SCHEMA SOURCE (XSD)</h3>
                <p className="card-subtitle">Composition XML Schema Definition</p>
              </div>
              <button className="icon-copy-btn" onClick={() => handleCopyCode(xsdCode, 'code')}>
                {copiedCode ? <span className="copied-text">Copied!</span> : <CopyIcon />}
              </button>
            </div>

            <div className="code-editor-preview">
              <pre>
                <code>
                  <span className="line-num">1  </span><span className="tag">&lt;?xml</span> <span className="attr">version</span>=<span className="val">&quot;1.0&quot;</span> <span className="attr">encoding</span>=<span className="val">&quot;UTF-8&quot;</span><span className="tag">?&gt;</span>{'\n'}
                  <span className="line-num">2  </span><span className="tag">&lt;xs:schema</span> <span className="attr">xmlns:xs</span>=<span className="val">&quot;http://www.w3.org/2001/XMLSchema&quot;</span>{'\n'}
                  <span className="line-num">3  </span>            <span className="attr">elementFormDefault</span>=<span className="val">&quot;qualified&quot;</span><span className="tag">&gt;</span>{'\n'}
                  <span className="line-num">4  </span>{'\n'}
                  <span className="line-num">5  </span><span className="tag">&lt;xs:element</span> <span className="attr">name</span>=<span className="val">&quot;COMPOSITION&quot;</span><span className="tag">&gt;</span>{'\n'}
                  <span className="line-num">6  </span>  <span className="tag">&lt;xs:complexType&gt;</span>{'\n'}
                  <span className="line-num">7  </span>    <span className="tag">&lt;xs:sequence&gt;</span>{'\n'}
                  <span className="line-num">8  </span>      <span className="tag">&lt;xs:element</span> <span className="attr">name</span>=<span className="val">&quot;INFO&quot;</span> <span className="attr">type</span>=<span className="val">&quot;InfoType&quot;</span><span className="tag">/&gt;</span>{'\n'}
                  <span className="line-num">9  </span>      <span className="tag">&lt;xs:element</span> <span className="attr">name</span>=<span className="val">&quot;CATEGORY&quot;</span> <span className="attr">type</span>=<span className="val">&quot;xs:string&quot;</span><span className="tag">/&gt;</span>{'\n'}
                  <span className="line-num">10 </span>      <span className="tag">&lt;xs:element</span> <span className="attr">name</span>=<span className="val">&quot;RAAG_REF&quot;</span> <span className="attr">type</span>=<span className="val">&quot;xs:string&quot;</span><span className="tag">/&gt;</span>{'\n'}
                  <span className="line-num">11 </span>      <span className="tag">&lt;xs:element</span> <span className="attr">name</span>=<span className="val">&quot;TAAL_REF&quot;</span> <span className="attr">type</span>=<span className="val">&quot;xs:string&quot;</span><span className="tag">/&gt;</span>{'\n'}
                  <span className="line-num">12 </span>      <span className="tag">&lt;xs:element</span> <span className="attr">name</span>=<span className="val">&quot;SHEET&quot;</span> <span className="attr">type</span>=<span className="val">&quot;SheetType&quot;</span><span className="tag">/&gt;</span>{'\n'}
                  <span className="line-num">13 </span>      <span className="tag">&lt;xs:element</span> <span className="attr">name</span>=<span className="val">&quot;SOURCE_FILE&quot;</span> <span className="attr">type</span>=<span className="val">&quot;xs:string&quot;</span><span className="tag">/&gt;</span>{'\n'}
                  <span className="line-num">14 </span>    <span className="tag">&lt;/xs:sequence&gt;</span>{'\n'}
                  <span className="line-num">15 </span>    <span className="tag">&lt;xs:attribute</span> <span className="attr">name</span>=<span className="val">&quot;id&quot;</span> <span className="attr">type</span>=<span className="val">&quot;xs:string&quot;</span> <span className="attr">use</span>=<span className="val">&quot;required&quot;</span><span className="tag">/&gt;</span>{'\n'}
                  <span className="line-num">16 </span>  <span className="tag">&lt;/xs:complexType&gt;</span>{'\n'}
                  <span className="line-num">17 </span><span className="tag">&lt;/xs:element&gt;</span>{'\n'}
                  <span className="line-num">18 </span>{'\n'}
                  <span className="line-num">19 </span><span className="tag">&lt;xs:complexType</span> <span className="attr">name</span>=<span className="val">&quot;InfoType&quot;</span><span className="tag">&gt;</span>{'\n'}
                  <span className="line-num">20 </span>  <span className="tag">&lt;xs:sequence&gt;</span>{'\n'}
                  <span className="line-num">21 </span>    <span className="tag">&lt;xs:element</span> <span className="attr">name</span>=<span className="val">&quot;TITLE&quot;</span> <span className="attr">type</span>=<span className="val">&quot;xs:string&quot;</span><span className="tag">/&gt;</span>{'\n'}
                  <span className="line-num">22 </span>    <span className="tag">&lt;xs:element</span> <span className="attr">name</span>=<span className="val">&quot;COMPOSER&quot;</span> <span className="attr">type</span>=<span className="val">&quot;xs:string&quot;</span><span className="tag">/&gt;</span>{'\n'}
                  <span className="line-num">23 </span>    <span className="tag">&lt;xs:element</span> <span className="attr">name</span>=<span className="val">&quot;NOTATION-SYSTEM&quot;</span> <span className="attr">type</span>=<span className="val">&quot;xs:string&quot;</span><span className="tag">/&gt;</span>{'\n'}
                  <span className="line-num">24 </span>    <span className="tag">&lt;xs:element</span> <span className="attr">name</span>=<span className="val">&quot;YEAR&quot;</span> <span className="attr">type</span>=<span className="val">&quot;xs:gYear&quot;</span><span className="tag">/&gt;</span>{'\n'}
                  <span className="line-num">25 </span>    <span className="tag">&lt;xs:element</span> <span className="attr">name</span>=<span className="val">&quot;GENRE&quot;</span> <span className="attr">type</span>=<span className="val">&quot;xs:string&quot;</span><span className="tag">/&gt;</span>{'\n'}
                  <span className="line-num">26 </span>    <span className="tag">&lt;xs:element</span> <span className="attr">name</span>=<span className="val">&quot;ADDITIONAL&quot;</span> <span className="attr">type</span>=<span className="val">&quot;xs:anyURI&quot;</span><span className="tag">/&gt;</span>{'\n'}
                  <span className="line-num">27 </span>  <span className="tag">&lt;/xs:sequence&gt;</span>{'\n'}
                  <span className="line-num">28 </span><span className="tag">&lt;/xs:complexType&gt;</span>{'\n'}
                  <span className="line-num">29 </span><span className="tag">&lt;/xs:schema&gt;</span>
                </code>
              </pre>
            </div>
          </div>

          {/* Validation Card */}
          <div className="card-box validation-card">
            <h3 className="card-title">Schema Validation</h3>
            <p className="card-subtitle">Check an XML file against the dataset structure</p>

            <div className="validation-controls">
              <label className="choose-file-btn">
                <FileIcon />
                Choose XML File
                <input
                  type="file"
                  accept=".xml"
                  onChange={(e) => {
                    setSelectedFile(e.target.files[0]);
                    setValidationResult(null);
                  }}
                />
              </label>

              <span className="file-status-text">
                {selectedFile ? selectedFile.name : 'No file chosen'}
              </span>

              <button
                className="validate-submit-btn"
                onClick={handleValidate}
              >
                <CheckIcon />
                Validate
              </button>
            </div>

            {validationResult && (
              <p className={`validation-message ${validationOk ? 'success' : 'error'}`}>
                {validationResult}
              </p>
            )}

            <p className="validation-footer-note">
              Upload a composition, raags.xml, or taals.xml file to check its structure.
            </p>
          </div>
        </div>
      </div>

      {/* 3. NAMESPACE & LOCATION FOOTER */}
      <div className="card-box namespace-card">
        <h3 className="card-title">Namespace & Location</h3>

        <div className="namespace-grid">
          <div>
            <label>Target Namespace</label>
            <div className="input-like-box">(No Namespace)</div>
          </div>

          <div>
            <label>Schema Location (Suggested)</label>
            <div className="input-like-box highlight">Bhatkhande_Music_Dataset.xsd</div>
          </div>

          <div>
            <label>Import this schema using:</label>
            <div className="copy-input-container">
              <input
                readOnly
                value='<xs:import schemaLocation="Bhatkhande_Music_Dataset.xsd"/>'
              />
              <button onClick={() => handleCopyCode('<xs:import schemaLocation="Bhatkhande_Music_Dataset.xsd"/>', 'import')}>
                {copiedImport ? <span className="copied-sm">Copied</span> : <CopyIcon />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================= HELPER COMPONENTS ================= */

function MetricCard({ icon, iconBg, title, value }) {
  return (
    <div className="metric-card">
      <div className={`metric-icon-box ${iconBg}`}>{icon}</div>
      <div>
        <p className="metric-title">{title}</p>
        <div className="metric-value">{value}</div>
      </div>
    </div>
  );
}

function TreeNode({ label, isFolder, expanded, onToggle, children }) {
  return (
    <div className="tree-node">
      <div className="tree-node-header" onClick={onToggle}>
        <span className="arrow-toggle">{expanded ? '▼' : '▶'}</span>
        <span>{isFolder ? '📁' : '📄'}</span>
        <span className="node-title">{label}</span>
      </div>
      {expanded && <div className="tree-children">{children}</div>}
    </div>
  );
}

function TreeLeaf({ label }) {
  return (
    <div className="tree-leaf">
      <span>📄</span>
      <span>{label}</span>
    </div>
  );
}

function TreeAttribute({ label }) {
  return (
    <div className="tree-attribute">
      <span>🏷</span>
      <span>{label}</span>
    </div>
  );
}

function TreeContent({ label }) {
  return (
    <div className="tree-content">
      <span>💬</span>
      <span>{label}</span>
    </div>
  );
}

function DiagramBox({ title, sub, active }) {
  return (
    <div className={`diagram-box ${active ? 'active' : ''}`}>
      <div className="diagram-box-title">{title}</div>
      <div className="diagram-box-sub">{sub}</div>
    </div>
  );
}

/* Icons */
const CodeTagIcon = () => (<svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>);
const GlobeIcon = () => (<svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/></svg>);
const StackIcon = () => (<svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>);
const NodesIcon = () => (<svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2z"/></svg>);
const CircleTIcon = () => (<svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 8h6m-3 0v8m9-4a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>);
const TagIcon = () => (<svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/></svg>);
const CopyIcon = () => (<svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>);
const FileIcon = () => (<svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>);
const CheckIcon = () => (<svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>);
