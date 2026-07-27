import "./Dashboard.css";

import {
  Music4,
  Disc3,
  Drum,
  FileText,
  ShieldCheck,
  CalendarDays,
} from "lucide-react";

const stats = [
  {
    icon: <Music4 size={28} />,
    value: "116",
    title: "Total Compositions",
    subtitle: "Across 3 Raags",
    color: "blue",
  },
  {
    icon: <Disc3 size={28} />,
    value: "52",
    title: "Total Raags",
    subtitle: "Across 10 Thaats",
    color: "green",
  },
  {
    icon: <Drum size={28} />,
    value: "14",
    title: "Total Taals",
    subtitle: "Across 5 Jaatis",
    color: "purple",
  },
  {
    icon: <FileText size={28} />,
    value: "116",
    title: "XML Files",
    subtitle: "100% Available",
    color: "orange",
  },
  {
    icon: <ShieldCheck size={28} />,
    value: "98%",
    title: "XML Validity",
    subtitle: "Quality Verified",
    color: "cyan",
  },
  {
    icon: <CalendarDays size={28} />,
    value: "1923",
    title: "Original Publication",
    subtitle: "102 Years Old",
    color: "red",
  },
];

export default function Dashboard() {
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

    </div>
  );
}