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
    <div
      className="rounded-2xl p-5 text-center transition-all duration-200 hover:-translate-y-1 backdrop-blur-sm"
      style={{ background: '#FFFFFF', border: '1px solid #E1E8ED', borderTop: `3px solid ${color}`, boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}
    >
      <div className="text-3xl font-black leading-none mb-2" style={{ color }}>{value}</div>
      <div className="text-xs uppercase tracking-widest font-medium" style={{ color: '#536471' }}>{label}</div>
    </div>
  );
}

function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center h-72 gap-4" style={{ color: '#536471' }}>
      <div className="w-12 h-12 border-4 rounded-full animate-spin" style={{ borderColor: '#E1E8ED', borderTopColor: '#1D9BF0' }} />
      <p className="text-sm font-medium">Loading data…</p>
    </div>
  );
}

function ChartWrapper({ title, description, children, tall = false }) {
  return (
    <div
      className="rounded-2xl overflow-hidden backdrop-blur-sm"
      style={{ background: '#FFFFFF', border: '1px solid #E1E8ED', boxShadow: '0 1px 3px rgba(0,0,0,0.06)', transition: 'border-color 0.2s, box-shadow 0.2s' }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(29,155,240,0.50)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(29,155,240,0.12)'; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = '#E1E8ED'; e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.06)'; }}
    >
      <div className="px-5 pt-4 pb-3" style={{ borderBottom: '1px solid #E1E8ED' }}>
        <h3 className="text-sm font-semibold" style={{ color: '#0F1419' }}>{title}</h3>
        {description && <p className="text-xs mt-0.5" style={{ color: '#536471' }}>{description}</p>}
      </div>
      <div style={{ height: tall ? '520px' : '420px', padding: '8px' }}>{children}</div>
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
    <div className="min-h-screen flex flex-col" style={{ fontFamily: "'Inter','Segoe UI',sans-serif", background: '#F7F9F9', color: '#0F1419' }}>

      {/* ── Header ── */}
      <header className="sticky top-0 z-50 backdrop-blur-xl" style={{ background: 'rgba(247,249,249,0.95)', borderBottom: '1px solid #E1E8ED' }}>
        <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="text-4xl select-none">🏏</span>
            <div>
              <h1 className="text-lg font-bold leading-tight gradient-heading">IPL Data Mining Dashboard</h1>
              <p className="text-xs mt-0.5" style={{ color: '#536471' }}>Interactive 2D &amp; 3D Visualizations — Data Mining Project</p>
            </div>
          </div>
          <div className="hidden sm:flex gap-2 flex-shrink-0">
            <span className="px-3 py-1 rounded-full text-xs font-semibold" style={{ background: 'rgba(29,155,240,0.10)', color: '#1D9BF0', border: '1px solid rgba(29,155,240,0.30)' }}>Data Mining</span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold" style={{ background: 'rgba(0,186,124,0.10)', color: '#00875A', border: '1px solid rgba(0,186,124,0.30)' }}>Sem VI</span>
          </div>
        </div>
        <div className="h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(29,155,240,0.5), transparent)' }} />
      </header>

      {/* ── Navigation ── */}
      <nav className="px-2 sm:px-6 flex overflow-x-auto sticky top-[73px] z-40" style={{ background: '#FFFFFF', borderBottom: '1px solid #E1E8ED' }}>
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="px-4 py-3.5 text-sm font-medium border-b-2 transition-all duration-200 whitespace-nowrap focus:outline-none"
            style={activeTab === tab.id
              ? { color: '#1D9BF0', borderColor: '#1D9BF0', fontWeight: 600 }
              : { color: '#536471', borderColor: 'transparent' }
            }
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* ── Main ── */}
      <main className="flex-1 max-w-[1400px] mx-auto w-full px-4 sm:px-6 py-8">
        {loading ? (
          <LoadingSpinner />
        ) : (
          <>
            {/* Overview */}
            {activeTab === 'overview' && (
              <div className="tab-fade-in">
                <div className="mb-8">
                  <h2 className="text-2xl font-bold gradient-heading">Dataset Overview</h2>
                  <p className="text-sm mt-1" style={{ color: '#536471' }}>IPL match data used for win prediction classification task</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
                  <StatCard label="Total Matches" value={totalMatches} color="#1D9BF0" />
                  <StatCard label="Defending Won" value={defendingWins} color="#1D9BF0" />
                  <StatCard label="Chasing Won" value={chasingWins} color="#00BA7C" />
                  <StatCard label="Avg 1st Innings" value={avgScore} color="#1D9BF0" />
                  <StatCard label="Noisy Rows" value={noisyData.length} color="#00BA7C" />
                  <StatCard label="Features (Noisy)" value={Object.keys(noisyData[0] || {}).length - 2} color="#7AC9F9" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  {[
                    {
                      icon: '📋', title: 'matches.csv', accent: 'text-[#1D9BF0]',
                      desc: 'Raw IPL match dataset with team names, venues, and full ball-by-ball aggregate statistics.',
                      cols: ['date', 'venue', 'defending_team', 'chasing_team', 'first_innings_score', 'wickets_lost', 'powerplay_runs', 'death_runs', 'dot_balls', 'sixes', 'fours', 'label'],
                    },
                    {
                      icon: '🔬', title: 'noisy_match.csv', accent: 'text-[#00BA7C]',
                      desc: 'Engineered feature dataset with statistical ratios and historical win-rate features for ML modeling.',
                      cols: ['run_rate', 'score_vs_venue_avg', 'venue_chase_winrate', 'chasing_team_chase_winrate', 'defending_team_bowling_economy', 'defending_team_death_economy', 'label'],
                    },
                  ].map((ds) => (
                    <div key={ds.title} className="rounded-2xl p-6" style={{ background: '#FFFFFF', border: '1px solid #E1E8ED', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
                      <h3 className={`text-base font-bold mb-2 ${ds.accent}`}>{ds.icon} {ds.title}</h3>
                      <p className="text-sm mb-4 leading-relaxed" style={{ color: '#536471' }}>{ds.desc}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {ds.cols.map((col) => (
                          <code key={col} className="px-2 py-0.5 text-xs rounded-md font-mono" style={{ background: 'rgba(29,155,240,0.08)', border: '1px solid rgba(29,155,240,0.25)', color: '#0d6fab' }}>
                            {col}
                          </code>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
              <div className="tab-fade-in">
                <div className="mb-8">
                  <h2 className="text-2xl font-bold gradient-heading">2D Charts — matches.csv</h2>
                  <p className="text-sm mt-1" style={{ color: '#536471' }}>Explore relationships between raw match statistics and outcomes</p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
              <div className="tab-fade-in">
                <div className="mb-8">
                  <h2 className="text-2xl font-bold gradient-heading">2D Charts — noisy_match.csv</h2>
                  <p className="text-sm mt-1" style={{ color: '#536471' }}>Visualize engineered features used for the classification model</p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
              <div className="tab-fade-in">
                <div className="mb-8">
                  <h2 className="text-2xl font-bold gradient-heading">3D Charts — matches.csv</h2>
                  <p className="text-sm mt-1" style={{ color: '#536471' }}>Rotate and explore multi-dimensional feature relationships. Drag to rotate, scroll to zoom.</p>
                </div>
                <div className="flex flex-col gap-6">
                  <ChartWrapper title="Powerplay × Death Runs × Total Score" description="3D view of how powerplay and death overs combine to produce the total score" tall>
                    <Scatter3D_PowerplayDeathScore data={matchData} />
                  </ChartWrapper>
                  <ChartWrapper title="Sixes × Fours × Dot Balls" description="Relationship between attacking shots and dot balls in the first innings" tall>
                    <Scatter3D_SixesFoursDots data={matchData} />
                  </ChartWrapper>
                </div>
              </div>
            )}

            {/* 3D Noisy Data */}
            {activeTab === '3d-noisy' && (
              <div className="tab-fade-in">
                <div className="mb-8">
                  <h2 className="text-2xl font-bold gradient-heading">3D Charts — noisy_match.csv</h2>
                  <p className="text-sm mt-1" style={{ color: '#536471' }}>Visualize engineered feature combinations in 3D space. Drag to rotate, scroll to zoom.</p>
                </div>
                <div className="flex flex-col gap-6">
                  <ChartWrapper title="Run Rate × Powerplay × Death Overs" description="3D scatter of key rate-based features colored by outcome" tall>
                    <Scatter3D_NoisyRunrates data={noisyData} />
                  </ChartWrapper>
                  <ChartWrapper title="Bowling Economy × Score × Venue Win Rate" description="How historical statistics and first innings score combine to predict outcomes" tall>
                    <Scatter3D_EconomyWinRate data={noisyData} />
                  </ChartWrapper>
                </div>
              </div>
            )}

            {/* OLAP Operations */}
            {activeTab === 'olap' && (
              <div className="tab-fade-in">
                <div className="mb-8">
                  <h2 className="text-2xl font-bold gradient-heading">🧊 OLAP Operations</h2>
                  <p className="text-sm mt-1" style={{ color: '#536471' }}>Interactive Online Analytical Processing on IPL match data — Roll Up, Drill Down, Slice, Dice &amp; Pivot</p>
                </div>
                <OLAPDashboard data={matchData} />
              </div>
            )}
          </>
        )}
      </main>

      <footer className="py-4 text-center" style={{ background: '#FFFFFF', borderTop: '1px solid #E1E8ED' }}>
        <p className="text-xs" style={{ color: '#AAB8C2' }}>IPL Data Mining Project — Data Mining &amp; Warehousing — Semester VI</p>
      </footer>
    </div>
  );
}

