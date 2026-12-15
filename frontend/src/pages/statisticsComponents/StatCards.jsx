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

const StatCards = ({ overview }) => {
  const cards = [
    {
      icon: <LibraryMusic />,
      label: "Total Compositions",
      value: overview.totalCompositions,
      detail: `Across ${overview.totalRaags} Raags`,
      color: "blue",
    },
    {
      icon: <MenuBook />,
      label: "Total Raags",
      value: overview.totalRaags,
      detail: (overview.raagNames || []).join(", "),
      color: "green",
    },
    {
      icon: <Description />,
      label: "Total XML Files",
      value: overview.totalXMLFiles,
      detail: `${overview.totalCompositions} compositions + lookups`,
      color: "purple",
    },
    {
      icon: <Source />,
      label: "Page Range (Source)",
      value: `${overview.minPage} – ${overview.maxPage}`,
      detail: "From Kramik Pustak Malika",
      color: "orange",
    },
    {
      icon: <Notes />,
      label: "Notation System",
      value: overview.notationSystem,
      detail: "Hindustani Notation",
      color: "teal",
    },
    {
      icon: <CalendarMonth />,
      label: "Year of Publication",
      value: overview.publicationYear,
      detail: "Original Publication",
      color: "blue",
    },
  ];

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
