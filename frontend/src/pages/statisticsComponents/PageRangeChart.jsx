import React from "react";
import { BarChart } from "@mui/x-charts";

import "./PageRangeChart.css";

const PageRangeChart = ({ pageRanges = { minPage: 0, maxPage: 0, buckets: [] } }) => {
  const buckets = pageRanges.buckets || [];
  const maxBucket = Math.max(10, ...buckets.map((b) => b.count));
  const yAxisMax = Math.ceil(maxBucket / 10) * 10;

  return (
    <article className="page-range-card">
      <h2>Page Range Distribution</h2>

      <BarChart
        height={300}
        xAxis={[
          {
            scaleType: "band",
            data: buckets.map((item) => item.range),
            tickLabelStyle: {
              fontSize: 10,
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
            data: buckets.map((item) => item.count),
            color: "#3987df",
          },
        ]}
        margin={{
          top: 22,
          right: 10,
          bottom: 52,
          left: 15,
        }}
        grid={{
          horizontal: true,
        }}
        borderRadius={2}
        hideLegend
      />

      <div className="page-range-meta">
        <span>
          <b>Min Page:</b> {pageRanges.minPage}
        </span>

        <span>
          <b>Max Page:</b> {pageRanges.maxPage}
        </span>
      </div>
    </article>
  );
};

export default PageRangeChart;
