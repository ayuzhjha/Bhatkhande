import { useRef, useState, useEffect } from "react";
import { Box, Card, Typography, Chip, Stack, Divider } from "@mui/material";
import { ChevronLeft, ChevronRight, Eye, ArrowRight, Music2 } from "lucide-react";
import "./raagCards.css";

const raags = [
  {
    name: "Bhairav",
    thaat: "Bhairav",
    jaati: "Sampurna - Sampurna",
    arohan: "S r G M P d N S'",
    avarohan: "S' N d P M' g r S",
    vadi: "R",
    samvadi: "P",
    pakad: "r G M, P d N, S'",
    compositions: 42,
    accent: "#2D5F8A",
  },
  {
    name: "Todi",
    thaat: "Todi",
    jaati: "Sampurna - Sampurna",
    arohan: "S r g M' d N S'",
    avarohan: "S' N d M' g r S",
    vadi: "d",
    samvadi: "g",
    pakad: "g r S, r g M', d N d, P",
    compositions: 39,
    accent: "#5B3A9E",
  },
  {
    name: "Poorvi",
    thaat: "Poorvi",
    jaati: "Sampurna - Sampurna",
    arohan: "S r G M' d N S'",
    avarohan: "S' N d P M' G r S",
    vadi: "G",
    samvadi: "N",
    pakad: "G M' d, N d P, M' G",
    compositions: 35,
    accent: "#C77D2E",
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

function SwaraRow({ label, value }) {
  return (
    <div className="raag-card__swara-row">
      <Typography className="raag-card__swara-label">{label}:</Typography>
      <Typography className="raag-card__swara-value">{value}</Typography>
    </div>
  );
}

function raagCard({ raag }) {
  return (
    <Card
      elevation={0}
      className="raag-card"
      style={{ "--accent": raag.accent }}
    >
      {/* Header */}
      <div className="raag-card__header">
        <Typography className="raag-card__title">{raag.name}</Typography>
        <Chip
          size="small"
          label={`${raag.compositions} Compositions`}
          className="raag-card__chip"
        />
      </div>

      {/* Thaat / Jaati */}
      <div className="raag-card__meta">
        <Typography className="raag-card__meta-line">
          Thaat: <span className="raag-card__meta-value">{raag.thaat}</span>
        </Typography>
        <Typography className="raag-card__meta-line">
          Jaati: <span className="raag-card__meta-value">{raag.jaati}</span>
        </Typography>
      </div>

      <Divider className="raag-card__divider" />

      {/* Swara data */}
      <div className="raag-card__swara-block">
        <SwaraRow label="Arohna" value={raag.arohan} />
        <SwaraRow label="Avarohna" value={raag.avarohan} />
        <div className="raag-card__swara-cols">
          <div>
            <SwaraRow label="Vadi" value={raag.vadi} />
          </div>
          <div>
            <SwaraRow label="Samvadi" value={raag.samvadi} />
          </div>
        </div>
        <SwaraRow label="Pakad" value={raag.pakad} />
      </div>

      <Divider className="raag-card__divider" />

      {/* Footer */}
      <div className="raag-card__footer">
        <div className="raag-card__view-details">
          <Eye size={15} />
          <Typography className="raag-card__view-details-text">View Details</Typography>
        </div>
        <div className="raag-card__explore">
          <Typography className="raag-card__explore-text">
            Explore {raag.compositions}
          </Typography>
          <ArrowRight size={14} />
        </div>
      </div>
    </Card>
  );
}

function NavButton({ dir, onClick }) {
  const isRight = dir === "right";
  return (
    <div
      onClick={onClick}
      role="button"
      aria-label={isRight ? "Scroll right" : "Scroll left"}
      className={`raag-nav-button raag-nav-button--${dir}`}
    >
      {isRight ? (
        <ChevronRight size={18} color="#241D14" />
      ) : (
        <ChevronLeft size={18} color="#241D14" />
      )}
    </div>
  );
}

export default function raagCards({ items = raags }) {
  const trackRef = useRef(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const updateEdges = () => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  };

  useEffect(() => {
    updateEdges();
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateEdges, { passive: true });
    window.addEventListener("resize", updateEdges);
    return () => {
      el.removeEventListener("scroll", updateEdges);
      window.removeEventListener("resize", updateEdges);
    };
  }, []);

  const scrollByAmount = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.85), behavior: "smooth" });
  };

  return (
    <Box className="raag-section">
      <div className="raag-section__header">
        <Music2 size={18} color="#241D14" />
        <Typography className="raag-section__title">raags</Typography>
      </div>

      <div className="raag-track-wrapper">
        {!atStart && <div className="raag-edge-fade raag-edge-fade--left" />}
        {!atEnd && <div className="raag-edge-fade raag-edge-fade--right" />}

        <div ref={trackRef} className="raag-track">
          {items.map((raag) => (
            <raagCard key={raag.name} raag={raag} />
          ))}
        </div>

        {!atStart && <NavButton dir="left" onClick={() => scrollByAmount(-1)} />}
        {!atEnd && <NavButton dir="right" onClick={() => scrollByAmount(1)} />}
      </div>
    </Box>
  );
}