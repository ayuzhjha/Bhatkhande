import "./Navbar.css";
import { CircleQuestionMark } from 'lucide-react';
import { Info } from 'lucide-react';
import { Music } from "lucide-react";
import { Menu } from 'lucide-react';
import { Logs } from 'lucide-react';
import { useEffect, useState } from "react";

export default function Navbar() {

   const showMenu = () => {
      console.log("Menu Opened!");
    }
  
    const hideMenu = () => {
      console.log("Menu Closed ! ")
    }

  const [isOpen, setIsOpen] = useState(false);
  useEffect(()=>{
    if(isOpen){
      showMenu();
    }
    else{
      hideMenu();
    } 
  }, [isOpen])
  return (
    <header className="navbar">
      <div className="navbar-left">
          <div className="menu" onClick={() => setIsOpen(prev => !prev)}>
          {isOpen ? <Logs /> : <Menu />}</div>

        <h2>
          <Music />
          Bhatkhande Dataset Downloader
        </h2>
      </div>
      <div className="navbar-right">
        <button> <CircleQuestionMark /> Help </button>
        <button> <Info /> About</button>
      </div>
    </header>
  );
}

