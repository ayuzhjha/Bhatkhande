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

// --- FAQ data - swap questions/answers with real content later ---
const FAQ_CATEGORIES = [
  {
    id: "general",
    name: "General",
    icon: HelpCircle,
    colorClass: "faq-cat-blue",
    questions: [
      "What is the Bhatkhande Dataset?",
      "Who created this dataset?",
      "What notation system is used?",
      "What is the source of the compositions?",
      "Is the dataset free to use?",
      "How many compositions are included?",
    ],
  },
  {
    id: "data",
    name: "Data & Content",
    icon: Layers,
    colorClass: "faq-cat-green",
    questions: [
      "Which raags are included in the dataset?",
      "What musical elements are annotated?",
      "Are the lyrics (bol) included?",
      "Are taals (rhythmic cycles) specified?",
      "Are all compositions in the same format?",
      "How are the compositions organized?",
    ],
  },
  {
    id: "technical",
    name: "Technical",
    icon: Code2,
    colorClass: "faq-cat-purple",
    questions: [
      "In what format is the dataset available?",
      "How is the XML file structured?",
      "What does each XML file represent?",
      "Which character encoding is used?",
      "How can I validate the XML files?",
      "What software/tools are recommended?",
    ],
  },
  {
    id: "usage",
    name: "Usage & Citation",
    icon: Quote,
    colorClass: "faq-cat-orange",
    questions: [
      "How should I cite the Bhatkhande Dataset?",
      "Can I use this dataset in commercial projects?",
      "Do I need to inform you if I use this dataset?",
      "Where can I find the citation in BibTeX format?",
    ],
  },
  {
    id: "license",
    name: "License",
    icon: ShieldCheck,
    colorClass: "faq-cat-teal",
    questions: [
      "Under which license is the dataset released?",
      "What are the terms of the license?",
      "What is required for attribution?",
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
      questions: cat.questions.filter((q) =>
        q.toLowerCase().includes(searchText.toLowerCase()),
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
          <button className="faq-contact-btn">
            <Mail size={16} />
            Contact Us
          </button>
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
                  {colA.map((q, i) => {
                    const key = `${cat.id}-${i}`;
                    const isOpen = openQuestion === key;
                    return (
                      <div key={key} className="faq-question-item">
                        <button
                          className="faq-question-btn"
                          onClick={() => toggleQuestion(key)}
                        >
                          <span>
                            {i + 1}. {q}
                          </span>
                          <ChevronDown
                            size={16}
                            className={`faq-chevron ${isOpen ? "faq-chevron-open" : ""}`}
                          />
                        </button>
                        {isOpen && (
                          <p className="faq-answer">Answer coming soon.</p>
                        )}
                      </div>
                    );
                  })}
                </div>
                <div className="faq-question-col">
                  {colB.map((q, i) => {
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
                            {num}. {q}
                          </span>
                          <ChevronDown
                            size={16}
                            className={`faq-chevron ${isOpen ? "faq-chevron-open" : ""}`}
                          />
                        </button>
                        {isOpen && (
                          <p className="faq-answer">Answer coming soon.</p>
                        )}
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