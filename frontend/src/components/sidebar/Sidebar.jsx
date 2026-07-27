import "./Sidebar.css";
import { NavLink } from "react-router-dom";
import Navbar from "../navbar/Navbar";
import {
  LayoutDashboard,
  Search,
  Music4,
  ChartColumn,
  BookOpenText,
} from "lucide-react";

export default function Sidebar({ isOpen, setIsOpen }) {
  const menuItems = [
    { title: "Dashboard", icon: LayoutDashboard, path: "/" },
    { title: "Search Compositions", icon: Search, path: "/search" },
    { title: "Browse Raags", icon: Music4, path: "/raags" },
    { title: "Dataset Statistics", icon: ChartColumn, path: "/statistics" },
    { title: "Documentation", icon: BookOpenText, path: "/documentation" },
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
      </aside>
    </>
  );
}

