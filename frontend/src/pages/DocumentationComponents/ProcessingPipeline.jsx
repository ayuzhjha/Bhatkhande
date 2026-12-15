import React, { useState } from "react";
import "./Styles/ProcessingPipeline.css";

import {
  BookOpen,
  FileText,
  PenTool,
  Code2,
  ShieldCheck,
  ClipboardCheck,
  Database,
  Download,
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  Edit3,
  FileCode2,
  Terminal,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

const pipelineSteps = [
  {
    id: 1,
    icon: BookOpen,
    tone: "blue",
    title: "Source Collection",
    shortDesc:
      "Collected compositions from Kramik Pustak Malika (Vol. 2) by Pt. Vishnu Narayan Bhatkhande.",
    detail:
      "Original compositions collected from the Hindi translation of Kramik Pustak Malika (Vol. 2).",
  },
  {
    id: 2,
    icon: FileText,
    tone: "green",
    title: "Notation Reading",
    shortDesc:
      "Read and interpret Bhatkhande notation (Swar, Taal, Laya, Alankar, etc.) from the source.",
    detail:
      "Expert reading of Bhatkhande notation including swar (notes), taal (rhythmic cycle), laya (tempo), and alankar (ornaments).",
  },
  {
    id: 3,
    icon: PenTool,
    tone: "orange",
    title: "Data Normalization",
    shortDesc:
      "Normalized 116 compositions into COMPOSITION files linked to raags.xml and taals.xml.",
    detail:
      "Extracted shared Raag and Taal definitions into raags.xml (R001–R003) and taals.xml (T001–T011), linking each composition via RAAG_REF and TAAL_REF.",
  },
  {
    id: 4,
    icon: Code2,
    tone: "purple",
    title: "XML Encoding",
    shortDesc:
      "Encoded each composition in UTF-8 XML with INFO, SHEET, and SOURCE_FILE metadata.",
    detail:
      "Structured notation lines under SHEET/LINES/LINE/ROW/COL/CONTENT with 0-based @INDEX attributes while preserving original filenames in SOURCE_FILE.",
  },
  {
    id: 5,
    icon: ClipboardCheck,
    tone: "teal",
    title: "Validation",
    shortDesc:
      "Verified XML structure, required tags, and RAAG_REF / TAAL_REF integrity.",
    detail:
      "Checked all 116 XML files for valid INFO, CATEGORY, SHEET, and matching RAAG_REF and TAAL_REF IDs across lookup files.",
  },
  {
    id: 6,
    icon: Database,
    tone: "orange",
    title: "BaseX Indexing",
    shortDesc:
      "Loaded compositions and lookup files into the BaseX XML database for XQuery search.",
    detail:
      "Indexed compositions, raags.xml, and taals.xml in BaseX to support filtering by raag, taal, vadi, samvadi, thaat, jaati, pakad, and swara text.",
  },
  {
    id: 7,
    icon: Download,
    tone: "blue",
    title: "Dataset Packaging",
    shortDesc: "Organized XMLs by raag into compositions.zip alongside raags.xml and taals.xml.",
    detail:
      "Grouped files into compositions/bhairav (42), compositions/poorvi (35), and compositions/todi (39) with complete documentation.",
  },
];

const inputs = [
  "Kramik Pustak Malika (Vol. 2, 1923) – Source Book",
  "Bhatkhande Notation System (Ome Bhatkhande)",
  "NDL IIT Kharagpur Reference Records",
];

const outputs = ["116 Normalized Composition XMLs", "raags.xml & taals.xml Lookups", "BaseX Index & Documentation"];

const tools = [
  { icon: Edit3, label: "Manual Transcription", tone: "purple" },
  { icon: FileCode2, label: "XML (UTF-8)", tone: "orange" },
  { icon: ShieldCheck, label: "XSD Validation", tone: "green" },
  { icon: Terminal, label: "Python (Scripts)", tone: "blue" },
  { icon: Database, label: "BaseX (DB)", tone: "teal" },
];

const qaChecks = [
  "Double verification by domain experts",
  "Schema validation for all XML files",
  "Random sampling for content accuracy",
  "Consistent encoding (UTF-8) and naming conventions",
];

function Card({ title, subtitle, children, className = "" }) {
  return (
    <section className={`pl-card ${className}`.trim()}>
      <header className="pl-card-header">
        <div>
          <h2>{title}</h2>
          {subtitle ? <p>{subtitle}</p> : null}
        </div>
      </header>
      {children}
    </section>
  );
}

export default function ProcessingPipeline() {
  return (
    <div className="pipeline-page">
      <Card title="Pipeline Overview" subtitle="The Bhatkhande Dataset is created through a multi-stage pipeline from source material to ready-to-use XML files.">
        <div className="pl-flow">
          {pipelineSteps.map((step, index) => {
            const Icon = step.icon;
            const isLast = index === pipelineSteps.length - 1;
            return (
              <article key={step.id} className={`pl-flow-card tone-${step.tone}`}>
                <div className="pl-flow-top">
                  <span className={`pl-step-badge tone-${step.tone}`}>{step.id}</span>
                  <Icon size={22} className="pl-flow-icon" />
                </div>
                <h3>{step.title}</h3>
                <p>{step.shortDesc}</p>
                {!isLast && (
                  <span className="pl-flow-connector">
                    <ChevronRight size={12} />
                  </span>
                )}
              </article>
            );
          })}
        </div>
      </Card>

      <section className="pl-row">
        <Card title="Detailed Pipeline Steps" className="pl-steps-card">
          <div className="pl-step-list">
            {pipelineSteps.map((step) => (
              <div key={step.id} className="pl-step-row">
                <span className={`pl-step-badge tone-${step.tone}`}>{step.id}</span>
                <span className={`pl-step-title tone-${step.tone}`}>{step.title}</span>
                <p className="pl-step-desc">{step.detail}</p>
                <ChevronDown size={18} className="pl-chevron" />
              </div>
            ))}
          </div>

          <div className="pl-info-callout">
            <span>This pipeline ensures accuracy, consistency, and interoperability of the dataset for computational research.</span>
          </div>
        </Card>

        <div className="pl-side-stack">
          <Card title="Pipeline Inputs & Outputs">
            <div className="pl-io-block pl-io-inputs">
              <div className="pl-io-copy">
                <h3>Inputs</h3>
                <ul>
                  {inputs.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="pl-io-icon-box tone-green">
                <ArrowUpRight size={18} />
              </div>
            </div>

            <div className="pl-io-block pl-io-outputs">
              <div className="pl-io-copy">
                <h3>Outputs</h3>
                <ul>
                  {outputs.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="pl-io-icon-box tone-blue">
                <ArrowDownRight size={18} />
              </div>
            </div>
          </Card>

          <Card title="Tools & Technologies">
            <div className="pl-tools-grid">
              {tools.map((tool) => {
                const Icon = tool.icon;
                return (
                  <div key={tool.label} className={`pl-tool-chip tone-${tool.tone}`}>
                    <Icon size={20} />
                    <span>{tool.label}</span>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card title="Quality Assurance">
            <div className="pl-qa-list">
              {qaChecks.map((item) => (
                <div key={item} className="pl-qa-row">
                  <CheckCircle2 size={16} className="pl-qa-icon" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}