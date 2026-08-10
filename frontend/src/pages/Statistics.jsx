import React from "react";
import { Download, KeyboardArrowDown } from "@mui/icons-material";
import "./statistics.css";

import StatCards from "../components/statisticsComponents/StatCards";
import CompositionCharts from "../components/statisticsComponents/CompositionCharts";
import SummaryTables from "../components/statisticsComponents/SummaryTables";
import FrequencyChart from "../components/statisticsComponents/FrequencyChart";
import PageRangeChart from "../components/statisticsComponents/PageRangeChart";
import DataQuality from "../components/statisticsComponents/DataQuality";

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