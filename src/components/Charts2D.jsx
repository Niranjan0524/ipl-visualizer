import Plot from 'react-plotly.js';

const CW = '#1D9BF0';  // Defending Won  � Twitter blue
const CL = '#00BA7C';  // Chasing Won    � Twitter green

function getThemeColors() {
  if (typeof window === 'undefined') {
    return { PB: '#FFFFFF', PL: '#F7F9F9', AC: '#536471', GC: '#E1E8ED', TX: '#0F1419' };
  }
  const styles = getComputedStyle(document.documentElement);
  const read = (name, fallback) => styles.getPropertyValue(name).trim() || fallback;
  return {
    PB: read('--surface-1', '#FFFFFF'),
    PL: read('--bg-page', '#F7F9F9'),
    AC: read('--text-muted', '#536471'),
    GC: read('--border-color', '#E1E8ED'),
    TX: read('--text-primary', '#0F1419'),
  };
}

export function ScoreHistogram({ data }) {
  const { PB, PL, AC, GC, TX } = getThemeColors();
  const wins = data.filter((d) => d.label === 0).map((d) => d.first_innings_score);
  const losses = data.filter((d) => d.label === 1).map((d) => d.first_innings_score);
  return (
    <Plot
      data={[
        { x: wins,   type: 'histogram', name: 'Defending Won (label=0)', marker: { color: CW, opacity: 0.7 }, nbinsx: 30 },
        { x: losses, type: 'histogram', name: 'Chasing Won (label=1)',   marker: { color: CL, opacity: 0.7 }, nbinsx: 30 },
      ]}
      layout={{
        title: { text: 'First Innings Score Distribution', font: { color: TX } },
        barmode: 'overlay',
        xaxis: { title: { text: 'First Innings Score', font: { color: AC } }, color: AC, gridcolor: GC },
        yaxis: { title: { text: 'Frequency',           font: { color: AC } }, color: AC, gridcolor: GC },
        paper_bgcolor: PB, plot_bgcolor: PL,
        legend: { font: { color: TX } }, font: { color: TX },
      }}
      useResizeHandler style={{ width: '100%', height: '100%' }} config={{ responsive: true }}
    />
  );
}

export function PowerplayScatter({ data }) {
  const { PB, PL, AC, GC, TX } = getThemeColors();
  const x = data.map((d) => d.powerplay_runs);
  const y = data.map((d) => d.first_innings_score);
  const color = data.map((d) => (d.label === 0 ? CW : CL));
  const text  = data.map((d) => (d.label === 0 ? 'Defending Won' : 'Chasing Won'));
  return (
    <Plot
      data={[{ x, y, mode: 'markers', type: 'scatter', marker: { color, size: 7, opacity: 0.8 }, text,
               hovertemplate: 'Powerplay: %{x}<br>Score: %{y}<br>%{text}<extra></extra>' }]}
      layout={{
        title: { text: 'Powerplay Runs vs First Innings Score', font: { color: TX } },
        xaxis: { title: { text: 'Powerplay Runs',    font: { color: AC } }, color: AC, gridcolor: GC },
        yaxis: { title: { text: 'First Innings Score', font: { color: AC } }, color: AC, gridcolor: GC },
        paper_bgcolor: PB, plot_bgcolor: PL, font: { color: TX },
      }}
      useResizeHandler style={{ width: '100%', height: '100%' }} config={{ responsive: true }}
    />
  );
}

export function WinLossBar({ data }) {
  const { PB, PL, AC, GC, TX } = getThemeColors();
  const defending = data.filter((d) => d.label === 0).length;
  const chasing   = data.filter((d) => d.label === 1).length;
  return (
    <Plot
      data={[{ x: ['Defending Team Won', 'Chasing Team Won'], y: [defending, chasing], type: 'bar',
               marker: { color: [CW, CL] }, text: [defending, chasing], textposition: 'outside' }]}
      layout={{
        title: { text: 'Match Outcome Distribution', font: { color: TX } },
        xaxis: { color: AC, gridcolor: GC },
        yaxis: { title: { text: 'Number of Matches', font: { color: AC } }, color: AC, gridcolor: GC },
        paper_bgcolor: PB, plot_bgcolor: PL, font: { color: TX },
      }}
      useResizeHandler style={{ width: '100%', height: '100%' }} config={{ responsive: true }}
    />
  );
}

