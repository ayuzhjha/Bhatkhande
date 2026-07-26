import "./Navbar.css";
import { CircleQuestionMark } from 'lucide-react';
import { Info } from 'lucide-react';
import { Music } from "lucide-react";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-left">
        <h2><Music /> Bhatkhande Dataset Downloader</h2>
      </div>

      <div className="navbar-right">
        <button> <CircleQuestionMark /> Help </button>
        <button> <Info /> About</button>
      </div>
    </header>
  );
}

export default Navbar;