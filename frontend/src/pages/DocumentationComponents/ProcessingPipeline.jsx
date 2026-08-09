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
    title: "Data Transcription",
    shortDesc:
      "Transcribed notations into structured tabular forms (INFO, TAAL, RAAG, SHEET).",
    detail:
      "Information captured in structured tables for INFO, TAAL, RAAG, and SHEET with line-wise notation.",
  },
  {
    id: 4,
    icon: Code2,
    tone: "purple",
    title: "XML Encoding",
    shortDesc:
      "Converted structured data into XML format as per the defined XSD schema.",
    detail:
      "Structured data encoded into XML files following the official Bhatkhande dataset schema (XSD).",
  },
  {
    id: 5,
    icon: ClipboardCheck,
    tone: "teal",
    title: "Validation",
    shortDesc:
      "Validated XML files against the XSD schema to ensure consistency and correctness.",
    detail:
      "Automated validation of XML files using XSD validator to check structure, data types, and constraints.",
  },
  {
    id: 6,
    icon: Database,
    tone: "orange",
    title: "Indexing & Metadata",
    shortDesc:
      "Indexed compositions and extracted metadata (raag, taal, key, etc.) for search and analysis.",
    detail:
      "Metadata extraction and indexing for efficient search, filtering, and statistical analysis.",
  },
  {
    id: 7,
    icon: Download,
    tone: "blue",
    title: "Dataset Release",
    shortDesc: "Final XML files ready for download and research applications.",
    detail:
      "XML files organized by raag and composition, made available for download with documentation.",
  },
];

const inputs = [
  "Kramik Pustak Malika (Vol. 2) â€“ Source Book",
  "Bhatkhande Notation System",
  "Expert Domain Knowledge",
];

const outputs = ["Validated XML Files", "Metadata Index", "Documentation & Statistics"];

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