export function WicketsBox({ data }) {
  const { PB, PL, AC, GC, TX } = getThemeColors();
  const winsWickets = data.filter((d) => d.label === 0).map((d) => d.wickets_lost);
  const lossWickets = data.filter((d) => d.label === 1).map((d) => d.wickets_lost);
  return (
    <Plot
      data={[
        { y: winsWickets, type: 'box', name: 'Defending Won', marker: { color: CW }, boxmean: true },
        { y: lossWickets, type: 'box', name: 'Chasing Won',   marker: { color: CL }, boxmean: true },
      ]}
      layout={{
        title: { text: 'Wickets Lost (1st Innings) by Outcome', font: { color: TX } },
        yaxis: { title: { text: 'Wickets Lost', font: { color: AC } }, color: AC, gridcolor: GC },
        xaxis: { color: AC },
        paper_bgcolor: PB, plot_bgcolor: PL, font: { color: TX },
      }}
      useResizeHandler style={{ width: '100%', height: '100%' }} config={{ responsive: true }}
    />
  );
}

export function DeathRunsScatter({ data }) {
  const { PB, PL, AC, GC, TX } = getThemeColors();
  const hasDeath = data.filter((d) => d.death_runs != null);
  const x = hasDeath.map((d) => d.death_runs);
  const y = hasDeath.map((d) => d.first_innings_score);
  const color = hasDeath.map((d) => (d.label === 0 ? CW : CL));
  const text  = hasDeath.map((d) => (d.label === 0 ? 'Defending Won' : 'Chasing Won'));
  return (
    <Plot
      data={[{ x, y, mode: 'markers', type: 'scatter', marker: { color, size: 7, opacity: 0.8 }, text,
               hovertemplate: 'Death Runs: %{x}<br>Total Score: %{y}<br>%{text}<extra></extra>' }]}
      layout={{
        title: { text: 'Death Over Runs vs First Innings Score', font: { color: TX } },
        xaxis: { title: { text: 'Death Runs',        font: { color: AC } }, color: AC, gridcolor: GC },
        yaxis: { title: { text: 'First Innings Score', font: { color: AC } }, color: AC, gridcolor: GC },
        paper_bgcolor: PB, plot_bgcolor: PL, font: { color: TX },
      }}
      useResizeHandler style={{ width: '100%', height: '100%' }} config={{ responsive: true }}
    />
  );
}

export function SixesFoursScatter({ data }) {
  const { PB, PL, AC, GC, TX } = getThemeColors();
  const hasSF  = data.filter((d) => d.sixes != null && d.fours != null);
  const wins   = hasSF.filter((d) => d.label === 0);
  const losses = hasSF.filter((d) => d.label === 1);
  return (
    <Plot
      data={[
        { x: wins.map((d) => d.sixes),   y: wins.map((d) => d.fours),   mode: 'markers', name: 'Defending Won',
          marker: { color: CW, size: 7, opacity: 0.8 }, hovertemplate: 'Sixes: %{x}<br>Fours: %{y}<extra></extra>' },
        { x: losses.map((d) => d.sixes), y: losses.map((d) => d.fours), mode: 'markers', name: 'Chasing Won',
          marker: { color: CL, size: 7, opacity: 0.8 }, hovertemplate: 'Sixes: %{x}<br>Fours: %{y}<extra></extra>' },
      ]}
      layout={{
        title: { text: 'Sixes vs Fours by Outcome', font: { color: TX } },
        xaxis: { title: { text: 'Sixes', font: { color: AC } }, color: AC, gridcolor: GC },
        yaxis: { title: { text: 'Fours', font: { color: AC } }, color: AC, gridcolor: GC },
        paper_bgcolor: PB, plot_bgcolor: PL,
        legend: { font: { color: TX } }, font: { color: TX },
      }}
      useResizeHandler style={{ width: '100%', height: '100%' }} config={{ responsive: true }}
    />
  );
}

