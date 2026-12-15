import React, { useEffect, useState } from "react";
import "./Statistics.css";

import Loader from "../components/loaders/Loader";
import StatCards from "./statisticsComponents/StatCards";
import CompositionCharts from "./statisticsComponents/CompositionCharts";
import SummaryTables from "./statisticsComponents/SummaryTables";
import FrequencyChart from "./statisticsComponents/FrequencyChart";
import PageRangeChart from "./statisticsComponents/PageRangeChart";
import DataQuality from "./statisticsComponents/DataQuality";

const Statistics = () => {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";
    fetch(`${API_BASE}/api/statistics`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch dataset statistics");
        return res.json();
      })
      .then((data) => {
        setStats(data);
      })
      .catch((err) => {
        console.error("Failed to fetch statistics:", err);
        setError(err.message);
      });
  }, []);

  if (error) {
    return (
      <main className="statistics-page">
        <p style={{ padding: "24px", color: "#dc2626" }}>Error: {error}</p>
      </main>
    );
  }

  if (!stats) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "80vh" }}>
        <Loader />
      </div>
    );
  }

  return (
    <main className="statistics-page">

      {/* Header */}
      <header className="statistics-header">
        <div>
          <h1>Dataset Statistics</h1>
          <p>Overview of the Bhatkhande Music Dataset</p>
        </div>
      </header>

      {/* Statistics Cards */}
      <StatCards overview={stats.overview} />

      {/* Composition Charts */}
      <CompositionCharts
        raagDistribution={stats.raagDistribution}
        taalDistribution={stats.taalDistribution}
        jaatiDistribution={stats.jaatiDistribution}
        totalCompositions={stats.overview.totalCompositions}
      />

      {/* Tables + Charts */}
      <section className="statistics-middle-grid">
        <SummaryTables
          raagSummary={stats.raagSummary}
          notationElements={stats.notationElements}
        />
        <FrequencyChart noteFrequency={stats.noteFrequency} />
        <PageRangeChart pageRanges={stats.pageRanges} />
      </section>

      {/* Data Quality */}
      <DataQuality dataQuality={stats.dataQuality} />

    </main>
  );
};

export default Statistics;
