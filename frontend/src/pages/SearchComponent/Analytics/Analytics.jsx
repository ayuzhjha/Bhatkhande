import React, { useMemo, useState } from "react";
import { BarChart } from "@mui/x-charts/BarChart";
import {
  X, Copy, Check, Download, AudioLines, BarChart3, FileCode2,
} from "lucide-react";
import "./Analytics.css";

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

const TABS = [
  { key: "sequence", label: "Note Sequence", icon: AudioLines },
  { key: "frequency", label: "Frequency Distribution", icon: BarChart3 },
  { key: "xml", label: "XML Preview", icon: FileCode2 },
];

function buildXmlPreview(composition) {
  const flatNotes = (composition.noteSequence || [])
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
    <notationSystem>${composition.notation}</notationSystem>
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

/**
 * Analytics
 * ---------
 * Renders the "Note Sequence / Frequency Distribution / XML Preview" panel
 * for a single composition (Material UI Charts powers the frequency bar chart).
 *
 * Props:
 *   composition -> row object from Results (see Results.jsx for shape)
 *   onClose()   -> called when the user closes the panel
 */
export default function Analytics({ composition, onClose }) {
  const [activeTab, setActiveTab] = useState("sequence");
  const [copied, setCopied] = useState(false);

  const notes = useMemo(
    () => (composition?.frequency ? Object.keys(composition.frequency) : []),
    [composition]
  );

  const frequencyValues = useMemo(
    () => notes.map((note) => composition?.frequency?.[note] ?? 0),
    [composition, notes]
  );

  const noteColors = useMemo(
    () => notes.map((note) => NOTE_COLORS[note] || FALLBACK_COLOR),
    [notes]
  );

  const sequenceText = useMemo(() => {
    if (!composition?.noteSequence) return "";
    return composition.noteSequence.map((line) => line.join(" ")).join(" | ") + " ||";
  }, [composition]);

  const xmlPreview = useMemo(() => (composition ? buildXmlPreview(composition) : ""), [composition]);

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
    const rows = ["Note,Frequency", ...notes.map((n) => `${n},${composition.frequency[n]}`)];
    downloadTextFile(`${composition.fileName.replace(/\.xml$/, "")}-frequency.csv`, rows.join("\n"), "text/csv");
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
            <div className="analytics-details-row"><dt>Raag</dt><dd>{composition.raag}</dd></div>
            <div className="analytics-details-row"><dt>Taal</dt><dd>{composition.taalDetail || composition.taal}</dd></div>
            <div className="analytics-details-row"><dt>Vadi</dt><dd>{composition.vadi}</dd></div>
            <div className="analytics-details-row"><dt>Samvadi</dt><dd>{composition.samvadi}</dd></div>
            <div className="analytics-details-row"><dt>Thaat</dt><dd>{composition.thaat}</dd></div>
            <div className="analytics-details-row"><dt>Jaati</dt><dd>{composition.jaatiDetail || composition.jaati}</dd></div>
            <div className="analytics-details-row"><dt>Arohana</dt><dd>{composition.arohana}</dd></div>
            <div className="analytics-details-row"><dt>Avarohana</dt><dd>{composition.avarohana}</dd></div>
            <div className="analytics-details-row"><dt>Pakad</dt><dd>{composition.pakad}</dd></div>
            <div className="analytics-details-row"><dt>Notation System</dt><dd>{composition.notation}</dd></div>
            <div className="analytics-details-row"><dt>Page No.</dt><dd>{composition.pageNo}</dd></div>
            <div className="analytics-details-row"><dt>Year</dt><dd>{composition.year}</dd></div>
          </dl>

          <button className="analytics-download-xml-btn" onClick={handleDownloadXml}>
            <Download size={16} />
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

              <div className="note-sequence">
                {composition.noteSequence.map((line, li) => (
                  <React.Fragment key={li}>
                    {li > 0 && <span className="note-bar">|</span>}
                    {line.map((note, ni) => (
                      <span
                        key={`${li}-${ni}`}
                        className="note-badge"
                        style={{
                          color: NOTE_COLORS[note] || FALLBACK_COLOR,
                          background: `${NOTE_COLORS[note] || FALLBACK_COLOR}1a`,
                        }}
                      >
                        {note}
                      </span>
                    ))}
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
                  <Download size={14} />
                  Download Data (CSV)
                </button>
              </div>

              <div className="frequency-chart">
                <BarChart
                  height={320}
                  series={[{ data: frequencyValues, label: "Frequency" }]}
                  xAxis={[{
                    data: notes,
                    scaleType: "band",
                    label: "Notes",
                    colorMap: { type: "ordinal", colors: noteColors },
                  }]}
                  yAxis={[{ label: "Frequency" }]}
                  barLabel="value"
                  grid={{ horizontal: true }}
                  margin={{ top: 30, right: 20, bottom: 40, left: 55 }}
                  slotProps={{ legend: { hidden: true } }}
                />
              </div>
            </div>
          )}

          {activeTab === "xml" && (
            <div className="analytics-panel">
              <div className="analytics-panel-header">
                <h4>XML Preview</h4>
                <button className="analytics-action-btn" onClick={handleDownloadXml}>
                  <Download size={14} />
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
