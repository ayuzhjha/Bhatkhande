import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/sidebar/Sidebar";
import Navbar from "./components/navbar/Navbar";

import Dashboard from "./pages/Dashboard";
import Search from "./pages/Search";
import RaagSearch from "./pages/RaagSearch";
import Statistics from "./pages/Statistics";
import Documentation from "./pages/Documentation";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Sidebar />

      <div
        style={{
          marginLeft: "270px",
          padding: "30px",
        }}
      >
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