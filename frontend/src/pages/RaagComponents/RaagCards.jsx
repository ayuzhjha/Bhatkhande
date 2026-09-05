import { useRef } from "react";
import { Box, Card, Typography, Chip, Divider } from "@mui/material";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  ArrowRight,
  MousePointerClick
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import "./RaagCards.css";
import RaagDetails from "./RaagDetails";
import { useEffect, useState } from "react";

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
            label={`${raag.compositionCount} Compositions`}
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
            <MousePointerClick size={22} />
            <span>View Details</span>
          </div>

          <div className="explore">
            <button
              className="explore"
              onClick={(event) => {
                event.stopPropagation();
                navigate(`/search?raag=${encodeURIComponent(raag.name)}`);
              }}
            >
              <span>Explore {raag.compositionCount}</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
}

export default function RaagCards() {
  const navigate = useNavigate();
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

  const [raags, setRaags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const scroll = (direction) => {
    trackRef.current?.scrollBy({
      left: direction * 450,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    fetch("http://localhost:5000/api/raags")
      .then(response => {
        if (!response.ok) {
          throw new Error("Failed to fetch raags");
        }

        return response.json();
      })
      .then(data => {
        setRaags(data);
      })
      .catch(error => {
        console.error(error);
        setError(error.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div>Loading raags...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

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
          {raags.map((raag, index) => (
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
        <RaagDetails raag={raags[selectedRaag]} />
      )}
    </Box>
  );
}