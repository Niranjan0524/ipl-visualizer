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
      className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5 text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40 backdrop-blur-sm"
      style={{ borderTopWidth: '3px', borderTopColor: color }}
    >
      <div className="text-3xl font-black leading-none mb-2" style={{ color }}>{value}</div>
      <div className="text-xs text-slate-400 uppercase tracking-widest font-medium">{label}</div>
    </div>
  );
}

function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center h-72 gap-4 text-slate-400">
      <div className="w-12 h-12 border-4 border-slate-700 border-t-sky-400 rounded-full animate-spin" />
      <p className="text-sm font-medium">Loading data…</p>
    </div>
  );
}

function ChartWrapper({ title, description, children, tall = false }) {
  return (
    <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl overflow-hidden transition-all duration-200 hover:border-sky-500/30 hover:shadow-lg hover:shadow-sky-900/20 backdrop-blur-sm">
      <div className="px-5 pt-4 pb-3 border-b border-slate-700/50">
        <h3 className="text-sm font-semibold text-slate-100">{title}</h3>
        {description && <p className="text-xs text-slate-500 mt-0.5">{description}</p>}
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
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100" style={{ fontFamily: "'Inter','Segoe UI',sans-serif" }}>

      {/* ── Header ── */}
      <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80">
        <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="text-4xl select-none">🏏</span>
            <div>
              <h1 className="text-lg font-bold text-white leading-tight">IPL Data Mining Dashboard</h1>
              <p className="text-xs text-slate-400 mt-0.5">Interactive 2D &amp; 3D Visualizations — Data Mining Project</p>
            </div>
          </div>
          <div className="hidden sm:flex gap-2 flex-shrink-0">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-300 border border-blue-500/25">Data Mining</span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-violet-500/10 text-violet-300 border border-violet-500/25">Sem VI</span>
          </div>
        </div>
        <div className="h-px bg-gradient-to-r from-transparent via-sky-500/40 to-transparent" />
      </header>

      {/* ── Navigation ── */}
      <nav className="bg-slate-900/50 backdrop-blur-sm border-b border-slate-800/60 px-2 sm:px-6 flex overflow-x-auto sticky top-[73px] z-40">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-3.5 text-sm font-medium border-b-2 transition-all duration-200 whitespace-nowrap focus:outline-none ${
              activeTab === tab.id
                ? 'text-sky-400 border-sky-400 font-semibold'
                : 'text-slate-400 border-transparent hover:text-slate-200 hover:bg-white/5'
            }`}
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
                  <h2 className="text-2xl font-bold text-white">Dataset Overview</h2>
                  <p className="text-slate-400 text-sm mt-1">IPL match data used for win prediction classification task</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
                  <StatCard label="Total Matches" value={totalMatches} color="#22c55e" />
                  <StatCard label="Defending Won" value={defendingWins} color="#3b82f6" />
                  <StatCard label="Chasing Won" value={chasingWins} color="#ef4444" />
                  <StatCard label="Avg 1st Innings" value={avgScore} color="#f59e0b" />
                  <StatCard label="Noisy Rows" value={noisyData.length} color="#a855f7" />
                  <StatCard label="Features (Noisy)" value={Object.keys(noisyData[0] || {}).length - 2} color="#06b6d4" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  {[
                    {
                      icon: '📋', title: 'matches.csv', accent: 'text-sky-400',
                      desc: 'Raw IPL match dataset with team names, venues, and full ball-by-ball aggregate statistics.',
                      cols: ['date', 'venue', 'defending_team', 'chasing_team', 'first_innings_score', 'wickets_lost', 'powerplay_runs', 'death_runs', 'dot_balls', 'sixes', 'fours', 'label'],
                    },
                    {
                      icon: '🔬', title: 'noisy_match.csv', accent: 'text-emerald-400',
                      desc: 'Engineered feature dataset with statistical ratios and historical win-rate features for ML modeling.',
                      cols: ['run_rate', 'score_vs_venue_avg', 'venue_chase_winrate', 'chasing_team_chase_winrate', 'defending_team_bowling_economy', 'defending_team_death_economy', 'label'],
                    },
                  ].map((ds) => (
                    <div key={ds.title} className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6 backdrop-blur-sm">
                      <h3 className={`text-base font-bold mb-2 ${ds.accent}`}>{ds.icon} {ds.title}</h3>
                      <p className="text-slate-400 text-sm mb-4 leading-relaxed">{ds.desc}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {ds.cols.map((col) => (
                          <code key={col} className="px-2 py-0.5 bg-slate-900/80 border border-slate-700/60 text-cyan-300/90 text-xs rounded-md font-mono">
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
                  <h2 className="text-2xl font-bold text-white">2D Charts — matches.csv</h2>
                  <p className="text-slate-400 text-sm mt-1">Explore relationships between raw match statistics and outcomes</p>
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
                  <h2 className="text-2xl font-bold text-white">2D Charts — noisy_match.csv</h2>
                  <p className="text-slate-400 text-sm mt-1">Visualize engineered features used for the classification model</p>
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
                  <h2 className="text-2xl font-bold text-white">3D Charts — matches.csv</h2>
                  <p className="text-slate-400 text-sm mt-1">Rotate and explore multi-dimensional feature relationships. Drag to rotate, scroll to zoom.</p>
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
                  <h2 className="text-2xl font-bold text-white">3D Charts — noisy_match.csv</h2>
                  <p className="text-slate-400 text-sm mt-1">Visualize engineered feature combinations in 3D space. Drag to rotate, scroll to zoom.</p>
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
                  <h2 className="text-2xl font-bold text-white">🧊 OLAP Operations</h2>
                  <p className="text-slate-400 text-sm mt-1">Interactive Online Analytical Processing on IPL match data — Roll Up, Drill Down, Slice, Dice &amp; Pivot</p>
                </div>
                <OLAPDashboard data={matchData} />
              </div>
            )}
          </>
        )}
      </main>

      <footer className="bg-slate-900/40 border-t border-slate-800/60 py-4 text-center">
        <p className="text-xs text-slate-500">IPL Data Mining Project — Data Mining &amp; Warehousing — Semester VI</p>
      </footer>
    </div>
  );
}

