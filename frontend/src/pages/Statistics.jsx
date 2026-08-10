import React from "react";
import { Download, KeyboardArrowDown } from "@mui/icons-material";
import "./statistics.css";

import StatCards from "./statisticsComponents/StatCards";
import CompositionCharts from "./statisticsComponents/CompositionCharts";
import SummaryTables from "./statisticsComponents/SummaryTables";
import FrequencyChart from "./statisticsComponents/FrequencyChart";
import PageRangeChart from "./statisticsComponents/PageRangeChart";
import DataQuality from "./statisticsComponents/DataQuality";

const Statistics = () => {
  return (
    <main className="statistics-page">

      {/* Header */}
      <header className="statistics-header">
        <div>
          <h1>Dataset Statistics</h1>
          <p>Overview of the Bhakthande Music Dataset</p>
        </div>

        <button className="export-button">
          <Download />
          <span>Export Statistics</span>
          <KeyboardArrowDown />
        </button>
      </header>

      {/* Statistics Cards */}
      <StatCards />

      {/* Composition Charts */}
      <CompositionCharts />

      {/* Tables + Charts */}
      <section className="statistics-middle-grid">
        <SummaryTables />
        <FrequencyChart />
        <PageRangeChart />
      </section>

      {/* Data Quality */}
      <DataQuality />

    </main>
  );
};

export default Statistics;