import React, { useMemo, useState } from "react";
import {
  X, Copy, Check, ArrowDownToLine, AudioLines, BarChart3, FileCode2,
} from "lucide-react";
import "./Analytics.css";

// Language → font-family mapping (matches RaagCards)
const LANGUAGE_FONTS = {
  "ome-bhatkhande-bangla": "OmeBhatkhandeBangla",
  "ome-bhatkhande-eng": "OmeBhatkhandeEnglish",
  "ome-bhatkhande-hindi": "OmeBhatkhandeHindi",
  "ome-bhatkhande-punjabi": "OmeBhatkhandePunjabi",
  "ome-swarlipi": "OmeSwaralipi",
};

// Distinct color per swara, used to color both the note-sequence badges
// and the frequency-distribution bars.
const NOTE_COLORS = {
  S: "#4f46e5", "S'": "#4f46e5",
  s: "#2563eb",
  R: "#7c3aed",
  r: "#059669",
  G: "#d97706",
  g: "#e11d48",
  m: "#0891b2",
  M: "#c026d3",
  P: "#0d9488",
  d: "#ea580c",
  D: "#4f46e5",
  n: "#0284c7",
  N: "#db2777",
};

const FALLBACK_COLOR = "#64748b";

const CANONICAL_SWARAS = ["s", "S", "r", "R", "g", "G", "m", "M", "p", "P", "d", "D", "n", "N"];

function getNoteColor(text) {
  if (!text) return FALLBACK_COLOR;
  const clean = text.replace(/<[^>]+>/g, "").trim();
  if (NOTE_COLORS[clean]) return NOTE_COLORS[clean];
  const match = clean.match(/[sSrRgGmMpPdDnN]/);
  if (match && NOTE_COLORS[match[0]]) {
    return NOTE_COLORS[match[0]];
  }
  return FALLBACK_COLOR;
}



const TABS = [
  { key: "sequence", label: "Note Sequence", icon: AudioLines },
  { key: "frequency", label: "Frequency Distribution", icon: BarChart3 },
  { key: "xml", label: "XML Preview", icon: FileCode2 },
];

