import Plot from 'react-plotly.js';

// 3D Scatter: Powerplay vs Death Runs vs Score (matches.csv)
export function Scatter3D_PowerplayDeathScore({ data }) {
  const wins = data.filter((d) => d.label === 0);
  const losses = data.filter((d) => d.label === 1);

  return (
    <Plot
      data={[
        {
          x: wins.map((d) => d.powerplay_runs),
          y: wins.map((d) => d.death_runs),
          z: wins.map((d) => d.first_innings_score),
          mode: 'markers', type: 'scatter3d', name: 'Defending Won',
          marker: { color: '#22c55e', size: 4, opacity: 0.8 },
          hovertemplate: 'Powerplay: %{x}<br>Death: %{y}<br>Score: %{z}<extra></extra>',
        },
        {
          x: losses.map((d) => d.powerplay_runs),
          y: losses.map((d) => d.death_runs),
          z: losses.map((d) => d.first_innings_score),
          mode: 'markers', type: 'scatter3d', name: 'Chasing Won',
          marker: { color: '#ef4444', size: 4, opacity: 0.8 },
          hovertemplate: 'Powerplay: %{x}<br>Death: %{y}<br>Score: %{z}<extra></extra>',
        },
      ]}
      layout={{
        title: { text: '3D: Powerplay vs Death Runs vs Total Score', font: { color: '#f1f5f9' } },
        scene: {
          xaxis: { title: { text: 'Powerplay Runs' }, color: '#94a3b8', gridcolor: '#334155', backgroundcolor: '#1e293b' },
          yaxis: { title: { text: 'Death Runs' }, color: '#94a3b8', gridcolor: '#334155', backgroundcolor: '#1e293b' },
          zaxis: { title: { text: 'First Innings Score' }, color: '#94a3b8', gridcolor: '#334155', backgroundcolor: '#1e293b' },
          bgcolor: '#0f172a',
        },
        paper_bgcolor: '#1e293b',
        legend: { font: { color: '#f1f5f9' } },
        font: { color: '#f1f5f9' },
      }}
      useResizeHandler
      style={{ width: '100%', height: '100%' }}
      config={{ responsive: true }}
    />
  );
}

// 3D Scatter: Sixes vs Fours vs Dot Balls (matches.csv)
export function Scatter3D_SixesFoursDots({ data }) {
  const hasSFD = data.filter((d) => d.sixes != null && d.fours != null && d.dot_balls != null);
  const wins = hasSFD.filter((d) => d.label === 0);
  const losses = hasSFD.filter((d) => d.label === 1);

  return (
    <Plot
      data={[
        {
          x: wins.map((d) => d.sixes),
          y: wins.map((d) => d.fours),
          z: wins.map((d) => d.dot_balls),
          mode: 'markers', type: 'scatter3d', name: 'Defending Won',
          marker: { color: '#22c55e', size: 4, opacity: 0.8 },
          hovertemplate: 'Sixes: %{x}<br>Fours: %{y}<br>Dots: %{z}<extra></extra>',
        },
        {
          x: losses.map((d) => d.sixes),
          y: losses.map((d) => d.fours),
          z: losses.map((d) => d.dot_balls),
          mode: 'markers', type: 'scatter3d', name: 'Chasing Won',
          marker: { color: '#ef4444', size: 4, opacity: 0.8 },
          hovertemplate: 'Sixes: %{x}<br>Fours: %{y}<br>Dots: %{z}<extra></extra>',
        },
      ]}
      layout={{
        title: { text: '3D: Sixes vs Fours vs Dot Balls', font: { color: '#f1f5f9' } },
        scene: {
          xaxis: { title: { text: 'Sixes' }, color: '#94a3b8', gridcolor: '#334155', backgroundcolor: '#1e293b' },
          yaxis: { title: { text: 'Fours' }, color: '#94a3b8', gridcolor: '#334155', backgroundcolor: '#1e293b' },
          zaxis: { title: { text: 'Dot Balls' }, color: '#94a3b8', gridcolor: '#334155', backgroundcolor: '#1e293b' },
          bgcolor: '#0f172a',
        },
        paper_bgcolor: '#1e293b',
        legend: { font: { color: '#f1f5f9' } },
        font: { color: '#f1f5f9' },
      }}
      useResizeHandler
      style={{ width: '100%', height: '100%' }}
      config={{ responsive: true }}
    />
  );
}

