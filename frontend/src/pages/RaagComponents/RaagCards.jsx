import { useRef, useState } from "react";
import { Box, Card, Typography, Chip, Divider } from "@mui/material";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  ArrowRight,
} from "lucide-react";

import "./RaagCards.css";
import RaagDetails from "./RaagDetails";

const raags = [
  {
    name: "Bhairav",
    thaat: "Bhairav",
    jaati: "Sampurna - Sampurna",
    arohan: "S r G m P d N S'",
    avarohan: "S' N d P m G r S",
    vadi: "D",
    samvadi: "R",
    pakad: "r G m, P d N d P, m G r S",
    compositions: 42,
    accent: "#2D5F8A",
  },
  {
    name: "Todi",
    thaat: "Todi",
    jaati: "Sampurna - Sampurna",
    arohan: "S r g M' d N S'",
    avarohan: "S' N d P M' g r S",
    vadi: "d",
    samvadi: "g",
    pakad: "g r S, r g M' d, N d P, M' g r S",
    compositions: 39,
    accent: "#6B3FA0",
  },
  {
    name: "Poorvi",
    thaat: "Poorvi",
    jaati: "Sampurna - Sampurna",
    arohan: "S r G M' P d N S'",
    avarohan: "S' N d P M' G r S",
    vadi: "d",
    samvadi: "G",
    pakad: "G M' d N d P, M' G r S",
    compositions: 35,
    accent: "#D89024",
  },
  {
    name: "Yaman",
    thaat: "Kalyan",
    jaati: "Sampurna - Sampurna",
    arohan: "N R G M' P D N S'",
    avarohan: "S' N D P M' G R S",
    vadi: "G",
    samvadi: "N",
    pakad: "N R G, M' D N, R S",
    compositions: 51,
    accent: "#3F7D5C",
  },
  {
    name: "Bageshri",
    thaat: "Kafi",
    jaati: "Audav - Sampurna",
    arohan: "S g M D N S'",
    avarohan: "S' N D M g R S",
    vadi: "M",
    samvadi: "S",
    pakad: "M D N, D M g, R S",
    compositions: 28,
    accent: "#A14E67",
  },
];

function Swara({ label, value }) {
  return (
    <div className="swara">
      <Typography className="label">{label}</Typography>
      <Typography className="value">{value}</Typography>
    </div>
  );
}

function RaagCard({ raag, index, selected, onSelect }) {
  const handleClick = () => {
    onSelect(selected ? null : index);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleClick();
    }
  };

  return (
    <div
      className={`card ${selected ? "selected" : ""}`}
      style={{ "--accent": raag.accent }}
      role="radio"
      aria-checked={selected}
      tabIndex={0}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
    >
      <Card elevation={0} className="cardContent">
        <div className="cardHeader">
          <Typography className="cardTitle">
            {raag.name}
          </Typography>

          <Chip
            size="small"
            label={`${raag.compositions} Compositions`}
            className="chip"
          />
        </div>

        <div className="meta">
          <Typography>
            <b>Thaat:</b> {raag.thaat}
          </Typography>

          <Typography>
            <b>Jaati:</b> {raag.jaati}
          </Typography>
        </div>

        <Divider />

        <div className="swaraList">
          <Swara label="Arohan" value={raag.arohan} />
          <Swara label="Avarohan" value={raag.avarohan} />

          <div className="twoColumns">
            <Swara label="Vadi" value={raag.vadi} />
            <Swara label="Samvadi" value={raag.samvadi} />
          </div>

          <Swara label="Pakad" value={raag.pakad} />
        </div>

        <Divider />

        <div className="footer">
          <div className="details">
            <Eye size={15} />
            <span>View Details</span>
          </div>

          <div className="explore">
            <span>Explore {raag.compositions}</span>
            <ArrowRight size={15} />
          </div>
        </div>
      </Card>
    </div>
  );
}

export default function RaagCards({ items = raags }) {
  const trackRef = useRef(null);

  const [selectedRaag, setSelectedRaag] = useState(null);

  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const checkScroll = () => {
    const track = trackRef.current;

    if (!track) return;

    setAtStart(track.scrollLeft <= 5);
    setAtEnd(
      track.scrollLeft + track.clientWidth >= track.scrollWidth - 5
    );
  };

  const scroll = (direction) => {
    trackRef.current?.scrollBy({
      left: direction * 450,
      behavior: "smooth",
    });
  };

  return (
    <Box className="section">
      <div className="slider">
        {!atStart && (
          <button
            className="navButton left"
            onClick={() => scroll(-1)}
            aria-label="Previous raags"
          >
            <ChevronLeft size={18} />
          </button>
        )}

        <div
          ref={trackRef}
          className="track"
          onScroll={checkScroll}
          role="radiogroup"
          aria-label="Select a raag"
        >
          {items.map((raag, index) => (
            <RaagCard
              key={`${raag.name}-${index}`}
              raag={raag}
              index={index}
              selected={selectedRaag === index}
              onSelect={setSelectedRaag}
            />
          ))}
        </div>

        {!atEnd && (
          <button
            className="navButton right"
            onClick={() => scroll(1)}
            aria-label="Next raags"
          >
            <ChevronRight size={18} />
          </button>
        )}
      </div>

      {selectedRaag !== null && (
        <RaagDetails raag={items[selectedRaag]} />
      )}
    </Box>
  );
}