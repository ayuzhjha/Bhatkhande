import React from 'react';
import './Styles/Notation.css';

export default function NotationGuide() {
  return (
    <div className="notation-guide-wrapper">
      {/* 1. TOP METRICS CARDS */}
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
            <span className="deva-symbol">sR</span>
          </div>
          <div>
            <p className="metric-label">Encoding</p>
            <h4 className="metric-title">Ome Bhatkhande</h4>
            <p className="metric-sub">ASCII tokens + Swarlipi fonts</p>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon-box bg-purple">
            <NotesIcon />
          </div>
          <div>
            <p className="metric-label">Representation</p>
            <h4 className="metric-title">Swarlipi (Sargam)</h4>
            <p className="metric-sub">Notes, octaves and ornaments</p>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon-box bg-amber">
            <ClockIcon />
          </div>
          <div>
            <p className="metric-label">Structure</p>
            <h4 className="metric-title">LINE → ROW → COL</h4>
            <p className="metric-sub">Indexed notation grid</p>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon-box bg-cyan">
            <CalendarIcon />
          </div>
          <div>
            <p className="metric-label">Rhythmic Basis</p>
            <h4 className="metric-title">Taal (taals.xml)</h4>
            <p className="metric-sub">10 distinct taals (T001–T011)</p>
          </div>
        </div>
      </div>

      {/* 2. MAIN 3-COLUMN LAYOUT */}
      <div className="notation-main-grid">
        {/* COLUMN 1: SARGAM & ORNAMENTS */}
        <div className="column-stack">
          <div className="card-box">
            <h3 className="section-title">1. Sargam (Notes)</h3>
            <p className="section-subtitle">Ome Bhatkhande ASCII mapping for the 12 swaras used in the dataset.</p>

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
                  <tr><td className="font-mono bold">r</td><td>रे</td><td>Shuddha</td><td>Re (natural)</td></tr>
                  <tr><td className="font-mono bold">R</td><td>रे̱</td><td>Komal</td><td>Re (flat)</td></tr>
                  <tr><td className="font-mono bold">g</td><td>ग</td><td>Shuddha</td><td>Ga (natural)</td></tr>
                  <tr><td className="font-mono bold">G</td><td>ग̱</td><td>Komal</td><td>Ga (flat)</td></tr>
                  <tr><td className="font-mono bold">m</td><td>म</td><td>Shuddha</td><td>Ma (natural)</td></tr>
                  <tr><td className="font-mono bold">M</td><td>म́</td><td>Teevra</td><td>Ma (sharp)</td></tr>
                  <tr><td className="font-mono bold">p</td><td>प</td><td>Shuddha</td><td>Pa (natural)</td></tr>
                  <tr><td className="font-mono bold">d</td><td>ध</td><td>Shuddha</td><td>Dha (natural)</td></tr>
                  <tr><td className="font-mono bold">D</td><td>ध̱</td><td>Komal</td><td>Dha (flat)</td></tr>
                  <tr><td className="font-mono bold">n</td><td>नि</td><td>Shuddha</td><td>Ni (natural)</td></tr>
                  <tr><td className="font-mono bold">N</td><td>नि̱</td><td>Komal</td><td>Ni (flat)</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="card-box">
            <h3 className="section-title">4. Ornaments &amp; Special Tokens</h3>
            <p className="section-subtitle">Annotation markers appearing inside &lt;CONTENT&gt; elements.</p>

            <div className="table-responsive">
              <table className="notation-table">
                <thead>
                  <tr>
                    <th>Marker</th>
                    <th>Role</th>
                    <th>Description</th>
                    <th>Example</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="font-mono bold">&lt;sup&gt;</td><td>Kan / Grace</td><td>Grace note before main swara</td><td className="font-mono">&lt;sup&gt;s&lt;/sup&gt;R</td></tr>
                  <tr><td className="font-mono bold">( )</td><td>Parenthesized</td><td>Optional or passing note</td><td className="font-mono">m g (m)</td></tr>
                  <tr><td className="font-mono bold">@</td><td>Meend / Murki</td><td>Prefix ornament marker</td><td className="font-mono">@mg, @mR</td></tr>
                  <tr><td className="font-mono bold">#</td><td>Khatka / Accent</td><td>Prefix ornament marker</td><td className="font-mono">#m, #gm</td></tr>
                  <tr><td className="font-mono bold">!</td><td>Emphasis</td><td>Prefix phrase marker</td><td className="font-mono">!DD</td></tr>
                  <tr><td className="font-mono bold">$</td><td>Group Marker</td><td>Prefix phrase marker</td><td className="font-mono">$gMRg</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* COLUMN 2: OCTAVES | TAAL METADATA | GENERAL NOTES */}
        <div className="column-stack">
          <div className="card-box">
            <h3 className="section-title">2. Octave Indicators</h3>
            <p className="section-subtitle">Suffixes attached to swara symbols to indicate saptak.</p>

            <div className="table-responsive">
              <table className="notation-table">
                <thead>
                  <tr>
                    <th>Suffix</th>
                    <th>Meaning</th>
                    <th>Example</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="font-mono bold">u</td><td>Taar (Upper Octave)</td><td className="font-mono">su, Ru, gu, mu, pu</td></tr>
                  <tr><td className="font-mono bold">l</td><td>Mandra (Lower Octave)</td><td className="font-mono">sl, Dl, nl, nil</td></tr>
                  <tr><td className="font-mono">(none)</td><td>Madhya (Middle Octave)</td><td className="font-mono">s, R, g, m, p, D, n</td></tr>
                </tbody>
              </table>
            </div>

            <div className="info-banner blue">
              In <code>raags.xml</code> and <code>&lt;CONTENT&gt;</code>, octaves use lowercase suffixes (<code>u</code> / <code>l</code>), and grace notes may wrap inside <code>&lt;sup&gt;...&lt;/sup&gt;</code>.
            </div>
          </div>

          <div className="card-box">
            <h3 className="section-title">5. Taal Metadata (taals.xml)</h3>
            <p className="section-subtitle">Fields defining each rhythmic cycle linked via TAAL_REF.</p>

            <div className="table-responsive">
              <table className="notation-table">
                <thead>
                  <tr>
                    <th>Element</th>
                    <th>Meaning</th>
                    <th>Example</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="font-mono bold">BIBHAGA</td><td>Divisions</td><td>4 (Tritaal), 6 (Ektaal)</td></tr>
                  <tr><td className="font-mono bold">MAATRA</td><td>Total Beats</td><td>16, 12, 10, 14, 28</td></tr>
                  <tr><td className="font-mono bold">BEAT_PATTERN</td><td>Vibhaag Pattern</td><td className="font-mono">4-4-4-4, 2-3-2-3</td></tr>
                  <tr><td className="font-mono bold">TAALI_INDEX</td><td>Clap Beats (1-based)</td><td className="font-mono">1-5-13</td></tr>
                  <tr><td className="font-mono bold">KHALI_INDEX</td><td>Wave Beats (1-based)</td><td className="font-mono">9, 3-7</td></tr>
                </tbody>
              </table>
            </div>

            <div className="info-banner blue flex-center">
              <InfoIcon />
              <span>Each composition links to <code>taals.xml</code> through <code>&lt;TAAL_REF&gt;</code> (T001–T011).</span>
            </div>
          </div>

          <div className="card-box">
            <h3 className="section-title">8. General Notes</h3>
            <ul className="bullet-list">
              <li>Notation is read left to right across <code>&lt;COL&gt;</code> elements in each <code>&lt;ROW&gt;</code>.</li>
              <li>Each <code>&lt;CONTENT&gt;</code> cell typically holds one vibhaag (division) of beats.</li>
              <li>Sustains and held beats are marked using <code>-</code> (e.g. <code>n D - g</code>).</li>
              <li>Uppercase vs. lowercase letters distinguish Komal/Teevra from Shuddha swaras.</li>
            </ul>
          </div>
        </div>

        {/* COLUMN 3: DURATION/SUSTAINS | LAYOUT STRUCTURE | TAAL SUMMARY | TIP */}
        <div className="column-stack">
          <div className="card-box">
            <h3 className="section-title">3. Beat &amp; Sustain Conventions</h3>
            <p className="section-subtitle">How beats and sustained notes are written inside &lt;CONTENT&gt;.</p>

            <div className="table-responsive">
              <table className="notation-table">
                <thead>
                  <tr>
                    <th>Token</th>
                    <th>Description</th>
                    <th>Example</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="font-mono bold">-</td><td>Sustain / Held beat</td><td className="font-mono">n D - g</td></tr>
                  <tr><td className="font-mono bold">4 tokens</td><td>Tritaal vibhaag (4 beats)</td><td className="font-mono">R g R g</td></tr>
                  <tr><td className="font-mono bold">2 tokens</td><td>Ektaal / Choutaal vibhaag</td><td className="font-mono">g m</td></tr>
                  <tr><td className="font-mono bold">&lt;sup&gt;x&lt;/sup&gt;y</td><td>Kan attached to swara y</td><td className="font-mono">&lt;sup&gt;s&lt;/sup&gt;R</td></tr>
                </tbody>
              </table>
            </div>

            <div className="info-banner blue flex-center">
              <InfoIcon />
              <span>Beat grouping per column follows the <code>BEAT_PATTERN</code> of the referenced Taal.</span>
            </div>
          </div>

          <div className="card-box">
            <h3 className="section-title">6. Layout Structure</h3>
            <p className="section-subtitle">Hierarchical XML tags inside &lt;SHEET&gt;.</p>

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
                  <tr><td className="font-medium">Lines</td><td>Container for all sheet lines</td><td className="font-mono blue">&lt;LINES&gt;</td></tr>
                  <tr><td className="font-medium">Line</td><td>Notation line with @INDEX</td><td className="font-mono blue">&lt;LINE&gt;</td></tr>
                  <tr><td className="font-medium">Row</td><td>Row inside line with @INDEX</td><td className="font-mono blue">&lt;ROW&gt;</td></tr>
                  <tr><td className="font-medium">Col</td><td>Vibhaag cell with @INDEX</td><td className="font-mono blue">&lt;COL&gt;</td></tr>
                  <tr><td className="font-medium">Content</td><td>Swara / sustain / ornament tokens</td><td className="font-mono blue">&lt;CONTENT&gt;</td></tr>
                </tbody>
              </table>
            </div>

            {/* Layout Grid Example from Bhairav-001.xml */}
            <div className="layout-example-box">
              <div className="example-label">
                <span>Example (Bhairav-001.xml)</span>
                <span className="sub">(LINE → ROW → COL)</span>
              </div>
              <div className="example-table-container">
                <table className="example-grid">
                  <tbody>
                    <tr className="border-b">
                      <td className="row-tag">LINE 0<br/>ROW 0</td>
                      <td>R g R g</td><td>m p g m</td><td>n D - g</td><td>- m g R</td>
                    </tr>
                    <tr className="num-row border-b">
                      <td>COL</td><td>0</td><td>1</td><td>2</td><td>3</td>
                    </tr>
                    <tr>
                      <td className="row-tag">LINE 1<br/>ROW 1</td>
                      <td>g m p g</td><td>m n D -</td><td>Ru - su gu</td><td>- g - m</td>
                    </tr>
                    <tr className="num-row">
                      <td>COL</td><td>0</td><td>1</td><td>2</td><td>3</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="card-box">
            <h3 className="section-title">7. Taals in Dataset (taals.xml)</h3>

            <div className="table-responsive">
              <table className="notation-table">
                <thead>
                  <tr>
                    <th>Taal</th>
                    <th>Maatra</th>
                    <th>Beat Pattern</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="font-medium">Tritaal / Tilwara</td><td>16</td><td className="font-mono">4-4-4-4</td></tr>
                  <tr><td className="font-medium">Ektaal / Choutaal</td><td>12</td><td className="font-mono">2-2-2-2-2-2</td></tr>
                  <tr><td className="font-medium">Sultaal / Jhaaptaal</td><td>10</td><td className="font-mono">2-2-2-2-2 / 2-3-2-3</td></tr>
                  <tr><td className="font-medium">Dhamaar / Jhoomra / Ada Choutaal</td><td>14</td><td className="font-mono">3-2-2-3-4 / 3-4-3-4</td></tr>
                  <tr><td className="font-medium">Brahmataal</td><td>28</td><td className="font-mono">2×14</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="card-box tip-card">
            <div className="tip-header">
              <LightbulbIcon />
              <h4 className="tip-title">Tip</h4>
            </div>
            <p className="tip-text">
              Use the language switcher on the Search and Browse Raags pages to render these Ome Bhatkhande tokens in Bangla, English, Hindi, Punjabi, or Swarlipi fonts.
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
