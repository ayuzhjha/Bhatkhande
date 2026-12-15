import React, { useState } from "react";
import "./Styles/Faq.css";

import {
  HelpCircle,
  Layers,
  Code2,
  Quote,
  ShieldCheck,
  Search,
  ChevronDown,
  Mail,
  Info,
} from "lucide-react";

const FAQ_CATEGORIES = [
  {
    id: "general",
    name: "General",
    icon: HelpCircle,
    colorClass: "faq-cat-blue",
    questions: [
      {
        q: "What is the Bhatkhande Dataset?",
        a: "It is a structured XML corpus of 116 Hindustani classical music compositions encoded in Bhatkhande swarlipi notation, organized into normalized composition files alongside raags.xml and taals.xml.",
      },
      {
        q: "Who created this dataset?",
        a: "The dataset was curated by Dr. Chandan Misra and Attreye Chakraborty at the Music Information & Computing Lab (MIC Lab), XIM University, based on works compiled by Pt. Vishnu Narayan Bhatkhande.",
      },
      {
        q: "What notation system is used?",
        a: "All compositions use the Bhatkhande notation system encoded in Ome Bhatkhande ASCII tokens (e.g. s, R, g, m, p, D, n) and can be rendered using Ome Bhatkhande Bangla, English, Hindi, Punjabi, or Swarlipi fonts.",
      },
      {
        q: "What is the source of the compositions?",
        a: "All 116 compositions are transcribed from Volume 2 (1923) of Kramik Pustak Malika (pages 168–486), with National Digital Library of India (NDL) reference links in each file's <ADDITIONAL> tag.",
      },
      {
        q: "Is the dataset free to use?",
        a: "Yes. The dataset is openly released under the Creative Commons Attribution 4.0 International (CC BY 4.0) license for academic, research, and educational use.",
      },
      {
        q: "How many compositions are included?",
        a: "There are 116 composition XML files in total: 42 in Raag Bhairav, 35 in Raag Poorvi, and 39 in Raag Todi.",
      },
    ],
  },
  {
    id: "data",
    name: "Data & Content",
    icon: Layers,
    colorClass: "faq-cat-green",
    questions: [
      {
        q: "Which raags are included in the dataset?",
        a: "The dataset covers three raags defined in raags.xml: Bhairav (R001, 42 compositions), Poorvi (R002, 35 compositions), and Todi (R003, 39 compositions).",
      },
      {
        q: "What musical elements are annotated?",
        a: "Each composition records swara sequences, octave suffixes (u for Taar, l for Mandra), beat sustains (-), grace notes (<sup>...</sup>), and ornament markers (@, #, !, $), plus Raag and Taal metadata via references.",
      },
      {
        q: "Are the lyrics (bol) included?",
        a: "No. This dataset focuses purely on symbolic melodic notation (swarlipi) inside <SHEET> and bibliographic/structural metadata; song lyrics (bol) are not stored.",
      },
      {
        q: "Are taals (rhythmic cycles) specified?",
        a: "Yes. Each composition specifies a <TAAL_REF> (T001–T011) pointing to taals.xml, covering 10 distinct taals: Tritaal, Ektaal, Choutaal, Sultaal, Jhaaptaal, Brahmataal, Dhamaar, Tilwara, Jhoomra, and Ada Choutaal.",
      },
      {
        q: "Are all compositions in the same format?",
        a: "Yes. Every file follows the same normalized <COMPOSITION id=\"...\"> XML schema with <INFO>, <CATEGORY>, <RAAG_REF>, <TAAL_REF>, <SHEET>, and <SOURCE_FILE>.",
      },
      {
        q: "How are the compositions organized?",
        a: "Inside dataset/compositions.zip, files are grouped into folders by raag (compositions/bhairav/, compositions/poorvi/, compositions/todi/) and named {Raag}-{Index}.xml (e.g. Bhairav-001.xml).",
      },
    ],
  },
  {
    id: "technical",
    name: "Technical",
    icon: Code2,
    colorClass: "faq-cat-purple",
    questions: [
      {
        q: "In what format is the dataset available?",
        a: "The dataset is stored in UTF-8 XML files: 116 individual composition files in compositions.zip plus two shared metadata files, raags.xml and taals.xml. Individual compositions can also be downloaded as XML or exported as CSV from the Search page.",
      },
      {
        q: "How is the XML file structured?",
        a: "Each composition has root <COMPOSITION id=\"...\"> containing <INFO>, <CATEGORY>, <RAAG_REF>, <TAAL_REF>, <SHEET> (with <TOTAL_LINES> and <LINES>/<LINE>/<ROW>/<COL>/<CONTENT>), and <SOURCE_FILE>.",
      },
      {
        q: "What does each XML file represent?",
        a: "Each XML file inside compositions.zip represents a single transcribed bandish/composition, while raags.xml and taals.xml store the normalized Raag and Taal definitions shared across compositions.",
      },
      {
        q: "Which character encoding is used?",
        a: "All XML files are encoded in UTF-8, using ASCII swara symbols from the Ome Bhatkhande encoding scheme inside <CONTENT>, <AROHANA>, <AVAROHANA>, and <PAKAD>.",
      },
      {
        q: "How can I validate the XML files?",
        a: "You can check any XML file against the dataset structure using the Schema Validation card in the XML Schema tab, or validate with standard XSD tools.",
      },
      {
        q: "What software/tools are recommended?",
        a: "BaseX (used by this application's backend for XQuery search), Python (xml.etree.ElementTree / lxml), or any XML/XSLT processor works directly with the dataset.",
      },
    ],
  },
  {
    id: "usage",
    name: "Usage & Citation",
    icon: Quote,
    colorClass: "faq-cat-orange",
    questions: [
      {
        q: "How should I cite the Bhatkhande Dataset?",
        a: "Please cite C. Misra & A. Chakraborty (2024), 'Bhatkhande Dataset: A Collection of Hindustani Music Compositions', MIC Lab, XIM University (see the License & Citation tab for ready-to-copy formats).",
      },
      {
        q: "Can I use this dataset in commercial projects?",
        a: "Yes, under CC BY 4.0 commercial use and adaptations are permitted as long as appropriate attribution is provided to the creators.",
      },
      {
        q: "Do I need to inform you if I use this dataset?",
        a: "Formal permission is not required under CC BY 4.0, though citing the dataset in publications or projects and notifying the maintainers at miclab@xim.edu.in is appreciated.",
      },
      {
        q: "Where can I find the citation in BibTeX format?",
        a: "Open the 'License & Citation' tab in Documentation and select the BibTeX tab in the 'How to Cite' card to copy the full BibTeX entry.",
      },
    ],
  },
  {
    id: "license",
    name: "License",
    icon: ShieldCheck,
    colorClass: "faq-cat-teal",
    questions: [
      {
        q: "Under which license is the dataset released?",
        a: "The dataset is released under the Creative Commons Attribution 4.0 International (CC BY 4.0) license.",
      },
      {
        q: "What are the terms of the license?",
        a: "You are free to share (copy and redistribute) and adapt (remix, transform, and build upon) the dataset for any purpose, provided you give proper attribution.",
      },
      {
        q: "What is required for attribution?",
        a: "Include the creators' names, dataset title, link to the source repository (https://github.com/cmisra/Sangeet), a link to the CC BY 4.0 license, and indicate if any modifications were made.",
      },
    ],
  },
];

