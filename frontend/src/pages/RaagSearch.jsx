import React, { useState } from "react";
import "./RaagSearch.css";
import Cards from "./RaagComponents/RaagCards";
import { Music2, Languages } from "lucide-react";

export default function RaagSearch() {
  const [viewMode, setViewMode] = useState("grid");
  const [language, setLanguage] = useState("ome-swarlipi");
  const [languageOpen, setLanguageOpen] = useState(false);

  return (
    <div className="browse-page">
      <div className="browse-header">
        <div>
          <h1 className="browse-title">
            <Music2 size={18} />
            Browse Raag
          </h1>

          <p className="browse-subtitle">
            Select a raag to know more
          </p>
        </div>

        <div className="browse-view-toggle">

          {/* Grid */}
          <button
            className={`browse-view-btn ${viewMode === "grid"
                ? "browse-view-btn-active"
                : ""
              }`}
            onClick={() => setViewMode("grid")}
          >
            Grid View
          </button>

          {/* List */}
          <button
            className={`browse-view-btn ${viewMode === "list"
                ? "browse-view-btn-active"
                : ""
              }`}
            onClick={() => setViewMode("list")}
          >
            List View
          </button>

          {/* Language */}
          <div className="language-switcher">
            <button
              type="button"
              className="browse-view-btn"
              onClick={() => setLanguageOpen((prev) => !prev)}
            >
              <Languages size={18} />
              Switch
            </button>

            {languageOpen && (
              <div className="language-menu">
                <button
                  type="button"
                  className={language === "ome-bhatkhande-bangla" ? "selected" : ""}
                  onClick={() => {
                    setLanguage("ome-bhatkhande-bangla");
                    setLanguageOpen(false);
                  }}
                >
                  Ome Bhatkhande Bangla
                </button>

                <button
                  type="button"
                  className={language === "ome-bhatkhande-eng" ? "selected" : ""}
                  onClick={() => {
                    setLanguage("ome-bhatkhande-eng");
                    setLanguageOpen(false);
                  }}
                >
                  Ome Bhatkhande English
                </button>

                <button
                  type="button"
                  className={language === "ome-bhatkhande-hindi" ? "selected" : ""}
                  onClick={() => {
                    setLanguage("ome-bhatkhande-hindi");
                    setLanguageOpen(false);
                  }}
                >
                  Ome Bhatkhande Hindi
                </button>

                <button
                  type="button"
                  className={language === "ome-bhatkhande-punjabi" ? "selected" : ""}
                  onClick={() => {
                    setLanguage("ome-bhatkhande-punjabi");
                    setLanguageOpen(false);
                  }}
                >
                  Ome Bhatkhande Punjabi
                </button>

                <button
                  type="button"
                  className={language === "ome-swarlipi" ? "selected" : ""}
                  onClick={() => {
                    setLanguage("ome-swarlipi");
                    setLanguageOpen(false);
                  }}
                >
                  Ome Swarlipi
                </button>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Pass states DOWN */}
      <Cards
        viewMode={viewMode}
        language={language}
      />
    </div>
  );
}