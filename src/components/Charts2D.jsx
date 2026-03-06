import Plot from 'react-plotly.js';

// Score Distribution: histogram of first_innings_score
export function ScoreHistogram({ data }) {
  const scores = data.map((d) => d.first_innings_score);
  const wins = data.filter((d) => d.label === 0).map((d) => d.first_innings_score);
  const losses = data.filter((d) => d.label === 1).map((d) => d.first_innings_score);

  return (
    <Plot
      data={[
        { x: wins, type: 'histogram', name: 'Defending Won (label=0)', marker: { color: '#22c55e', opacity: 0.7 }, nbinsx: 30 },
        { x: losses, type: 'histogram', name: 'Chasing Won (label=1)', marker: { color: '#ef4444', opacity: 0.7 }, nbinsx: 30 },
      ]}
      layout={{
        title: { text: 'First Innings Score Distribution', font: { color: '#f1f5f9' } },
        barmode: 'overlay',
        xaxis: { title: { text: 'First Innings Score', font: { color: '#94a3b8' } }, color: '#94a3b8', gridcolor: '#334155' },
        yaxis: { title: { text: 'Frequency', font: { color: '#94a3b8' } }, color: '#94a3b8', gridcolor: '#334155' },
        paper_bgcolor: '#1e293b',
        plot_bgcolor: '#0f172a',
        legend: { font: { color: '#f1f5f9' } },
        font: { color: '#f1f5f9' },
      }}
      useResizeHandler
      style={{ width: '100%', height: '100%' }}
      config={{ responsive: true }}
    />
  );
}

// Scatter: Powerplay Runs vs First Innings Score
export function PowerplayScatter({ data }) {
  const x = data.map((d) => d.powerplay_runs);
  const y = data.map((d) => d.first_innings_score);
  const color = data.map((d) => (d.label === 0 ? '#22c55e' : '#ef4444'));
  const text = data.map((d) => (d.label === 0 ? 'Defending Won' : 'Chasing Won'));

  return (
    <Plot
      data={[
        {
          x, y, mode: 'markers', type: 'scatter',
          marker: { color, size: 7, opacity: 0.8 },
          text, hovertemplate: 'Powerplay: %{x}<br>Score: %{y}<br>%{text}<extra></extra>',
        },
      ]}
      layout={{
        title: { text: 'Powerplay Runs vs First Innings Score', font: { color: '#f1f5f9' } },
        xaxis: { title: { text: 'Powerplay Runs', font: { color: '#94a3b8' } }, color: '#94a3b8', gridcolor: '#334155' },
        yaxis: { title: { text: 'First Innings Score', font: { color: '#94a3b8' } }, color: '#94a3b8', gridcolor: '#334155' },
        paper_bgcolor: '#1e293b',
        plot_bgcolor: '#0f172a',
        font: { color: '#f1f5f9' },
      }}
      useResizeHandler
      style={{ width: '100%', height: '100%' }}
      config={{ responsive: true }}
    />
  );
}

// Bar: Win count by result
export function WinLossBar({ data }) {
  const defending = data.filter((d) => d.label === 0).length;
  const chasing = data.filter((d) => d.label === 1).length;

  return (
    <Plot
      data={[
        {
          x: ['Defending Team Won', 'Chasing Team Won'],
          y: [defending, chasing],
          type: 'bar',
          marker: { color: ['#22c55e', '#ef4444'] },
          text: [defending, chasing],
          textposition: 'outside',
        },
      ]}
      layout={{
        title: { text: 'Match Outcome Distribution', font: { color: '#f1f5f9' } },
        xaxis: { color: '#94a3b8', gridcolor: '#334155' },
        yaxis: { title: { text: 'Number of Matches', font: { color: '#94a3b8' } }, color: '#94a3b8', gridcolor: '#334155' },
        paper_bgcolor: '#1e293b',
        plot_bgcolor: '#0f172a',
        font: { color: '#f1f5f9' },
      }}
      useResizeHandler
      style={{ width: '100%', height: '100%' }}
      config={{ responsive: true }}
    />
  );
}

