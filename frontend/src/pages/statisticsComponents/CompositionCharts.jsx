import React from "react";
import { BarChart, PieChart } from "@mui/x-charts";

import "./CompositionCharts.css";

const RAAG_COLORS = ["#2878e6", "#7d4bd2", "#f6a21a", "#14b8a6", "#22c55e", "#ef4444"];

const ChartCard = ({ title, children, className = "" }) => (
  <article className={`composition-chart-card ${className}`}>
    <h2>{title}</h2>
    {children}
  </article>
);

const CompositionCharts = ({
  raagDistribution = [],
  taalDistribution = [],
  jaatiDistribution = [],
  totalCompositions = 0,
}) => {
  const raagData = raagDistribution.map((r, index) => ({
    id: index,
    value: r.count,
    label: r.name,
    color: RAAG_COLORS[index % RAAG_COLORS.length],
  }));

  const maxTaal = Math.max(10, ...taalDistribution.map((t) => t.count));
  const taalYAxisMax = Math.ceil(maxTaal / 10) * 10;

  const maxJaati = Math.max(10, ...jaatiDistribution.map((j) => j.count));
  const jaatiXAxisMax = Math.ceil(maxJaati / 20) * 20;

  return (
    <section className="composition-charts">

      {/* RAAG */}
      <ChartCard title="Compositions per Raag">
        <div className="raag-chart-wrapper">

          <div className="raag-chart">
            <PieChart
              width={230}
              height={230}
              series={[
                {
                  data: raagData,
                  innerRadius: 45,
                  outerRadius: 105,
                  paddingAngle: 1,
                  cornerRadius: 2,
                },
              ]}
              hideLegend
            />

            <div className="raag-total">
              <strong>{totalCompositions}</strong>
              <span>Total</span>
            </div>
          </div>

        </div>
      </ChartCard>

      {/* TAAL */}
      <ChartCard
        title="Compositions per Taal (Overall)"
        className="composition-taal-card"
      >
        <BarChart
          height={255}
          xAxis={[
            {
              scaleType: "band",
              data: taalDistribution.map((item) => item.name),
              tickLabelStyle: {
                fontSize: 11,
              },
            },
          ]}
          yAxis={[
            {
              min: 0,
              max: taalYAxisMax,
              tickNumber: 4,
              tickLabelStyle: {
                fontSize: 12,
              },
            },
          ]}
          series={[
            {
              data: taalDistribution.map((item) => item.count),
              color: "#4b65c9",
            },
          ]}
          margin={{
            top: 20,
            right: 10,
            bottom: 45,
            left: 10,
          }}
          grid={{
            horizontal: true,
          }}
          borderRadius={2}
          hideLegend
        />
      </ChartCard>

      {/* JAATI */}
      <ChartCard title="Compositions per Jaati">
        <BarChart
          layout="horizontal"
          height={255}
          xAxis={[
            {
              min: 0,
              max: jaatiXAxisMax,
              tickNumber: 5,
              tickLabelStyle: {
                fontSize: 12,
              },
            },
          ]}
          yAxis={[
            {
              scaleType: "band",
              data: jaatiDistribution.map((item) => item.name),
              width: 140,
              tickLabelStyle: {
                fontSize: 11,
              },
            },
          ]}
          series={[
            {
              data: jaatiDistribution.map((item) => item.count),
              color: "#2878e6",
            },
          ]}
          margin={{
            top: 12,
            right: 20,
            bottom: 30,
            left: 10,
          }}
          borderRadius={4}
          grid={{
            vertical: true,
          }}
          hideLegend
        />
      </ChartCard>

    </section>
  );
};

export default CompositionCharts;
