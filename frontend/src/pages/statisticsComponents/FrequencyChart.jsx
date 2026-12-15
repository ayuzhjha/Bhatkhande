import React from "react";
import { BarChart } from "@mui/x-charts";

import "./FrequencyChart.css";

const FrequencyChart = ({ noteFrequency = [] }) => {
  const maxFreq = Math.max(100, ...noteFrequency.map((n) => n.count));
  const yAxisMax = Math.ceil(maxFreq / 500) * 500;

  return (
    <article className="frequency-card">
      <h2>Note Frequency (Aggregate)</h2>

      <BarChart
        height={300}
        xAxis={[
          {
            scaleType: "band",
            data: noteFrequency.map((item) => item.note),
            tickLabelStyle: {
              fontSize: 12,
            },
          },
        ]}
        yAxis={[
          {
            min: 0,
            max: yAxisMax,
            tickNumber: 5,
            tickLabelStyle: {
              fontSize: 12,
            },
          },
        ]}
        series={[
          {
            data: noteFrequency.map((item) => item.count),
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
        hideLegend
      />

      <p className="chart-note">
        Note: Counts are aggregated across all compositions.
      </p>
    </article>
  );
};

export default FrequencyChart;