// 3D Scatter: Run Rate vs Powerplay vs Death Overs (noisy_match.csv)
export function Scatter3D_NoisyRunrates({ data }) {
  const wins = data.filter((d) => d.label === 0);
  const losses = data.filter((d) => d.label === 1);

  return (
    <Plot
      data={[
        {
          x: wins.map((d) => d.run_rate),
          y: wins.map((d) => d.powerplay_runs),
          z: wins.map((d) => d.death_overs_runs),
          mode: 'markers', type: 'scatter3d', name: 'Defending Won',
          marker: { color: '#22c55e', size: 4, opacity: 0.8 },
          hovertemplate: 'Run Rate: %{x}<br>Powerplay: %{y}<br>Death: %{z}<extra></extra>',
        },
        {
          x: losses.map((d) => d.run_rate),
          y: losses.map((d) => d.powerplay_runs),
          z: losses.map((d) => d.death_overs_runs),
          mode: 'markers', type: 'scatter3d', name: 'Chasing Won',
          marker: { color: '#ef4444', size: 4, opacity: 0.8 },
          hovertemplate: 'Run Rate: %{x}<br>Powerplay: %{y}<br>Death: %{z}<extra></extra>',
        },
      ]}
      layout={{
        title: { text: '3D: Run Rate vs Powerplay vs Death Overs (Noisy Data)', font: { color: '#f1f5f9' } },
        scene: {
          xaxis: { title: { text: 'Run Rate' }, color: '#94a3b8', gridcolor: '#334155', backgroundcolor: '#1e293b' },
          yaxis: { title: { text: 'Powerplay Runs' }, color: '#94a3b8', gridcolor: '#334155', backgroundcolor: '#1e293b' },
          zaxis: { title: { text: 'Death Over Runs' }, color: '#94a3b8', gridcolor: '#334155', backgroundcolor: '#1e293b' },
          bgcolor: '#0f172a',
        },
        paper_bgcolor: '#1e293b',
        legend: { font: { color: '#f1f5f9' } },
        font: { color: '#f1f5f9' },
      }}
      useResizeHandler
      style={{ width: '100%', height: '100%' }}
      config={{ responsive: true }}
    />
  );
}

// 3D Scatter: Economy vs Score vs Win Rates (noisy_match.csv)
export function Scatter3D_EconomyWinRate({ data }) {
  const wins = data.filter((d) => d.label === 0);
  const losses = data.filter((d) => d.label === 1);

  return (
    <Plot
      data={[
        {
          x: wins.map((d) => d.defending_team_bowling_economy),
          y: wins.map((d) => d.first_innings_score),
          z: wins.map((d) => d.venue_chase_winrate),
          mode: 'markers', type: 'scatter3d', name: 'Defending Won',
          marker: { color: '#3b82f6', size: 4, opacity: 0.8 },
          hovertemplate: 'Economy: %{x:.2f}<br>Score: %{y}<br>Venue WR: %{z:.2f}<extra></extra>',
        },
        {
          x: losses.map((d) => d.defending_team_bowling_economy),
          y: losses.map((d) => d.first_innings_score),
          z: losses.map((d) => d.venue_chase_winrate),
          mode: 'markers', type: 'scatter3d', name: 'Chasing Won',
          marker: { color: '#f97316', size: 4, opacity: 0.8 },
          hovertemplate: 'Economy: %{x:.2f}<br>Score: %{y}<br>Venue WR: %{z:.2f}<extra></extra>',
        },
      ]}
      layout={{
        title: { text: '3D: Bowling Economy vs Score vs Venue Win Rate', font: { color: '#f1f5f9' } },
        scene: {
          xaxis: { title: { text: 'Bowling Economy' }, color: '#94a3b8', gridcolor: '#334155', backgroundcolor: '#1e293b' },
          yaxis: { title: { text: 'First Innings Score' }, color: '#94a3b8', gridcolor: '#334155', backgroundcolor: '#1e293b' },
          zaxis: { title: { text: 'Venue Chase Win Rate' }, color: '#94a3b8', gridcolor: '#334155', backgroundcolor: '#1e293b' },
          bgcolor: '#0f172a',
        },
        paper_bgcolor: '#1e293b',
        legend: { font: { color: '#f1f5f9' } },
        font: { color: '#f1f5f9' },
      }}
      useResizeHandler
      style={{ width: '100%', height: '100%' }}
      config={{ responsive: true }}
    />
  );
}