function buildXmlPreview(composition, noteSequence) {
  const flatNotes = (noteSequence || [])
    .flat()
    .map((n) => `    <note>${n}</note>`)
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<composition file="${composition.fileName}">
  <metadata>
    <raag>${composition.raag}</raag>
    <taal>${composition.taalDetail || composition.taal}</taal>
    <vadi>${composition.vadi}</vadi>
    <samvadi>${composition.samvadi}</samvadi>
    <thaat>${composition.thaat}</thaat>
    <jaati>${composition.jaatiDetail || composition.jaati}</jaati>
    <notationSystem>${composition.notationSystem}</notationSystem>
    <pageNo>${composition.pageNo}</pageNo>
    <year>${composition.year}</year>
  </metadata>
  <arohana>${composition.arohana}</arohana>
  <avarohana>${composition.avarohana}</avarohana>
  <pakad>${composition.pakad}</pakad>
  <notes>
${flatNotes}
  </notes>
</composition>
`;
}

function downloadTextFile(filename, contents, mime = "text/plain") {
  const blob = new Blob([contents], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function Analytics({ composition, onClose, language = "ome-bhatkhande-eng" }) {
  const currentFont = LANGUAGE_FONTS[language] || "OmeBhatkhandeEnglish";
  const [activeTab, setActiveTab] = useState("sequence");
  const [copied, setCopied] = useState(false);

  const noteSequence = useMemo(() => {
    const raw = composition?.content;
    if (!raw || !Array.isArray(raw) || raw.length === 0) return [];
    const filtered = raw.map((n) => n.trim()).filter(Boolean);
    return filtered.length > 0 ? [filtered] : [];
  }, [composition]);

  const frequency = useMemo(() => {
    const raw = composition?.content;
    if (!raw || !Array.isArray(raw)) return {};
    const freq = {};
    raw.forEach((cell) => {
      const cleaned = cell.replace(/<[^>]+>/g, "");
      const swaras = cleaned.match(/[sSrRgGmMpPdDnN]/g) || [];
      swaras.forEach((s) => {
        freq[s] = (freq[s] || 0) + 1;
      });
    });
    return freq;
  }, [composition]);

  const chartNotes = useMemo(() => {
    return CANONICAL_SWARAS.filter((s) => (frequency[s] || 0) > 0);
  }, [frequency]);

  const maxFreq = useMemo(() => {
    const vals = chartNotes.map((n) => frequency[n] || 0);
    return vals.length > 0 ? Math.max(...vals, 5) : 50;
  }, [chartNotes, frequency]);

  const sequenceText = useMemo(() => {
    if (noteSequence.length === 0) return "";
    return noteSequence.map((line) => line.join(" ")).join(" | ") + " ||";
  }, [noteSequence]);

  const xmlPreview = useMemo(() => (composition ? buildXmlPreview(composition, noteSequence) : ""), [composition, noteSequence]);

  if (!composition) return null;


  const handleCopySequence = async () => {
    try {
      await navigator.clipboard.writeText(sequenceText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard API unavailable — fail silently, the text is still visible on screen.
    }
  };

  const handleDownloadCsv = () => {
    const rows = ["Note,Frequency", ...chartNotes.map((n) => `${n},${frequency[n]}`)]; downloadTextFile(`${composition.fileName.replace(/\.xml$/, "")}-frequency.csv`, rows.join("\n"), "text/csv");
  };

  const handleDownloadXml = () => {
    downloadTextFile(composition.fileName, xmlPreview, "application/xml");
  };

  return (
    <div className="analytics-card">
      <div className="analytics-topbar">
        <span className="analytics-topbar-title">Composition Analytics</span>
        <button className="analytics-close-btn" onClick={onClose} title="Close analytics">
          <X size={16} />
        </button>
      </div>

      <div className="analytics-body">
        {/* --- Left: composition details --- */}
        <div className="analytics-details">
          <h3 className="analytics-filename">{composition.fileName}</h3>

          <div className="analytics-details-label">Composition Details</div>
          <dl className="analytics-details-list">
            <div className="analytics-details-row"><dt>Raag</dt><dd style={{ fontFamily: currentFont }}>{composition.raag}</dd></div>
            <div className="analytics-details-row"><dt>Taal</dt><dd style={{ fontFamily: currentFont }}>{composition.taalDetail || composition.taal}</dd></div>
            <div className="analytics-details-row"><dt>Vadi</dt><dd style={{ fontFamily: currentFont }}>{composition.vadi}</dd></div>
            <div className="analytics-details-row"><dt>Samvadi</dt><dd style={{ fontFamily: currentFont }}>{composition.samvadi}</dd></div>
            <div className="analytics-details-row"><dt>Thaat</dt><dd style={{ fontFamily: currentFont }}>{composition.thaat}</dd></div>
            <div className="analytics-details-row"><dt>Jaati</dt><dd style={{ fontFamily: currentFont }}>{composition.jaatiDetail || composition.jaati}</dd></div>
            <div className="analytics-details-row"><dt>Arohana</dt><dd style={{ fontFamily: currentFont }}>{composition.arohana}</dd></div>
            <div className="analytics-details-row"><dt>Avarohana</dt><dd style={{ fontFamily: currentFont }}>{composition.avarohana}</dd></div>
            <div className="analytics-details-row"><dt>Pakad</dt><dd style={{ fontFamily: currentFont }}>{composition.pakad}</dd></div>
            <div className="analytics-details-row"><dt>Notation System</dt><dd style={{ fontFamily: currentFont }}>{composition.notationSystem}</dd></div>
            {/* <div className="analytics-details-row"><dt>Page No.</dt><dd style={{ fontFamily: currentFont }}>{composition.pageNo}</dd></div> */}
            <div className="analytics-details-row"><dt>Year</dt><dd style={{ fontFamily: currentFont }}>{composition.year}</dd></div>
          </dl>

          <button className="analytics-download-xml-btn" onClick={handleDownloadXml}>
            <ArrowDownToLine size={16} />
            Download XML
          </button>
        </div>

        {/* --- Right: tabs --- */}
        <div className="analytics-content">
          <div className="analytics-tabs">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.key}
                  className={`analytics-tab ${activeTab === tab.key ? "analytics-tab--active" : ""}`}
                  onClick={() => setActiveTab(tab.key)}
                >
                  <Icon size={15} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {activeTab === "sequence" && (
            <div className="analytics-panel">
              <div className="analytics-panel-header">
                <h4>Symbolic Note Sequence</h4>
                <button className="analytics-action-btn" onClick={handleCopySequence}>
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>

              <div className="note-sequence" style={{ fontFamily: currentFont }}>
                {noteSequence.map((line, li) => (
                  <React.Fragment key={li}>
                    {li > 0 && <span className="note-bar">|</span>}
                    {line.map((note, ni) => {
                      const badgeColor = getNoteColor(note);
                      return (
                        <span
                          key={`${li}-${ni}`}
                          className="note-badge"
                          style={{
                            fontFamily: currentFont,
                            color: badgeColor,
                            background: `${badgeColor}18`,
                            border: `1px solid ${badgeColor}33`,
                          }}
                          dangerouslySetInnerHTML={{ __html: note }}
                        />
                      );
                    })}


                  </React.Fragment>
                ))}
                <span className="note-bar note-bar--final">||</span>
              </div>
            </div>
          )}

          {activeTab === "frequency" && (
            <div className="analytics-panel">
              <div className="analytics-panel-header">
                <h4>Frequency Distribution</h4>
                <button className="analytics-action-btn" onClick={handleDownloadCsv}>
                  <ArrowDownToLine size={14} />
                  Download Data (CSV)
                </button>
              </div>

              <div className="custom-chart-container">
                <div className="custom-chart-y-title">Frequency</div>

                <div className="custom-chart-main">
                  {/* Y-axis tick values */}
                  <div className="custom-chart-yaxis">
                    <span>{maxFreq}</span>
                    <span>{Math.round(maxFreq * 0.75)}</span>
                    <span>{Math.round(maxFreq * 0.5)}</span>
                    <span>{Math.round(maxFreq * 0.25)}</span>
                    <span>0</span>
                  </div>

                  {/* Bars */}
                  <div className="custom-chart-bars">
                    {chartNotes.map((note) => {
                      const count = frequency[note] || 0;
                      const heightPct = Math.max(4, Math.round((count / maxFreq) * 100));
                      const color = NOTE_COLORS[note] || FALLBACK_COLOR;
                      return (
                        <div key={note} className="custom-bar-col">
                          <span className="custom-bar-val">{count}</span>
                          <div
                            className="custom-bar-fill"
                            style={{
                              height: `${heightPct}%`,
                              background: color,
                            }}
                          />
                          <span
                            className="custom-bar-lbl"
                            style={{
                              fontFamily: currentFont,
                              color: color,
                            }}
                          >
                            {note}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="custom-chart-x-title">Notes</div>
              </div>
            </div>
          )}


          {activeTab === "xml" && (
            <div className="analytics-panel">
              <div className="analytics-panel-header">
                <h4>XML Preview</h4>
                <button className="analytics-action-btn" onClick={handleDownloadXml}>
                  <ArrowDownToLine size={14} />
                  Download XML
                </button>
              </div>

              <pre className="xml-preview"><code>{xmlPreview}</code></pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