function splitInTwo(arr) {
  const mid = Math.ceil(arr.length / 2);
  return [arr.slice(0, mid), arr.slice(mid)];
}

export default function Faq() {
  const [searchText, setSearchText] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [openQuestion, setOpenQuestion] = useState(null);

  const toggleQuestion = (key) =>
    setOpenQuestion((cur) => (cur === key ? null : key));

  const visibleCategories = FAQ_CATEGORIES.filter(
    (cat) => categoryFilter === "all" || categoryFilter === cat.id,
  )
    .map((cat) => ({
      ...cat,
      questions: cat.questions.filter(
        (item) =>
          item.q.toLowerCase().includes(searchText.toLowerCase()) ||
          item.a.toLowerCase().includes(searchText.toLowerCase()),
      ),
    }))
    .filter((cat) => cat.questions.length > 0);

  return (
    <div className="faq-layout">
      {/* Sidebar */}
      <div className="faq-sidebar">
        <h2 className="faq-sidebar-title">FAQ Categories</h2>
        <div className="faq-cat-list">
          <button
            className={`faq-cat-item ${categoryFilter === "all" ? "faq-cat-item-active" : ""}`}
            onClick={() => setCategoryFilter("all")}
          >
            <span className="faq-cat-icon faq-cat-blue">
              <HelpCircle size={16} />
            </span>
            <span className="faq-cat-name">All</span>
            <span className="faq-cat-count">
              {FAQ_CATEGORIES.reduce((sum, c) => sum + c.questions.length, 0)}
            </span>
          </button>
          {FAQ_CATEGORIES.map((cat) => {
            const CatIcon = cat.icon;
            return (
              <button
                key={cat.id}
                className={`faq-cat-item ${categoryFilter === cat.id ? "faq-cat-item-active" : ""}`}
                onClick={() => setCategoryFilter(cat.id)}
              >
                <span className={`faq-cat-icon ${cat.colorClass}`}>
                  <CatIcon size={16} />
                </span>
                <span className="faq-cat-name">{cat.name}</span>
                <span className="faq-cat-count">{cat.questions.length}</span>
              </button>
            );
          })}
        </div>

        <div className="faq-contact-card">
          <h3 className="faq-contact-title">Still have questions?</h3>
          <p className="faq-contact-text">
            If you cannot find the answer you are looking for, please contact
            the dataset maintainers.
          </p>
          <a href="mailto:miclab@xim.edu.in" className="faq-contact-btn">
            <Mail size={16} />
            Contact Us
          </a>
        </div>
      </div>

      {/* Main content */}
      <div className="faq-main">
        <div className="faq-toolbar">
          <div className="faq-search-wrap">
            <Search size={16} className="faq-search-icon" />
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search FAQs..."
              className="faq-search-input"
            />
          </div>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="faq-cat-select"
          >
            <option value="all">All Categories</option>
            {FAQ_CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {visibleCategories.length === 0 && (
          <p className="faq-empty-text">No questions match your search.</p>
        )}

        {visibleCategories.map((cat) => {
          const CatIcon = cat.icon;
          const [colA, colB] = splitInTwo(cat.questions);
          return (
            <div key={cat.id} className="faq-category-block">
              <h3 className={`faq-category-heading ${cat.colorClass}`}>
                <CatIcon size={16} />
                {cat.name}
              </h3>
              <div className="faq-question-grid">
                <div className="faq-question-col">
                  {colA.map((item, i) => {
                    const key = `${cat.id}-${i}`;
                    const isOpen = openQuestion === key;
                    return (
                      <div key={key} className="faq-question-item">
                        <button
                          className="faq-question-btn"
                          onClick={() => toggleQuestion(key)}
                        >
                          <span>
                            {i + 1}. {item.q}
                          </span>
                          <ChevronDown
                            size={16}
                            className={`faq-chevron ${isOpen ? "faq-chevron-open" : ""}`}
                          />
                        </button>
                        {isOpen && <p className="faq-answer">{item.a}</p>}
                      </div>
                    );
                  })}
                </div>
                <div className="faq-question-col">
                  {colB.map((item, i) => {
                    const num = colA.length + i + 1;
                    const key = `${cat.id}-${colA.length + i}`;
                    const isOpen = openQuestion === key;
                    return (
                      <div key={key} className="faq-question-item">
                        <button
                          className="faq-question-btn"
                          onClick={() => toggleQuestion(key)}
                        >
                          <span>
                            {num}. {item.q}
                          </span>
                          <ChevronDown
                            size={16}
                            className={`faq-chevron ${isOpen ? "faq-chevron-open" : ""}`}
                          />
                        </button>
                        {isOpen && <p className="faq-answer">{item.a}</p>}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}

        <div className="faq-footer-note">
          <Info size={16} />
          <span>
            If you have additional questions or need any clarifications, please
            reach out to us.
          </span>
        </div>
      </div>
    </div>
  );
}