export function RunRateHistogram({ data }) {
  const { PB, PL, AC, GC, TX } = getThemeColors();
  const wins   = data.filter((d) => d.label === 0).map((d) => d.run_rate);
  const losses = data.filter((d) => d.label === 1).map((d) => d.run_rate);
  return (
    <Plot
      data={[
        { x: wins,   type: 'histogram', name: 'Defending Won', marker: { color: CW, opacity: 0.7 }, nbinsx: 25 },
        { x: losses, type: 'histogram', name: 'Chasing Won',   marker: { color: CL, opacity: 0.7 }, nbinsx: 25 },
      ]}
      layout={{
        title: { text: 'Run Rate Distribution by Outcome', font: { color: TX } },
        barmode: 'overlay',
        xaxis: { title: { text: 'Run Rate',  font: { color: AC } }, color: AC, gridcolor: GC },
        yaxis: { title: { text: 'Frequency', font: { color: AC } }, color: AC, gridcolor: GC },
        paper_bgcolor: PB, plot_bgcolor: PL,
        legend: { font: { color: TX } }, font: { color: TX },
      }}
      useResizeHandler style={{ width: '100%', height: '100%' }} config={{ responsive: true }}
    />
  );
}

export function ScoreVsVenueAvg({ data }) {
  const { PB, PL, AC, GC, TX } = getThemeColors();
  const wins   = data.filter((d) => d.label === 0);
  const losses = data.filter((d) => d.label === 1);
  return (
    <Plot
      data={[
        { x: wins.map((d) => d.score_vs_venue_avg),   y: wins.map((d) => d.first_innings_score),
          mode: 'markers', name: 'Defending Won', marker: { color: CW, size: 7, opacity: 0.8 } },
        { x: losses.map((d) => d.score_vs_venue_avg), y: losses.map((d) => d.first_innings_score),
          mode: 'markers', name: 'Chasing Won',   marker: { color: CL, size: 7, opacity: 0.8 } },
      ]}
      layout={{
        title: { text: 'Score vs Venue Average Differential', font: { color: TX } },
        xaxis: { title: { text: 'Score vs Venue Avg',  font: { color: AC } }, color: AC, gridcolor: GC },
        yaxis: { title: { text: 'First Innings Score', font: { color: AC } }, color: AC, gridcolor: GC },
        paper_bgcolor: PB, plot_bgcolor: PL,
        legend: { font: { color: TX } }, font: { color: TX },
      }}
      useResizeHandler style={{ width: '100%', height: '100%' }} config={{ responsive: true }}
    />
  );
}

export function WinRateScatter({ data }) {
  const { PB, PL, AC, GC, TX } = getThemeColors();
  const wins   = data.filter((d) => d.label === 0);
  const losses = data.filter((d) => d.label === 1);
  return (
    <Plot
      data={[
        { x: wins.map((d) => d.venue_chase_winrate),   y: wins.map((d) => d.chasing_team_chase_winrate),
          mode: 'markers', name: 'Defending Won', marker: { color: CW, size: 7, opacity: 0.8 },
          hovertemplate: 'Venue WR: %{x:.2f}<br>Team WR: %{y:.2f}<extra></extra>' },
        { x: losses.map((d) => d.venue_chase_winrate), y: losses.map((d) => d.chasing_team_chase_winrate),
          mode: 'markers', name: 'Chasing Won',   marker: { color: CL, size: 7, opacity: 0.8 },
          hovertemplate: 'Venue WR: %{x:.2f}<br>Team WR: %{y:.2f}<extra></extra>' },
      ]}
      layout={{
        title: { text: 'Venue Chase Win Rate vs Team Chase Win Rate', font: { color: TX } },
        xaxis: { title: { text: 'Venue Chase Win Rate',    font: { color: AC } }, color: AC, gridcolor: GC },
        yaxis: { title: { text: 'Chasing Team Win Rate',   font: { color: AC } }, color: AC, gridcolor: GC },
        paper_bgcolor: PB, plot_bgcolor: PL,
        legend: { font: { color: TX } }, font: { color: TX },
      }}
      useResizeHandler style={{ width: '100%', height: '100%' }} config={{ responsive: true }}
    />
  );
}
