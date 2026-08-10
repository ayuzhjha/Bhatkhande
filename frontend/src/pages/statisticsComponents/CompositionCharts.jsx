import React from "react";
import { BarChart, PieChart } from "@mui/x-charts";

import "./CompositionCharts.css";

const raagData = [
  {
    id: 0,
    value: 42,
    label: "Bhairav",
    color: "#2878e6",
  },
  {
    id: 1,
    value: 39,
    label: "Todi",
    color: "#7d4bd2",
  },
  {
    id: 2,
    value: 35,
    label: "Poorvi",
    color: "#f6a21a",
  },
];

const taalData = [
  ["Teentaal", 48],
  ["Ektal", 24],
  ["Jhaptal", 15],
  ["Rupak", 13],
  ["Dadra", 9],
  ["Deepchandi", 4],
  ["Others", 3],
];

const jaatiData = [
  ["Sampurna", 76],
  ["Audav-Sampurna", 18],
  ["Shadav-Sampurna", 10],
  ["Audav-Audav", 6],
  ["Shadav-Audav", 4],
  ["Others", 2],
];

const ChartCard = ({ title, children, className = "" }) => (
  <article className={`composition-chart-card ${className}`}>
    <h2>{title}</h2>
    {children}
  </article>
);

const CompositionCharts = () => {
  return (
    <section className="composition-charts">

      {/* RAAG */}
      <ChartCard title="Compositions per Raag">
        <div className="raag-chart-wrapper">
          <PieChart
            width={230}
            height={230}
            series={[
              {
                data: raagData,
                innerRadius: 45,
                outerRadius: 90,
                paddingAngle: 1,
                cornerRadius: 2,
              },
            ]}
            slotProps={{
              legend: {
                hidden: true,
              },
            }}
          />

          <div className="raag-total">
            <strong>116</strong>
            <span>Total</span>
          </div>

          <div className="raag-legend">
            {raagData.map((item) => (
              <div className="raag-legend-row" key={item.label}>
                <i style={{ backgroundColor: item.color }} />
                <span>{item.label}</span>
                <b>{item.value}</b>
              </div>
            ))}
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
              data: taalData.map((item) => item[0]),
              tickLabelStyle: {
                fontSize: 9,
              },
            },
          ]}
          yAxis={[
            {
              min: 0,
              max: 60,
              tickNumber: 4,
              tickLabelStyle: {
                fontSize: 9,
              },
            },
          ]}
          series={[
            {
              data: taalData.map((item) => item[1]),
              color: "#4b65c9",
            },
          ]}
          margin={{
            top: 20,
            right: 10,
            bottom: 45,
            left: 40,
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
      </ChartCard>

      {/* JAATI */}
      <ChartCard title="Compositions per Jaati">
        <BarChart
          layout="horizontal"
          height={255}
          xAxis={[
            {
              min: 0,
              max: 100,
              tickNumber: 5,
              tickLabelStyle: {
                fontSize: 9,
              },
            },
          ]}
          yAxis={[
            {
              scaleType: "band",
              data: jaatiData.map((item) => item[0]),
              tickLabelStyle: {
                fontSize: 8,
              },
            },
          ]}
          series={[
            {
              data: jaatiData.map((item) => item[1]),
              color: "#2878e6",
            },
          ]}
          margin={{
            top: 12,
            right: 20,
            bottom: 30,
            left: 105,
          }}
          borderRadius={2}
          grid={{
            vertical: true,
          }}
          slotProps={{
            legend: {
              hidden: true,
            },
          }}
        />
      </ChartCard>

    </section>
  );
};

export default CompositionCharts;