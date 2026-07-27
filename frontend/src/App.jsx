import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/sidebar/Sidebar";

import Dashboard from "./pages/Dashboard";
import Search from "./pages/Search";
import RaagSearch from "./pages/RaagSearch";
import Statistics from "./pages/Statistics";
import Documentation from "./pages/Documentation";

function App() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <BrowserRouter>
      <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />

      <div className={`main-content ${isOpen ? "" : "collapsed"}`}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/search" element={<Search />} />
          <Route path="/raags" element={<RaagSearch />} />
          <Route path="/statistics" element={<Statistics />} />
          <Route path="/documentation" element={<Documentation />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

