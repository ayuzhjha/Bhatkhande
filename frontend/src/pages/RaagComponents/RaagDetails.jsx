//NEEDS TO BE FETCHED FROM DB

import { Typography, Divider } from "@mui/material";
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

const details = {
  Bhairav: {
    notation: "Bhatkhande",
    totalCompositions: 42,
    pages: "168 - 220",
    year: 1923,

    notes: [
      { note: "S", value: 92 },
      { note: "R", value: 86 },
      { note: "r", value: 74 },
      { note: "G", value: 90 },
      { note: "m", value: 61 },
      { note: "P", value: 89 },
      { note: "d", value: 71 },
      { note: "N", value: 66 },
      { note: "D", value: 77 },
      { note: "n", value: 58 },
      { note: "S'", value: 93 },
    ],

    compositions: [
      {
        name: "Bhairav-37-204.xml",
        taal: "Tritaal",
        maatra: 16,
        page: 204,
      },
      {
        name: "Bhairav-12-179.xml",
        taal: "Jhaptal",
        maatra: 14,
        page: 179,
      },
      {
        name: "Bhairav-8-174.xml",
        taal: "Ektaal",
        maatra: 12,
        page: 174,
      },
      {
        name: "Bhairav-21-189.xml",
        taal: "Rupak",
        maatra: 12,
        page: 189,
      },
      {
        name: "Bhairav-2-169.xml",
        taal: "Ektaal",
        maatra: 12,
        page: 169,
      },
    ],
  },

  Todi: {
    notation: "Bhatkhande",
    totalCompositions: 39,
    pages: "142 - 198",
    year: 1924,

    notes: [
      { note: "S", value: 88 },
      { note: "R", value: 72 },
      { note: "r", value: 81 },
      { note: "G", value: 64 },
      { note: "g", value: 94 },
      { note: "P", value: 70 },
      { note: "d", value: 86 },
      { note: "N", value: 76 },
      { note: "D", value: 68 },
      { note: "S'", value: 91 },
    ],

    compositions: [
      {
        name: "Todi-18-156.xml",
        taal: "Tritaal",
        maatra: 16,
        page: 156,
      },
      {
        name: "Todi-7-149.xml",
        taal: "Ektaal",
        maatra: 12,
        page: 149,
      },
      {
        name: "Todi-21-171.xml",
        taal: "Jhaptal",
        maatra: 14,
        page: 171,
      },
    ],
  },

  Poorvi: {
    notation: "Bhatkhande",
    totalCompositions: 35,
    pages: "120 - 165",
    year: 1925,

    notes: [
      { note: "S", value: 84 },
      { note: "R", value: 76 },
      { note: "r", value: 63 },
      { note: "G", value: 91 },
      { note: "M'", value: 87 },
      { note: "P", value: 69 },
      { note: "d", value: 79 },
      { note: "N", value: 88 },
      { note: "S'", value: 94 },
    ],

    compositions: [
      {
        name: "Poorvi-11-134.xml",
        taal: "Tritaal",
        maatra: 16,
        page: 134,
      },
      {
        name: "Poorvi-4-129.xml",
        taal: "Ektaal",
        maatra: 12,
        page: 129,
      },
    ],
  },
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
            <div className="barValue">{item.value}</div>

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

function CompositionTable({ compositions }) {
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

      <button className="viewAll">
        View all {compositions.length} compositions
        <ArrowRight size={15} />
      </button>
    </div>
  );
}

export default function RaagDetails({ raag, language }) {
  if (!raag) return null;

  const data = details[raag.name] || details.Bhairav;

  const notationFont =
    languageFonts[language] || "OmeSwaralipi";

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
          <InfoRow label="Notation System" value={data.notation} />
          <InfoRow
            label="Total Compositions"
            value={data.totalCompositions}
          />
          <InfoRow label="Pages Range" value={data.pages} />
          <InfoRow label="Year" value={data.year} />
        </div>

        {/* NOTE DISTRIBUTION */}

        <div className="chartPanel">
          <Typography className="panelTitle">
            Note Distribution
            <span> (Aggregate)</span>
          </Typography>

          <NoteChart
            notes={data.notes}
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
            compositions={data.compositions}
          />
        </div>
      </div>

      {/* EXPLORE */}

      <div className="exploreSection">
        <Typography className="exploreTitle">
          Explore This Raag
        </Typography>

        <div className="exploreGrid">

          <button className="exploreCard blue">
            <span className="exploreIcon">
              <Grid3X3 size={17} />
            </span>

            <span>
              <strong>View All Compositions</strong>
              <small>
                Browse all {data.totalCompositions} compositions
              </small>
            </span>
          </button>

          <button className="exploreCard green">
            <span className="exploreIcon">
              <Search size={17} />
            </span>

            <span>
              <strong>Search in This Raag</strong>
              <small>Advanced search</small>
            </span>
          </button>

          <button className="exploreCard purple">
            <span className="exploreIcon">
              <FileDown size={17} />
            </span>

            <span>
              <strong>Download All XML</strong>
              <small>
                ZIP of {data.totalCompositions} compositions
              </small>
            </span>
          </button>

          <button className="exploreCard orange">
            <span className="exploreIcon">
              <FileSpreadsheet size={17} />
            </span>

            <span>
              <strong>Note Sequences (CSV)</strong>
              <small>All compositions</small>
            </span>
          </button>

        </div>
      </div>
    </div>
  );
}