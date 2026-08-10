import React from "react";
import {
  CalendarMonth,
  Description,
  LibraryMusic,
  MenuBook,
  Notes,
  Source,
} from "@mui/icons-material";

import "./StatCards.css";

const cards = [
  {
    icon: <LibraryMusic />,
    label: "Total Compositions",
    value: "116",
    detail: "Across 3 Raags",
    color: "blue",
  },
  {
    icon: <MenuBook />,
    label: "Total Raags",
    value: "3",
    detail: "Bhairav, Todi, Poorvi",
    color: "green",
  },
  {
    icon: <Description />,
    label: "Total XML Files",
    value: "116",
    detail: "100% Available",
    color: "purple",
  },
  {
    icon: <Source />,
    label: "Page Range (Source)",
    value: "168 – 220",
    detail: "From Kramik Pustak Malika",
    color: "orange",
  },
  {
    icon: <Notes />,
    label: "Notation System",
    value: "Bhakthande",
    detail: "Hindustani Notation",
    color: "teal",
  },
  {
    icon: <CalendarMonth />,
    label: "Year of Publication",
    value: "1923",
    detail: "Original Publication",
    color: "blue",
  },
];

const StatCards = () => {
  return (
    <section className="statistics-cards">
      {cards.map((card) => (
        <article className="statistics-card" key={card.label}>
          <div className={`statistics-card-icon ${card.color}`}>
            {card.icon}
          </div>

          <div className="statistics-card-content">
            <span>{card.label}</span>
            <strong>{card.value}</strong>
            <small>{card.detail}</small>
          </div>
        </article>
      ))}
    </section>
  );
};

export default StatCards;