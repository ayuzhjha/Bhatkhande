import React, { useState } from "react";
import "./Documentation.css";

import { HelpCircle, Scale, Settings } from "lucide-react";

import Overview from "./DocumentationComponents/Overview";
import ProcessingPipeline from "./DocumentationComponents/ProcessingPipeline";
import Faq from "./DocumentationComponents/Faq";
import LicenseAndCitation from "./DocumentationComponents/LicenseandCitation";
import Datastructure from "./DocumentationComponents/Datastructure";
import DataField from "./DocumentationComponents/DataField";
import XmlSchema from "./DocumentationComponents/XmlSchema";
import NotationGuide from "./DocumentationComponents/NotationGuide";


const TABS = [
  "Overview",
  "Data Structure",
  "XML Schema",
  "Notation Guide",
  "Data Fields",
  "Processing Pipeline",
  "License & Citation",
  "FAQ",
];

function BookIcon() {
  return (
    <svg
      className="doc-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg
      className="doc-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

export default function Documentation() {
  const [activeTab, setActiveTab] = useState("Overview");
  const isPipeline = activeTab === "Processing Pipeline";
  const isFaq = activeTab === "FAQ";
  const isLicense = activeTab === "License & Citation";
  const isDataStructure = activeTab === "Data Structure";

  return (
    <div className="doc-page">
      {/* Header */}

      <div className="doc-header">
        <div className="doc-header-left">
          {isFaq ? (
            <HelpCircle className="doc-icon" color="#2563eb" />
          ) : isLicense ? (
            <Scale className="doc-icon" color="#2563eb" />
          ) : isPipeline ? (
            <Settings className="doc-icon" color="#2563eb" />
          ) : (
            <BookIcon />
          )}

          <div>
            <h1 className="doc-title">
              {isFaq
                ? "Frequently Asked Questions (FAQ)"
                : isLicense
                ? "License & Citation"
                : isPipeline
                ? "Processing Pipeline"
                : isDataStructure
                ? "Data Structure"
                : "Documentation"}
            </h1>

            <p className="doc-subtitle">
              {isFaq
                ? "Find answers to common questions about the Bhatkhande Dataset."
                : isLicense
                ? "Information about the usage license of this dataset and how to cite it in your work."
                : isPipeline
                ? "Step-by-step pipeline for creating and processing the Bhatkhande Music Dataset"
                : isDataStructure
                ? "Visual overview of the XML structure and metadata used throughout the dataset."
                : "Complete guide to the Bhatkhande Hindustani Music Dataset"}
            </p>
          </div>
        </div>

        <button className="doc-download-btn">
          <DownloadIcon />

          {isFaq
            ? "Download FAQ (PDF)"
            : isLicense
            ? "Download License (TXT)"
            : isPipeline
            ? "Download Pipeline Overview (PDF)"
            : "Download Documentation (PDF)"}
        </button>
      </div>

      {/* Navigation Tabs */}

      <div className="doc-tabs">
        {TABS.map((tab) => (
          <button
            key={tab}
            className={`doc-tab ${activeTab === tab ? "doc-tab-active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "Overview" && <Overview />}

      {activeTab === "Data Structure" && <Datastructure />}

      {activeTab === "XML Schema" && <XmlSchema />}

      {activeTab === "Notation Guide" && <NotationGuide />}

      {activeTab === "Data Fields" && <DataField />}

      {activeTab === "Processing Pipeline" && <ProcessingPipeline />}

      {activeTab === "FAQ" && <Faq />}

      {activeTab === "License & Citation" && <LicenseAndCitation />}
    </div>
  );
}

