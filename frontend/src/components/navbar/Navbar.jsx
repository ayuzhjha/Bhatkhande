import "./Navbar.css";
import { CircleQuestionMark, Info, Music, Menu, Logs } from "lucide-react";
import { useEffect } from "react";

export default function Navbar({ isOpen, setIsOpen }) {
  const showMenu = () => {
    console.log("Menu Opened!");
  };

  const hideMenu = () => {
    console.log("Menu Closed!");
  };

  useEffect(() => {
    if (isOpen) {
      showMenu();
    } else {
      hideMenu();
    }
  }, [isOpen]);

  return (
    <header className="navbar">
      <div className="navbar-left">
        <div
          className="menu"
          onClick={() => setIsOpen((prev) => !prev)}
          role="button"
          aria-label="Toggle sidebar"
        >
          {isOpen ? <Logs /> : <Menu />}
        </div>

        <h2>
          <Music />
          Bhatkhande Dataset Downloader
        </h2>
      </div>
      <div className="navbar-right">
        <button>
          <CircleQuestionMark /> Help
        </button>
        <button>
          <Info /> About
        </button>
      </div>
    </header>
  );
}