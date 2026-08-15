import React from 'react';
import './Styles/Notation.css';

export default function NotationGuide() {
  return (
    <div className="notation-guide-wrapper">
      {/* 1. TOP METRICS / HIGHLIGHT CARDS (5 Cards across 100% width) */}
      <div className="notation-metrics-grid">
        <div className="metric-card">
          <div className="metric-icon-box bg-blue">
            <ClefIcon />
          </div>
          <div>
            <p className="metric-label">Notation System</p>
            <h4 className="metric-title">Bhatkhande</h4>
            <p className="metric-sub">Hindustani sangeet notation</p>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon-box bg-emerald">
            <span className="deva-symbol">S.</span>
          </div>
          <div>
            <p className="metric-label">Script</p>
            <h4 className="metric-title">Devanagari</h4>
            <p className="metric-sub">With special symbols</p>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon-box bg-purple">
            <NotesIcon />
          </div>
          <div>
            <p className="metric-label">Representation</p>
            <h4 className="metric-title">Swarlipi (Sargam)</h4>
            <p className="metric-sub">Notes, rhythm and ornaments</p>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon-box bg-amber">
            <ClockIcon />
          </div>
          <div>
            <p className="metric-label">Structure</p>
            <h4 className="metric-title">Line → Row → Column</h4>
            <p className="metric-sub">Organized notation grid</p>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon-box bg-cyan">
            <CalendarIcon />
          </div>
          <div>
            <p className="metric-label">Rhythmic Basis</p>
            <h4 className="metric-title">Taal (Maatra Based)</h4>
            <p className="metric-sub">Time cycle organization</p>
          </div>
        </div>
      </div>

      {/* 2. MAIN 3-COLUMN LAYOUT FILLING 100% PAGE WIDTH */}
      <div className="notation-main-grid">
        {/* COLUMN 1: 1. SARGAM (NOTES) & 4. ORNAMENTS */}
        <div className="column-stack">
          {/* 1. SARGAM (NOTES) */}
          <div className="card-box">
            <h3 className="section-title">1. Sargam (Notes)</h3>
            <p className="section-subtitle">The 12 swaras (notes) used in the notation system.</p>

            <div className="table-responsive">
              <table className="notation-table">
                <thead>
                  <tr>
                    <th>Symbol</th>
                    <th>Hindi</th>
                    <th>Type</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="font-mono bold">s</td><td>स</td><td>Shuddha</td><td>Sa (tonic)</td></tr>
                  <tr><td className="font-mono bold">R</td><td>रे</td><td>Shuddha</td><td>Re (natural)</td></tr>
                  <tr><td className="font-mono bold">r</td><td>रे̱</td><td>Komal</td><td>Re (flat)</td></tr>
                  <tr><td className="font-mono bold">G</td><td>ग</td><td>Shuddha</td><td>Ga (natural)</td></tr>
                  <tr><td className="font-mono bold">g</td><td>ग̱</td><td>Komal</td><td>Ga (flat)</td></tr>
                  <tr><td className="font-mono bold">M</td><td>म</td><td>Shuddha</td><td>Ma (natural)</td></tr>
                  <tr><td className="font-mono bold">m</td><td>म́</td><td>Teevra</td><td>Ma (sharp)</td></tr>
                  <tr><td className="font-mono bold">P</td><td>प</td><td>Shuddha</td><td>Pa (natural)</td></tr>
                  <tr><td className="font-mono bold">D</td><td>ध</td><td>Shuddha</td><td>Dha (natural)</td></tr>
                  <tr><td className="font-mono bold">d</td><td>ध̱</td><td>Komal</td><td>Dha (flat)</td></tr>
                  <tr><td className="font-mono bold">N</td><td>नि</td><td>Shuddha</td><td>Ni (natural)</td></tr>
                  <tr><td className="font-mono bold">n</td><td>नि̱</td><td>Komal</td><td>Ni (flat)</td></tr>
                  <tr><td className="font-mono bold">S'</td><td>स'</td><td>Shuddha</td><td>Sa (upper octave)</td></tr>
                  <tr><td className="font-mono bold">S.</td><td>स.</td><td>Shuddha</td><td>Sa (lower octave)</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 4. ORNAMENTS (ALANKAR) */}
          <div className="card-box">
            <h3 className="section-title">4. Ornaments (Alankar)</h3>
            <p className="section-subtitle">Common ornaments and their symbols.</p>

            <div className="table-responsive">
              <table className="notation-table">
                <thead>
                  <tr>
                    <th>Symbol</th>
                    <th>Ornament</th>
                    <th>Description</th>
                    <th>Example</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="font-mono bold">~</td><td>Meend</td><td>Glide from one note to another</td><td className="font-mono">g ~</td></tr>
                  <tr><td className="font-mono bold">~</td><td>Kaan</td><td>Grace note (before main note)</td><td className="font-mono">(g)R</td></tr>
                  <tr><td className="font-mono bold">&gt;</td><td>Gamak</td><td>Fast oscillation</td><td className="font-mono">G&gt;gG</td></tr>
                  <tr><td className="font-mono bold">8</td><td>Andolan</td><td>Slow oscillation</td><td className="font-mono">m~</td></tr>
                  <tr><td className="font-mono bold">•</td><td>Sparsh</td><td>Touch note (very short)</td><td className="font-mono">g•R</td></tr>
                  <tr><td className="font-mono bold">-</td><td>Tihai</td><td>Phrase repeated thrice</td><td className="font-mono">PDN|PDN</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* COLUMN 2: 2. OCTAVE INDICATORS | 5. RHYTHM & TAAL | 8. GENERAL NOTES */}
        <div className="column-stack">
          {/* 2. OCTAVE INDICATORS */}
          <div className="card-box">
            <h3 className="section-title">2. Octave Indicators</h3>
            <p className="section-subtitle">Used to indicate the octave of the note.</p>

            <div className="table-responsive">
              <table className="notation-table">
                <thead>
                  <tr>
                    <th>Symbol</th>
                    <th>Meaning</th>
                    <th>Example</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="font-mono">(u)</td><td>Taar (Upper Octave)</td><td className="font-mono">R(u) G(u) M(u)</td></tr>
                  <tr><td className="font-mono">(l)</td><td>Mandra (Lower Octave)</td><td className="font-mono">r(l) g(l) m(l)</td></tr>
                  <tr><td className="font-mono">( )</td><td>Middle Octave (Default)</td><td className="font-mono">S R G M P ...</td></tr>
                </tbody>
              </table>
            </div>

            <div className="info-banner blue">
              In the dataset XML, these may appear as 'u', 'l' or <code>&lt;sup&gt; ... &lt;/sup&gt;</code> around the note symbol.
            </div>
          </div>

          {/* 5. RHYTHM & TAAL NOTATION */}
          <div className="card-box">
            <h3 className="section-title">5. Rhythm & Taal Notation</h3>
            <p className="section-subtitle">Symbols used for taal representation.</p>

            <div className="table-responsive">
              <table className="notation-table">
                <thead>
                  <tr>
                    <th>Symbol</th>
                    <th>Meaning</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="font-mono bold">X</td><td>Tali</td><td>Clap (stressed beat)</td></tr>
                  <tr><td className="font-mono bold">0</td><td>Khali</td><td>Wave (unstressed beat)</td></tr>
                  <tr><td className="font-mono bold">|</td><td>Vibhag Divider</td><td>Division in the taal</td></tr>
                  <tr><td className="font-mono bold">||</td><td>Sam</td><td>First beat of the cycle</td></tr>
                  <tr><td className="font-mono">1,2,3...</td><td>Matra Numbers</td><td>Beat counting within vibhag</td></tr>
                </tbody>
              </table>
            </div>

            <div className="info-banner blue flex-center">
              <InfoIcon />
              <span>Taal details are provided in the TAAL section of each composition XML.</span>
            </div>
          </div>

          {/* 8. GENERAL NOTES */}
          <div className="card-box">
            <h3 className="section-title">8. General Notes</h3>
            <ul className="bullet-list">
              <li>Notation is read from left to right.</li>
              <li>Upper row of a line is usually the sthaayi (main part), lower row is antara.</li>
              <li>Octave, duration and ornaments together define the exact rendering.</li>
              <li>Always refer to TAAL section for correct rhythmic interpretation.</li>
            </ul>
          </div>
        </div>

        {/* COLUMN 3: 3. NOTE DURATION | 6. LAYOUT STRUCTURE | 7. RESTS | TIP */}
        <div className="column-stack">
          {/* 3. NOTE DURATION */}
          <div className="card-box">
            <h3 className="section-title">3. Note Duration (Matra)</h3>
            <p className="section-subtitle">Vertical position or symbol placement indicates duration.</p>

            <div className="table-responsive">
              <table className="notation-table">
                <thead>
                  <tr>
                    <th>Symbol</th>
                    <th>Description</th>
                    <th>Matra Value</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="font-mono bold">—</td><td>Poorna (Full)</td><td className="font-semibold">4</td></tr>
                  <tr><td className="font-mono bold">|</td><td>Ardha (Half)</td><td className="font-semibold">2</td></tr>
                  <tr><td className="font-mono bold">•</td><td>Teevra (Quarter)</td><td className="font-semibold">1</td></tr>
                  <tr><td className="font-mono bold">o</td><td>Laghu / Eighth</td><td className="font-semibold">1/2</td></tr>
                  <tr><td className="font-mono bold">oo</td><td>Sixteenth</td><td className="font-semibold">1/4</td></tr>
                </tbody>
              </table>
            </div>

            <div className="info-banner blue flex-center">
              <InfoIcon />
              <span>Duration is also determined by the taali/khali structure and position in the line.</span>
            </div>
          </div>

          {/* 6. LAYOUT STRUCTURE */}
          <div className="card-box">
            <h3 className="section-title">6. Layout Structure</h3>
            <p className="section-subtitle">How notation is written on the page.</p>

            <div className="table-responsive">
              <table className="notation-table">
                <thead>
                  <tr>
                    <th>Level</th>
                    <th>Description</th>
                    <th>XML Tag</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="font-medium">Line</td><td>A horizontal line in notation</td><td className="font-mono blue">&lt;LINE&gt;</td></tr>
                  <tr><td className="font-medium">Row</td><td>A row within a line (time flow)</td><td className="font-mono blue">&lt;ROW&gt;</td></tr>
                  <tr><td className="font-medium">Column</td><td>A position in the row (beat slot)</td><td className="font-mono blue">&lt;COLUMN&gt;</td></tr>
                  <tr><td className="font-medium">Content</td><td>Note / Rest / Ornament</td><td className="font-mono blue">&lt;CONTENT&gt;</td></tr>
                </tbody>
              </table>
            </div>

            {/* Layout Grid Example */}
            <div className="layout-example-box">
              <div className="example-label">
                <span>Example</span>
                <span className="sub">(Line → Row → Column)</span>
              </div>
              <div className="example-table-container">
                <table className="example-grid">
                  <tbody>
                    <tr className="border-b">
                      <td className="row-tag">LINE 1<br/>ROW 1</td>
                      <td>स</td><td>रे</td><td>ग</td><td>म</td><td>प</td><td>ध</td><td>नि</td><td>स'</td>
                    </tr>
                    <tr className="num-row border-b">
                      <td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td>
                    </tr>
                    <tr>
                      <td className="row-tag">ROW 2</td>
                      <td>स'</td><td>नि</td><td>ध</td><td>प</td><td>म</td><td>ग</td><td>रे</td><td>स</td>
                    </tr>
                    <tr className="num-row">
                      <td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* 7. RESTS (VIRAM) */}
          <div className="card-box">
            <h3 className="section-title">7. Rests (Viram)</h3>

            <div className="table-responsive">
              <table className="notation-table">
                <thead>
                  <tr>
                    <th>Symbol</th>
                    <th>Meaning</th>
                    <th>Duration</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="font-mono bold">—</td><td>Full Rest</td><td>4 Matras</td></tr>
                  <tr><td className="font-mono bold">|</td><td>Half Rest</td><td>2 Matras</td></tr>
                  <tr><td className="font-mono bold">•</td><td>Quarter Rest</td><td>1 Matra</td></tr>
                  <tr><td className="font-mono bold">o</td><td>Eighth Rest</td><td>1/2 Matra</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* TIP CARD */}
          <div className="card-box tip-card">
            <div className="tip-header">
              <LightbulbIcon />
              <h4 className="tip-title">Tip</h4>
            </div>
            <p className="tip-text">
              For the most accurate understanding, refer to the original <strong>"Kramik Pustak Malika"</strong> by Pt. Vishnu Narayan Bhatkhande.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================= SVG ICONS ================= */

const ClefIcon = () => (
  <svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12 0c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z" />
  </svg>
);

const NotesIcon = () => (
  <svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17V5l12-2v12M9 17c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12 0c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z" />
  </svg>
);

const ClockIcon = () => (
  <svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const CalendarIcon = () => (
  <svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const InfoIcon = () => (
  <svg className="icon sm flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const LightbulbIcon = () => (
  <svg className="icon lg text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3a7 7 0 00-7 7c0 2.38 1.157 4.49 2.946 5.806M12 3a7 7 0 017 7c0 2.38-1.157 4.49-2.946 5.806M12 21h0" />
  </svg>
);