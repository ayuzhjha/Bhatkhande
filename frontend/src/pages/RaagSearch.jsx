import React, { useState } from "react";
import "./RaagSearch.css";
import Cards from "./RaagComponents/RaagCards";
import { Music2 } from "lucide-react";

const THAAT_OPTIONS = ["Bilawal", "Kalyan", "Khamaj", "Bhairav", "Bhairavi", "Kafi", "Asavari", "Todi", "Purvi", "Marwa"];
const JAATI_OPTIONS = ["Audav", "Shadav", "Sampoorna"];
const VADI_OPTIONS = ["Sa", "Re", "Ga", "Ma", "Pa", "Dha", "Ni"];
const NOTATION_OPTIONS = ["Bhatkhande"];

function GridIcon() {
  return (
    <svg className="browse-icon-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

function ListIcon() {
  return (
    <svg className="browse-icon-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="8" y1="6" x2="21" y2="6" />
      <line x1="8" y1="12" x2="21" y2="12" />
      <line x1="8" y1="18" x2="21" y2="18" />
      <line x1="3" y1="6" x2="3.01" y2="6" />
      <line x1="3" y1="12" x2="3.01" y2="12" />
      <line x1="3" y1="18" x2="3.01" y2="18" />
    </svg>
  );
}


export default function RaagSearch() {
  const [viewMode, setViewMode] = useState("grid");
 
  return (
    <div className="browse-page">
      {/* Header */}
      <div className="browse-header">
        <div>
          
          <h1 className="browse-title"> <Music2 size={18} /> Browse Raag</h1>
          <p className="browse-subtitle">Select a raag to know more</p>
        </div>
        <div className="browse-view-toggle">
          <button
            className={`browse-view-btn ${viewMode === "grid" ? "browse-view-btn-active" : ""}`}
            onClick={() => setViewMode("grid")}
          >
            <GridIcon />
            Grid View
          </button>
          <button
            className={`browse-view-btn ${viewMode === "list" ? "browse-view-btn-active" : ""}`}
            onClick={() => setViewMode("list")}
          >
            <ListIcon />
            List View
          </button>
        </div>
      </div>

      <Cards viewMode={viewMode} />


      {/* Raag grid/list results go here */}
    </div>
  );
}

