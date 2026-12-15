import "./Dashboard.css";


import {
  Music4,
  Disc3,
  Drum,
  FileText,
  ShieldCheck,
  CalendarDays,
} from "lucide-react";

import { useEffect, useState } from "react";
import { PieChart } from "@mui/x-charts/PieChart";
import Loader from "../components/loaders/Loader";

export default function Dashboard() {
  const [dashboardData, setDashboardData] = useState(null);

  useEffect(() => {
    const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";
    fetch(`${API_BASE}/api/dashboard/stats`)
      .then(response => response.json())
      .then(data => {
        setDashboardData(data);
      })
      .catch(error => {
        console.error("Failed to fetch dashboard stats:", error);
      });
  }, []);

  if (!dashboardData) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "80vh" }}>
        <Loader />
      </div>
    );
  }

  const stats = [
    {
      icon: <Music4 size={28} />,
      value: dashboardData.totalComposition,
      title: "Total Compositions",
      subtitle: `Across ${dashboardData.totalRaags} Raags`,
      color: "blue",
    },
    {
      icon: <Disc3 size={28} />,
      value: dashboardData.totalRaags,
      title: "Total Raags",
      subtitle: "Across 10 Thaats",
      color: "green",
    },
    {
      icon: <Drum size={28} />,
      value: dashboardData.totalTaals,
      title: "Total Taals",
      subtitle: "Across 5 Jaatis",
      color: "purple",
    },
    {
      icon: <FileText size={28} />,
      value: dashboardData.totalXMLFiles,
      title: "XML Files",
      subtitle: "100% Available",
      color: "orange",
    },
    {
      icon: <ShieldCheck size={28} />,
      value: `${dashboardData.validity}%`,
      title: "XML Validity",
      subtitle: "Quality Verified",
      color: "cyan",
    },
    {
      icon: <CalendarDays size={28} />,
      value: dashboardData.publication,
      title: "Original Publication",
      subtitle: "102 Years Old",
      color: "red",
    },
  ];

  return (
    <div className="dashboard">
      <section className="hero">
        <div className="hero-card">
          <span className="badge">Bhatkhande Dataset</span>

          <h1>Explore India's Classical Music Archive</h1>

          <p>
            Browse, search and download thousands of raags,
            compositions, notations and metadata through one
            unified platform.
          </p>
        </div>
      </section>

      <section className="stats-grid">
        {stats.map((item, index) => (
          <div className="stat-card" key={index}>
            <div className={`stat-icon ${item.color}`}>
              {item.icon}
            </div>

            <div className="stat-info">
              <h2>{item.value}</h2>
              <h4>{item.title}</h4>
              <p>{item.subtitle}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="bottom-grid">
        <div className="bottom-card">
          <h2 className="card-title">RAAG DISTRIBUTION</h2>

          <p className="card-subtitle">Compositions per Raag</p>

          <div className="chart-section">
            <div className="chart-placeholder">
              <PieChart
                series={[
                  {
                    data: dashboardData.raagDistribution.map((raag, index) => ({
                      id: index,
                      value: raag.count,
                      label: raag.name,
                      color: [
                        "#3b82f6",
                        "#22c55e",
                        "#f97316",
                        "#8b5cf6",
                        "#14b8a6",
                        "#ef4444",
                      ][index % 6],
                    })),
                    innerRadius: 55,
                    outerRadius: 80,
                    paddingAngle: 2,
                    cornerRadius: 3,
                  },
                ]}
                width={180}
                height={180}
                hideLegend
              />

              <div className="chart-center-label">
                <h2>{dashboardData.totalComposition}</h2>
                <span>Total</span>
              </div>
            </div>

            <div className="legend">
              {dashboardData.raagDistribution.map((raag, index) => (
                <div className="legend-item" key={raag.name}>
                  <span
                    className="dot"
                    style={{
                      backgroundColor: [
                        "#3b82f6",
                        "#22c55e",
                        "#f97316",
                        "#8b5cf6",
                        "#14b8a6",
                        "#ef4444",
                      ][index % 6],
                    }}
                  />

                  <span>{raag.name}</span>

                  <span className="percentage">
                    {(
                      (raag.count / dashboardData.totalComposition) *
                      100
                    ).toFixed(2)}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          <p className="dataset-note">
            * Dataset currently contains {dashboardData.totalRaags} Raags.
          </p>
        </div>

        <div className="bottom-card bhatkhande-card">
          <h2 className="card-title">PT. VISHNU NARAYAN BHATKHANDE</h2>
          <p className="card-subtitle">
            10 August 1860 – 19 September 1936 • Indian Musicologist
          </p>

          <div className="bhatkhande-profile">
            <img
              src="/images/Bhatkhande.jpg"
              alt="Pt. Vishnu Narayan Bhatkhande"
              className="bhatkhande-photo"
            />

            <div className="bhatkhande-bio">
              <p>
                A pioneering Indian musicologist who systematized Hindustani
                classical music into the modern ten-thaat framework and
                devised the widely used Bhatkhande swarlipi notation system to
                preserve oral compositions.
              </p>

              <div className="bhatkhande-facts">
                <div>
                  <strong>Born:</strong> Walkeshwar, Bombay (1860)
                </div>
                <div>
                  <strong>Key Works:</strong> <em>Hindustani Sangeet Paddhati</em>,{" "}
                  <em>Kramik Pustak Malika</em>
                </div>
                <div>
                  <strong>Legacy:</strong> Co-founded Marris College of Music,
                  Lucknow (1926)
                </div>
              </div>
            </div>
          </div>

          <a
            href="https://en.wikipedia.org/wiki/Vishnu_Narayan_Bhatkhande"
            target="_blank"
            rel="noopener noreferrer"
            className="recent-btn bhatkhande-wiki-link"
          >
            Read More on Wikipedia
          </a>
        </div>
      </section>
    </div>
  );
}
