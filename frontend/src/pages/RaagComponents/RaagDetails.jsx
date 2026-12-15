import { useNavigate } from "react-router-dom";
import { Typography } from "@mui/material";
import {
  Download,
  ChevronDown,
  ArrowRight,
  Grid3X3,
  Search,
  FileDown,
  FileSpreadsheet,
} from "lucide-react";
import "./RaagDetails.css";

const languageFonts = {
  "ome-bhatkhande-bangla": "OmeBhatkhandeBangla",
  "ome-bhatkhande-eng": "OmeBhatkhandeEnglish",
  "ome-bhatkhande-hindi": "OmeBhatkhandeHindi",
  "ome-bhatkhande-punjabi": "OmeBhatkhandePunjabi",
  "ome-swarlipi": "OmeSwaralipi",
};

function InfoRow({ label, value, notation = false }) {
  return (
    <div className="infoRow">
      <span>{label}</span>

      <strong className={notation ? "notationValue" : ""}>
        {value}
      </strong>
    </div>
  );
}

function NoteChart({ notes, notationFont }) {
  return (
    <div className="chart">
      <div className="chartYAxis">
        <span>100</span>
        <span>80</span>
        <span>60</span>
        <span>40</span>
        <span>20</span>
        <span>0</span>
      </div>

      <div className="bars">
        {notes.map((item, index) => (
          <div className="barItem" key={`${item.note}-${index}`}>
            <div className="barValue">{item.count ?? item.value}</div>

            <div
              className="bar"
              style={{ height: `${item.value}%` }}
            />

            <span
              className="barLabel"
              style={{
                fontFamily: `"${notationFont}", sans-serif`,
              }}
            >
              {item.note}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CompositionTable({ compositions, totalCompositions, onViewAll }) {
  return (
    <div className="compositionTable">
      <div className="tableHeader">
        <span>#</span>
        <span>Composition</span>
        <span>Taal</span>
        <span>Maatra</span>
        <span>Page No.</span>
      </div>

      {compositions.slice(0, 5).map((item, index) => (
        <div className="tableRow" key={item.name}>
          <span>{index + 1}</span>
          <span>{item.name}</span>
          <span>{item.taal}</span>
          <span>{item.maatra}</span>
          <span>{item.page}</span>
        </div>
      ))}

      <button type="button" className="viewAll" onClick={onViewAll}>
        View all {totalCompositions} compositions
        <ArrowRight size={15} />
      </button>
    </div>
  );
}

export default function RaagDetails({ raag, language }) {
  const navigate = useNavigate();

  if (!raag) return null;

  const compositions = raag.topCompositions || [];
  const notes = raag.notes || [];
  const totalCompositions = raag.compositionCount ?? compositions.length;

  const notationFont =
    languageFonts[language] || "OmeSwaralipi";

  const goToSearch = () => {
    navigate(`/search?raag=${encodeURIComponent(raag.name)}`);
  };

  return (
    <div
      className="detailsSection"
      style={{
        "--details-notation-font": notationFont,
      }}
    >
      {/* HEADER */}

      <div className="detailsHeader">
        <Typography className="detailsTitle">
          {raag.name}
        </Typography>

        <div className="detailsActions">
          <button className="downloadButton">
            <Download size={15} />
            Download Raag Data
            <ChevronDown size={14} />
          </button>
        </div>
      </div>

      {/* MAIN CONTENT */}

      <div className="detailsGrid">

        {/* RAAG INFORMATION */}

        <div className="infoPanel">
          <Typography className="panelTitle">
            Raag Information
          </Typography>

          <InfoRow label="Thaat" value={raag.thaat} />
          <InfoRow label="Jaati" value={raag.jaati} />
          <InfoRow
            label="Vadi"
            value={raag.vadi}
            notation
          />

          <InfoRow
            label="Samvadi"
            value={raag.samvadi}
            notation
          />

          <InfoRow label="Arohana" value={raag.arohan} notation />

          <InfoRow
            label="Avarohana"
            value={raag.avarohan}
            notation />

          <InfoRow
            label="Pakad"
            value={raag.pakad}
            notation
          />
          <InfoRow label="Notation System" value={raag.notation || "Bhatkhande"} />
          <InfoRow
            label="Total Compositions"
            value={totalCompositions}
          />
          <InfoRow label="Pages Range" value={raag.pages || "-"} />
          <InfoRow label="Year" value={raag.year || "1923"} />
        </div>

        {/* NOTE DISTRIBUTION */}

        <div className="chartPanel">
          <Typography className="panelTitle">
            Note Distribution
            <span> (Aggregate)</span>
          </Typography>

          <NoteChart
            notes={notes}
            notationFont={notationFont}
          />

          <Typography className="chartNote">
            Note: Counts are aggregated across all compositions of
            this raag.
          </Typography>
        </div>

        {/* COMPOSITIONS */}

        <div className="compositionPanel">
          <Typography className="panelTitle">
            Top 5 Compositions
            <span> (by Length)</span>
          </Typography>

          <CompositionTable
            compositions={compositions}
            totalCompositions={totalCompositions}
            onViewAll={goToSearch}
          />
        </div>
      </div>

      {/* EXPLORE */}

      <div className="exploreSection">
        <Typography className="exploreTitle">
          Explore This Raag
        </Typography>

        <div className="exploreGrid">

          <button type="button" className="exploreCard blue" onClick={goToSearch}>
            <span className="exploreIcon">
              <Grid3X3 size={17} />
            </span>

            <span>
              <strong>View All Compositions</strong>
              <small>
                Browse all {totalCompositions} compositions
              </small>
            </span>
          </button>

          <button type="button" className="exploreCard green" onClick={goToSearch}>
            <span className="exploreIcon">
              <Search size={17} />
            </span>

            <span>
              <strong>Search in This Raag</strong>
              <small>Advanced search</small>
            </span>
          </button>

          <button type="button" className="exploreCard purple" onClick={goToSearch}>
            <span className="exploreIcon">
              <FileDown size={17} />
            </span>

            <span>
              <strong>Download XML</strong>
              <small>
                Browse {totalCompositions} compositions
              </small>
            </span>
          </button>

          <button type="button" className="exploreCard orange" onClick={goToSearch}>
            <span className="exploreIcon">
              <FileSpreadsheet size={17} />
            </span>

            <span>
              <strong>Note Sequences (CSV)</strong>
              <small>Export from search</small>
            </span>
          </button>

        </div>
      </div>
    </div>
  );
}
