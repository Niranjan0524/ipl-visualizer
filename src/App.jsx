import { useState } from 'react';
import { useCSV } from './hooks/useCSV';
import {
  ScoreHistogram, PowerplayScatter, WinLossBar, WicketsBox,
  DeathRunsScatter, SixesFoursScatter, RunRateHistogram,
  ScoreVsVenueAvg, WinRateScatter
} from './components/Charts2D';
import {
  Scatter3D_PowerplayDeathScore, Scatter3D_SixesFoursDots,
  Scatter3D_NoisyRunrates, Scatter3D_EconomyWinRate
} from './components/Charts3D';
import OLAPDashboard from './components/OLAPDashboard';
import './App.css';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: '2d-matches', label: '2D — Match Data' },
  { id: '2d-noisy', label: '2D — Noisy Data' },
  { id: '3d-matches', label: '3D — Match Data' },
  { id: '3d-noisy', label: '3D — Noisy Data' },
  { id: 'olap', label: '🧊 OLAP Operations' },
];

function StatCard({ label, value, color }) {
  return (
    <div className="stat-card" style={{ borderTopColor: color }}>
      <div className="stat-value" style={{ color }}>{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

function LoadingSpinner() {
  return (
    <div className="loading-container">
      <div className="spinner" />
      <p>Loading data...</p>
    </div>
  );
}

function ChartWrapper({ title, description, children }) {
  return (
    <div className="chart-wrapper">
      <div className="chart-header">
        <h3>{title}</h3>
        {description && <p className="chart-desc">{description}</p>}
      </div>
      <div className="chart-body">{children}</div>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const { data: matchData, loading: mLoading } = useCSV('/matches.csv');
  const { data: noisyData, loading: nLoading } = useCSV('/noisy_match.csv');

  const loading = mLoading || nLoading;

  const totalMatches = matchData.length;
  const chasingWins = matchData.filter((d) => d.label === 1).length;
  const defendingWins = matchData.filter((d) => d.label === 0).length;
  const avgScore = matchData.length
    ? Math.round(matchData.reduce((s, d) => s + (d.first_innings_score || 0), 0) / matchData.length)
    : 0;

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="header-title">
            <span className="header-icon">🏏</span>
            <div>
              <h1>IPL Data Mining Dashboard</h1>
              <p>Interactive 2D &amp; 3D Visualizations — Data Mining Project</p>
            </div>
          </div>
          <div className="header-badge">
            <span className="badge">Data Mining</span>
            <span className="badge badge-alt">Sem VI</span>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="nav">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={`nav-btn${activeTab === tab.id ? ' active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Content */}
      <main className="main">
        {loading ? (
          <LoadingSpinner />
        ) : (
          <>
            {/* Overview */}
            {activeTab === 'overview' && (
              <div className="tab-content">
                <div className="section-title">
                  <h2>Dataset Overview</h2>
                  <p>IPL match data used for win prediction classification task</p>
                </div>
                <div className="stat-grid">
                  <StatCard label="Total Matches" value={totalMatches} color="#22c55e" />
                  <StatCard label="Defending Team Won" value={defendingWins} color="#3b82f6" />
                  <StatCard label="Chasing Team Won" value={chasingWins} color="#ef4444" />
                  <StatCard label="Avg 1st Innings Score" value={avgScore} color="#f59e0b" />
                  <StatCard label="Noisy Dataset Rows" value={noisyData.length} color="#a855f7" />
                  <StatCard label="Features (Noisy)" value={Object.keys(noisyData[0] || {}).length - 2} color="#06b6d4" />
                </div>

                <div className="overview-grid">
                  <div className="dataset-card">
                    <h3>📋 matches.csv</h3>
                    <p>Raw IPL match dataset with team names, venues, and full ball-by-ball aggregate statistics.</p>
                    <ul>
                      {['date', 'venue', 'defending_team', 'chasing_team', 'first_innings_score', 'wickets_lost',
                        'powerplay_runs', 'death_runs', 'dot_balls', 'sixes', 'fours', 'label'].map((col) => (
                        <li key={col}><code>{col}</code></li>
                      ))}
                    </ul>
                  </div>
                  <div className="dataset-card">
                    <h3>🔬 noisy_match.csv</h3>
                    <p>Engineered feature dataset with statistical ratios and historical win-rate features for ML modeling.</p>
                    <ul>
                      {['run_rate', 'score_vs_venue_avg', 'venue_chase_winrate', 'chasing_team_chase_winrate',
                        'defending_team_bowling_economy', 'defending_team_death_economy', 'label'].map((col) => (
                        <li key={col}><code>{col}</code></li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="quick-charts-grid">
                  <ChartWrapper title="Outcome Distribution" description="Win/Loss balance across all matches">
                    <WinLossBar data={matchData} />
                  </ChartWrapper>
                  <ChartWrapper title="Score Distribution" description="First innings score split by match outcome">
                    <ScoreHistogram data={matchData} />
                  </ChartWrapper>
                </div>
              </div>
            )}

            {/* 2D Match Data */}
            {activeTab === '2d-matches' && (
              <div className="tab-content">
                <div className="section-title">
                  <h2>2D Charts — matches.csv</h2>
                  <p>Explore relationships between raw match statistics and outcomes</p>
                </div>
                <div className="charts-grid">
                  <ChartWrapper title="Powerplay Runs vs Score" description="Does a strong powerplay guarantee a high total?">
                    <PowerplayScatter data={matchData} />
                  </ChartWrapper>
                  <ChartWrapper title="Death Over Runs vs Score" description="Impact of death over performance on total score">
                    <DeathRunsScatter data={matchData} />
                  </ChartWrapper>
                  <ChartWrapper title="Wickets Lost Distribution" description="Wickets lost in first innings by outcome type">
                    <WicketsBox data={matchData} />
                  </ChartWrapper>
                  <ChartWrapper title="Sixes vs Fours" description="Boundary hitting patterns by winning side">
                    <SixesFoursScatter data={matchData} />
                  </ChartWrapper>
                </div>
              </div>
            )}

            {/* 2D Noisy Data */}
            {activeTab === '2d-noisy' && (
              <div className="tab-content">
                <div className="section-title">
                  <h2>2D Charts — noisy_match.csv</h2>
                  <p>Visualize engineered features used for the classification model</p>
                </div>
                <div className="charts-grid">
                  <ChartWrapper title="Run Rate Distribution" description="Overlay of run rates for different outcomes">
                    <RunRateHistogram data={noisyData} />
                  </ChartWrapper>
                  <ChartWrapper title="Score vs Venue Average" description="How much above/below venue average did each team score?">
                    <ScoreVsVenueAvg data={noisyData} />
                  </ChartWrapper>
                  <ChartWrapper title="Win Rate Features" description="Venue &amp; team historical chase win rates vs outcome">
                    <WinRateScatter data={noisyData} />
                  </ChartWrapper>
                </div>
              </div>
            )}

            {/* 3D Match Data */}
            {activeTab === '3d-matches' && (
              <div className="tab-content">
                <div className="section-title">
                  <h2>3D Charts — matches.csv</h2>
                  <p>Rotate and explore multi-dimensional feature relationships. Drag to rotate, scroll to zoom.</p>
                </div>
                <div className="charts-grid charts-grid-single">
                  <ChartWrapper title="Powerplay × Death Runs × Total Score" description="3D view of how powerplay and death overs combine to produce the total score">
                    <Scatter3D_PowerplayDeathScore data={matchData} />
                  </ChartWrapper>
                  <ChartWrapper title="Sixes × Fours × Dot Balls" description="Relationship between attacking shots and dot balls in the first innings">
                    <Scatter3D_SixesFoursDots data={matchData} />
                  </ChartWrapper>
                </div>
              </div>
            )}

            {/* 3D Noisy Data */}
            {activeTab === '3d-noisy' && (
              <div className="tab-content">
                <div className="section-title">
                  <h2>3D Charts — noisy_match.csv</h2>
                  <p>Visualize engineered feature combinations in 3D space. Drag to rotate, scroll to zoom.</p>
                </div>
                <div className="charts-grid charts-grid-single">
                  <ChartWrapper title="Run Rate × Powerplay × Death Overs" description="3D scatter of key rate-based features colored by outcome">
                    <Scatter3D_NoisyRunrates data={noisyData} />
                  </ChartWrapper>
                  <ChartWrapper title="Bowling Economy × Score × Venue Win Rate" description="How historical statistics and first innings score combine to predict outcomes">
                    <Scatter3D_EconomyWinRate data={noisyData} />
                  </ChartWrapper>
                </div>
              </div>
            )}
            {/* OLAP Operations */}
            {activeTab === 'olap' && (
              <div className="tab-content">
                <div className="section-title">
                  <h2>🧊 OLAP Operations</h2>
                  <p>Interactive Online Analytical Processing on IPL match data — Roll Up, Drill Down, Slice, Dice &amp; Pivot</p>
                </div>
                <OLAPDashboard data={matchData} />
              </div>
            )}
          </>
        )}
      </main>

      <footer className="footer">
        <p>IPL Data Mining Project — Data Mining &amp; Warehousing — Semester VI</p>
      </footer>
    </div>
  );
}