// Box: Wickets lost by outcome
export function WicketsBox({ data }) {
  const winsWickets = data.filter((d) => d.label === 0).map((d) => d.wickets_lost);
  const lossWickets = data.filter((d) => d.label === 1).map((d) => d.wickets_lost);

  return (
    <Plot
      data={[
        { y: winsWickets, type: 'box', name: 'Defending Won', marker: { color: '#22c55e' }, boxmean: true },
        { y: lossWickets, type: 'box', name: 'Chasing Won', marker: { color: '#ef4444' }, boxmean: true },
      ]}
      layout={{
        title: { text: 'Wickets Lost (1st Innings) by Outcome', font: { color: '#f1f5f9' } },
        yaxis: { title: { text: 'Wickets Lost', font: { color: '#94a3b8' } }, color: '#94a3b8', gridcolor: '#334155' },
        xaxis: { color: '#94a3b8' },
        paper_bgcolor: '#1e293b',
        plot_bgcolor: '#0f172a',
        font: { color: '#f1f5f9' },
      }}
      useResizeHandler
      style={{ width: '100%', height: '100%' }}
      config={{ responsive: true }}
    />
  );
}

// Scatter: Death Runs vs First Innings Score
export function DeathRunsScatter({ data }) {
  const hasDeath = data.filter((d) => d.death_runs != null);
  const x = hasDeath.map((d) => d.death_runs);
  const y = hasDeath.map((d) => d.first_innings_score);
  const color = hasDeath.map((d) => (d.label === 0 ? '#22c55e' : '#ef4444'));
  const text = hasDeath.map((d) => (d.label === 0 ? 'Defending Won' : 'Chasing Won'));

  return (
    <Plot
      data={[
        {
          x, y, mode: 'markers', type: 'scatter',
          marker: { color, size: 7, opacity: 0.8 },
          text, hovertemplate: 'Death Runs: %{x}<br>Total Score: %{y}<br>%{text}<extra></extra>',
        },
      ]}
      layout={{
        title: { text: 'Death Over Runs vs First Innings Score', font: { color: '#f1f5f9' } },
        xaxis: { title: { text: 'Death Runs', font: { color: '#94a3b8' } }, color: '#94a3b8', gridcolor: '#334155' },
        yaxis: { title: { text: 'First Innings Score', font: { color: '#94a3b8' } }, color: '#94a3b8', gridcolor: '#334155' },
        paper_bgcolor: '#1e293b',
        plot_bgcolor: '#0f172a',
        font: { color: '#f1f5f9' },
      }}
      useResizeHandler
      style={{ width: '100%', height: '100%' }}
      config={{ responsive: true }}
    />
  );
}

// Scatter: Sixes vs Fours
export function SixesFoursScatter({ data }) {
  const hasSF = data.filter((d) => d.sixes != null && d.fours != null);
  const wins = hasSF.filter((d) => d.label === 0);
  const losses = hasSF.filter((d) => d.label === 1);

  return (
    <Plot
      data={[
        {
          x: wins.map((d) => d.sixes), y: wins.map((d) => d.fours),
          mode: 'markers', name: 'Defending Won',
          marker: { color: '#22c55e', size: 7, opacity: 0.8 },
          hovertemplate: 'Sixes: %{x}<br>Fours: %{y}<extra></extra>',
        },
        {
          x: losses.map((d) => d.sixes), y: losses.map((d) => d.fours),
          mode: 'markers', name: 'Chasing Won',
          marker: { color: '#ef4444', size: 7, opacity: 0.8 },
          hovertemplate: 'Sixes: %{x}<br>Fours: %{y}<extra></extra>',
        },
      ]}
      layout={{
        title: { text: 'Sixes vs Fours by Outcome', font: { color: '#f1f5f9' } },
        xaxis: { title: { text: 'Sixes', font: { color: '#94a3b8' } }, color: '#94a3b8', gridcolor: '#334155' },
        yaxis: { title: { text: 'Fours', font: { color: '#94a3b8' } }, color: '#94a3b8', gridcolor: '#334155' },
        paper_bgcolor: '#1e293b',
        plot_bgcolor: '#0f172a',
        legend: { font: { color: '#f1f5f9' } },
        font: { color: '#f1f5f9' },
      }}
      useResizeHandler
      style={{ width: '100%', height: '100%' }}
      config={{ responsive: true }}
    />
  );
}

