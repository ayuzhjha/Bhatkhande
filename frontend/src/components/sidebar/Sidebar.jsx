import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo">
        <h2>RAAG AI</h2>
      </div>

      <nav className="nav-menu">
        <a href="#" className="nav-item">
          Dashboard
        </a>

        <a href="#" className="nav-item">
          Search Compositions
        </a>

        <a href="#" className="nav-item">
          Browse Raag
        </a>

        <a href="#" className="nav-item">
          Dataset Statistics
        </a>

        <a href="#" className="nav-item active">
          Documentation
        </a>

        <a href="#" className="nav-item">
          About Dataset
        </a>
      </nav>

      <div className="summary-card">
        <h4>DATASET SUMMARY</h4>

        <div className="summary-row">
          <span>Total Compositions</span>
        </div>

        <h2 className="total">116</h2>

        <div className="raag-list">
          <div className="raag-item">
            <span className="raag-name blue">Bhairav</span>
            <span>42</span>
          </div>

          <div className="raag-item">
            <span className="raag-name pink">Todi</span>
            <span>39</span>
          </div>

          <div className="raag-item">
            <span className="raag-name orange">Poorvi</span>
            <span>35</span>
          </div>
        </div>

        <hr />

        <div className="source">
          <h5>Source</h5>
          <p>Kramik Pustak Malika</p>
          <p>Pt. Vishnu Narayan Bhatkhande</p>
        </div>

        <button className="github-btn">
          View on GitHub
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;