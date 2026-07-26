import "./Sidebar.css";
import { NavLink } from "react-router-dom";
import Navbar from "../navbar/Navbar";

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
   </>
  );
}