// Noisy: Run Rate Histogram
export function RunRateHistogram({ data }) {
  const wins = data.filter((d) => d.label === 0).map((d) => d.run_rate);
  const losses = data.filter((d) => d.label === 1).map((d) => d.run_rate);

  return (
    <Plot
      data={[
        { x: wins, type: 'histogram', name: 'Defending Won', marker: { color: '#22c55e', opacity: 0.7 }, nbinsx: 25 },
        { x: losses, type: 'histogram', name: 'Chasing Won', marker: { color: '#ef4444', opacity: 0.7 }, nbinsx: 25 },
      ]}
      layout={{
        title: { text: 'Run Rate Distribution by Outcome', font: { color: '#f1f5f9' } },
        barmode: 'overlay',
        xaxis: { title: { text: 'Run Rate', font: { color: '#94a3b8' } }, color: '#94a3b8', gridcolor: '#334155' },
        yaxis: { title: { text: 'Frequency', font: { color: '#94a3b8' } }, color: '#94a3b8', gridcolor: '#334155' },
        paper_bgcolor: '#1e293b',
        plot_bgcolor: '#0f172a',
        legend: { font: { color: '#f1f5f9' } },
        font: { color: '#f1f5f9' },
      }}
      useResizeHandler
      style={{ width: '100%', height: '100%' }}
      config={{ responsive: true }}
    />
  );
}

// Noisy: Score vs Venue Avg scatter
export function ScoreVsVenueAvg({ data }) {
  const wins = data.filter((d) => d.label === 0);
  const losses = data.filter((d) => d.label === 1);

  return (
    <Plot
      data={[
        {
          x: wins.map((d) => d.score_vs_venue_avg), y: wins.map((d) => d.first_innings_score),
          mode: 'markers', name: 'Defending Won',
          marker: { color: '#22c55e', size: 7, opacity: 0.8 },
        },
        {
          x: losses.map((d) => d.score_vs_venue_avg), y: losses.map((d) => d.first_innings_score),
          mode: 'markers', name: 'Chasing Won',
          marker: { color: '#ef4444', size: 7, opacity: 0.8 },
        },
      ]}
      layout={{
        title: { text: 'Score vs Venue Average Differential', font: { color: '#f1f5f9' } },
        xaxis: { title: { text: 'Score vs Venue Avg', font: { color: '#94a3b8' } }, color: '#94a3b8', gridcolor: '#334155' },
        yaxis: { title: { text: 'First Innings Score', font: { color: '#94a3b8' } }, color: '#94a3b8', gridcolor: '#334155' },
        paper_bgcolor: '#1e293b',
        plot_bgcolor: '#0f172a',
        legend: { font: { color: '#f1f5f9' } },
        font: { color: '#f1f5f9' },
      }}
      useResizeHandler
      style={{ width: '100%', height: '100%' }}
      config={{ responsive: true }}
    />
  );
}

// Noisy: Win rate scatter (venue vs chasing team)
export function WinRateScatter({ data }) {
  const wins = data.filter((d) => d.label === 0);
  const losses = data.filter((d) => d.label === 1);

  return (
    <Plot
      data={[
        {
          x: wins.map((d) => d.venue_chase_winrate), y: wins.map((d) => d.chasing_team_chase_winrate),
          mode: 'markers', name: 'Defending Won',
          marker: { color: '#22c55e', size: 7, opacity: 0.8 },
          hovertemplate: 'Venue WR: %{x:.2f}<br>Team WR: %{y:.2f}<extra></extra>',
        },
        {
          x: losses.map((d) => d.venue_chase_winrate), y: losses.map((d) => d.chasing_team_chase_winrate),
          mode: 'markers', name: 'Chasing Won',
          marker: { color: '#ef4444', size: 7, opacity: 0.8 },
          hovertemplate: 'Venue WR: %{x:.2f}<br>Team WR: %{y:.2f}<extra></extra>',
        },
      ]}
      layout={{
        title: { text: 'Venue Chase Win Rate vs Team Chase Win Rate', font: { color: '#f1f5f9' } },
        xaxis: { title: { text: 'Venue Chase Win Rate', font: { color: '#94a3b8' } }, color: '#94a3b8', gridcolor: '#334155' },
        yaxis: { title: { text: 'Chasing Team Win Rate', font: { color: '#94a3b8' } }, color: '#94a3b8', gridcolor: '#334155' },
        paper_bgcolor: '#1e293b',
        plot_bgcolor: '#0f172a',
        legend: { font: { color: '#f1f5f9' } },
        font: { color: '#f1f5f9' },
      }}
      useResizeHandler
      style={{ width: '100%', height: '100%' }}
      config={{ responsive: true }}
    />
  );
}
