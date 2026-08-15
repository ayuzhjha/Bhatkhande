import React from "react";
import { BarChart } from "@mui/x-charts";

import "./FrequencyChart.css";

const notes = [
  ["S", 6521],
  ["R", 7842],
  ["r", 6103],
  ["G", 8256],
  ["g", 3964],
  ["m", 5812],
  ["M", 2137],
  ["P", 7942],
  ["d", 5839],
  ["D", 1987],
  ["N", 6431],
  ["n", 2713],
];

const FrequencyChart = () => {
  return (
    <article className="frequency-card">
      <h2>Note Frequency (Aggregate)</h2>

      <BarChart
        height={300}
        xAxis={[
          {
            scaleType: "band",
            data: notes.map((item) => item[0]),
            tickLabelStyle: {
              fontSize: 12,
            },
          },
        ]}
        yAxis={[
          {
            min: 0,
            max: 9000,
            tickNumber: 5,
            tickLabelStyle: {
              fontSize: 12,
            },
          },
        ]}
        series={[
          {
            data: notes.map((item) => item[1]),
            color: "#52709c",
          },
        ]}
        margin={{
          top: 25,
          right: 10,
          bottom: 42,
          left: 15,
        }}
        grid={{
          horizontal: true,
        }}
        borderRadius={2}
        slotProps={{
          legend: {
            hidden: true,
          },
        }}
      />

      <p className="chart-note">
        Note: Counts are aggregated across all compositions.
      </p>
    </article>
  );
};

export default FrequencyChart;