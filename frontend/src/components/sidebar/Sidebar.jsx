import "./Sidebar.css";
import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Search,
  Music4,
  ChartColumn,
  BookOpenText,
  Menu,
  X,
} from "lucide-react";

import { useState } from "react";

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  const menuItems = [
    {
      title: "Dashboard",
      icon: LayoutDashboard,
      path: "/",
    },
    {
      title: "Search Compositions",
      icon: Search,
      path: "/search",
    },
    {
      title: "Browse Raags",
      icon: Music4,
      path: "/raags",
    },
    {
      title: "Dataset Statistics",
      icon: ChartColumn,
      path: "/statistics",
    },
    {
      title: "Documentation",
      icon: BookOpenText,
      path: "/documentation",
    },
  ];

  return (
    <>
      <button className="menu-btn" onClick={() => setOpen(!open)}>
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>

      <aside className={`sidebar ${open ? "open" : ""}`}>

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
                onClick={() => setOpen(false)}
              >
                <Icon size={20} />
                <span>{item.title}</span>
              </NavLink>
            );
          })}
        </nav>
      </aside>

      {open && (
        <div
          className="sidebar-overlay"
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
}