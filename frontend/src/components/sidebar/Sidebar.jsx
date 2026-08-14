import "./Sidebar.css";
import { NavLink } from "react-router-dom";
import Navbar from "../navbar/Navbar";
import {
  LayoutDashboard,
  Search,
  Music4,
  ChartColumn,
  BookOpenText,
  Info
} from "lucide-react";

export default function Sidebar({ isOpen, setIsOpen }) {
  const menuItems = [
    { title: "Dashboard", icon: LayoutDashboard, path: "/" },
    { title: "Search Compositions", icon: Search, path: "/search" },
    { title: "Browse Raags", icon: Music4, path: "/raags" },
    { title: "Dataset Statistics", icon: ChartColumn, path: "/statistics" },
    { title: "Documentation", icon: BookOpenText, path: "/documentation" },
    { title: "About Dataset", icon: Info, path: "/about" },
  ];
  const raagData = [
    {
      name: "Bhairav",
      value: 42,
      color: "#2196f3",
    },
    {
      name: "Todi",
      value: 39,
      color: "#9c27b0",
    },
    {
      name: "Poorvi",
      value: 35,
      color: "#ff9800",
    },
  ];

  return (
    <>
      <Navbar isOpen={isOpen} setIsOpen={setIsOpen} />

      <aside className={`sidebar ${isOpen ? "" : "collapsed"}`}>
        <nav>
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  isActive ? "nav-item active" : "nav-item"
                }
                title={item.title}
              >
                <Icon size={20} />
                <span className="nav-label">{item.title}</span>
              </NavLink>
            );
          })}
        </nav>
         <div className="dataset-summary">

      <div className="dataset-summary-title">
        DATASET SUMMARY
      </div>

      <div className="dataset-total">
        <span>Total Compositions</span>
        <strong>116</strong>
      </div>

      <div className="dataset-raags">
        {raagData.map((raag) => (
          <div className="dataset-raag-row" key={raag.name}>
            <span
              className="dataset-raag-name"
              style={{ color: raag.color }}
            >
              {raag.name}
            </span>

            <span className="dataset-raag-value">
              {raag.value}
            </span>
          </div>
        ))}
      </div>

      <div className="dataset-divider" />

      <div className="dataset-source">
        <div className="dataset-source-title">
          Source
        </div>

        <div className="dataset-source-text">
          Krnnatik Pustak Mala
          <br />
          Pt. Vishnu Narayan Bhatkhande
        </div>
      </div>

      <a
        href="https://github.com/cmisra/Sangeet"
        target="_blank"
        rel="noopener noreferrer"
        className="dataset-github"
      >
        <span className="github-icon">◉</span>
        View on GitHub
      </a>

    </div>
      </aside>
    </>
  );
}

