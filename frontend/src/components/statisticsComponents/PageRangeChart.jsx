import React from "react";
import { BarChart } from "@mui/x-charts";

import "./PageRangeChart.css";

const ranges = [
  ["168-173", 8],
  ["174-179", 12],
  ["180-185", 10],
  ["186-191", 13],
  ["192-197", 11],
  ["198-203", 14],
  ["204-209", 12],
  ["210-215", 10],
  ["216-221", 9],
  ["222-227", 9],
  ["228-233", 8],
];

const PageRangeChart = () => {
  return (
    <article className="page-range-card">
      <h2>Page Range Distribution</h2>

      <BarChart
        height={300}
        xAxis={[
          {
            scaleType: "band",
            data: ranges.map((item) => item[0]),
            tickLabelStyle: {
              fontSize: 8,
            },
          },
        ]}
        yAxis={[
          {
            min: 0,
            max: 25,
            tickNumber: 5,
            tickLabelStyle: {
              fontSize: 9,
            },
          },
        ]}
        series={[
          {
            data: ranges.map((item) => item[1]),
            color: "#3987df",
          },
        ]}
        margin={{
          top: 22,
          right: 10,
          bottom: 52,
          left: 38,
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

      <div className="page-range-meta">
        <span>
          <b>Min Page:</b> 168
        </span>

        <span>
          <b>Max Page:</b> 220
        </span>
      </div>
    </article>
  );
};

export default PageRangeChart;