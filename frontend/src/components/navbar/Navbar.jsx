import "./Navbar.css";
import { Menu, Logs } from "lucide-react";
import { useEffect } from "react";

export default function Navbar({ isOpen, setIsOpen }) {
  const showMenu = () => {
    console.log("Menu Opened!");
  };

  const hideMenu = () => {
    console.log("Menu Closed!");
  };

  useEffect(() => {
    if (isOpen) showMenu();
    else hideMenu();
  }, [isOpen]);

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          className="menu"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle sidebar"
        >
          {isOpen ? <Logs size={24} /> : <Menu size={24} />}
        </button>

        <div className="logo-container">
          <img
            src="/logo2.png"
            alt="Bhatkhande Dataset Downloader"
            className="navbar-logo"
          />
        </div>
      </div>
    </header>
  );
}