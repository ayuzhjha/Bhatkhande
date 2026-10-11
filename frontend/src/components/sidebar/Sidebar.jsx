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
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
              fill="currentColor" viewBox="0 0 24 24" >
              <path fillRule="evenodd" d="M12.026 2c-5.509 0-9.974 4.465-9.974 9.974 0 4.406 2.857 8.145 6.821 9.465.499.09.679-.217.679-.481 0-.237-.008-.865-.011-1.696-2.775.602-3.361-1.338-3.361-1.338-.452-1.152-1.107-1.459-1.107-1.459-.905-.619.069-.605.069-.605 1.002.07 1.527 1.028 1.527 1.028.89 1.524 2.336 1.084 2.902.829.091-.645.351-1.085.635-1.334-2.214-.251-4.542-1.107-4.542-4.93 0-1.087.389-1.979 1.024-2.675-.101-.253-.446-1.268.099-2.64 0 0 .837-.269 2.742 1.021a9.6 9.6 0 0 1 2.496-.336 9.6 9.6 0 0 1 2.496.336c1.906-1.291 2.742-1.021 2.742-1.021.545 1.372.203 2.387.099 2.64.64.696 1.024 1.587 1.024 2.675 0 3.833-2.33 4.675-4.552 4.922.355.308.675.916.675 1.846 0 1.334-.012 2.41-.012 2.737 0 .267.178.577.687.479C19.146 20.115 22 16.379 22 11.974 22 6.465 17.535 2 12.026 2" clipRule="evenodd" />
            </svg>
            View on GitHub
          </a>

        </div>
      </aside>
    </>
  );
}

