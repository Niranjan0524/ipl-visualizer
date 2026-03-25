import Plot from 'react-plotly.js';

const CW  = '#1D9BF0';   // Defending Won � Twitter blue
const CL  = '#00BA7C';   // Chasing Won   � Twitter green

function getThemeColors() {
  if (typeof window === 'undefined') {
    return { PB: '#FFFFFF', AC: '#536471', GC: '#E1E8ED', BG3: '#F7F9F9', PL3: '#F7F9F9', TX: '#0F1419' };
  }
  const styles = getComputedStyle(document.documentElement);
  const read = (name, fallback) => styles.getPropertyValue(name).trim() || fallback;
  return {
    PB: read('--surface-1', '#FFFFFF'),
    AC: read('--text-muted', '#536471'),
    GC: read('--border-color', '#E1E8ED'),
    BG3: read('--bg-page', '#F7F9F9'),
    PL3: read('--bg-page', '#F7F9F9'),
    TX: read('--text-primary', '#0F1419'),
  };
}

export function Scatter3D_PowerplayDeathScore({ data }) {
  const { PB, AC, GC, BG3, PL3, TX } = getThemeColors();
  const wins   = data.filter((d) => d.label === 0);
  const losses = data.filter((d) => d.label === 1);
  return (
    <Plot
      data={[
        { x: wins.map((d) => d.powerplay_runs), y: wins.map((d) => d.death_runs),   z: wins.map((d) => d.first_innings_score),
          mode: 'markers', type: 'scatter3d', name: 'Defending Won', marker: { color: CW, size: 4, opacity: 0.8 },
          hovertemplate: 'Powerplay: %{x}<br>Death: %{y}<br>Score: %{z}<extra></extra>' },
        { x: losses.map((d) => d.powerplay_runs), y: losses.map((d) => d.death_runs), z: losses.map((d) => d.first_innings_score),
          mode: 'markers', type: 'scatter3d', name: 'Chasing Won',   marker: { color: CL, size: 4, opacity: 0.8 },
          hovertemplate: 'Powerplay: %{x}<br>Death: %{y}<br>Score: %{z}<extra></extra>' },
      ]}
      layout={{
        title: { text: '3D: Powerplay vs Death Runs vs Total Score', font: { color: TX } },
        scene: {
          xaxis: { title: { text: 'Powerplay Runs'     }, color: AC, gridcolor: GC, backgroundcolor: BG3 },
          yaxis: { title: { text: 'Death Runs'         }, color: AC, gridcolor: GC, backgroundcolor: BG3 },
          zaxis: { title: { text: 'First Innings Score'}, color: AC, gridcolor: GC, backgroundcolor: BG3 },
          bgcolor: PL3,
        },
        paper_bgcolor: PB, legend: { font: { color: TX } }, font: { color: TX },
      }}
      useResizeHandler style={{ width: '100%', height: '100%' }} config={{ responsive: true }}
    />
  );
}

export function Scatter3D_SixesFoursDots({ data }) {
  const { PB, AC, GC, BG3, PL3, TX } = getThemeColors();
  const hasSFD = data.filter((d) => d.sixes != null && d.fours != null && d.dot_balls != null);
  const wins   = hasSFD.filter((d) => d.label === 0);
  const losses = hasSFD.filter((d) => d.label === 1);
  return (
    <Plot
      data={[
        { x: wins.map((d) => d.sixes),   y: wins.map((d) => d.fours),   z: wins.map((d) => d.dot_balls),
          mode: 'markers', type: 'scatter3d', name: 'Defending Won', marker: { color: CW, size: 4, opacity: 0.8 },
          hovertemplate: 'Sixes: %{x}<br>Fours: %{y}<br>Dots: %{z}<extra></extra>' },
        { x: losses.map((d) => d.sixes), y: losses.map((d) => d.fours), z: losses.map((d) => d.dot_balls),
          mode: 'markers', type: 'scatter3d', name: 'Chasing Won',   marker: { color: CL, size: 4, opacity: 0.8 },
          hovertemplate: 'Sixes: %{x}<br>Fours: %{y}<br>Dots: %{z}<extra></extra>' },
      ]}
      layout={{
        title: { text: '3D: Sixes vs Fours vs Dot Balls', font: { color: TX } },
        scene: {
          xaxis: { title: { text: 'Sixes'    }, color: AC, gridcolor: GC, backgroundcolor: BG3 },
          yaxis: { title: { text: 'Fours'    }, color: AC, gridcolor: GC, backgroundcolor: BG3 },
          zaxis: { title: { text: 'Dot Balls'}, color: AC, gridcolor: GC, backgroundcolor: BG3 },
          bgcolor: PL3,
        },
        paper_bgcolor: PB, legend: { font: { color: TX } }, font: { color: TX },
      }}
      useResizeHandler style={{ width: '100%', height: '100%' }} config={{ responsive: true }}
    />
  );
}

export function Scatter3D_NoisyRunrates({ data }) {
  const { PB, AC, GC, BG3, PL3, TX } = getThemeColors();
  const wins   = data.filter((d) => d.label === 0);
  const losses = data.filter((d) => d.label === 1);
  return (
    <Plot
      data={[
        { x: wins.map((d) => d.run_rate),   y: wins.map((d) => d.powerplay_runs),   z: wins.map((d) => d.death_overs_runs),
          mode: 'markers', type: 'scatter3d', name: 'Defending Won', marker: { color: CW, size: 4, opacity: 0.8 },
          hovertemplate: 'Run Rate: %{x}<br>Powerplay: %{y}<br>Death: %{z}<extra></extra>' },
        { x: losses.map((d) => d.run_rate), y: losses.map((d) => d.powerplay_runs), z: losses.map((d) => d.death_overs_runs),
          mode: 'markers', type: 'scatter3d', name: 'Chasing Won',   marker: { color: CL, size: 4, opacity: 0.8 },
          hovertemplate: 'Run Rate: %{x}<br>Powerplay: %{y}<br>Death: %{z}<extra></extra>' },
      ]}
      layout={{
        title: { text: '3D: Run Rate vs Powerplay vs Death Overs (Noisy Data)', font: { color: TX } },
        scene: {
          xaxis: { title: { text: 'Run Rate'       }, color: AC, gridcolor: GC, backgroundcolor: BG3 },
          yaxis: { title: { text: 'Powerplay Runs' }, color: AC, gridcolor: GC, backgroundcolor: BG3 },
          zaxis: { title: { text: 'Death Over Runs'}, color: AC, gridcolor: GC, backgroundcolor: BG3 },
          bgcolor: PL3,
        },
        paper_bgcolor: PB, legend: { font: { color: TX } }, font: { color: TX },
      }}
      useResizeHandler style={{ width: '100%', height: '100%' }} config={{ responsive: true }}
    />
  );
}

export function Scatter3D_EconomyWinRate({ data }) {
  const { PB, AC, GC, BG3, PL3, TX } = getThemeColors();
  const wins   = data.filter((d) => d.label === 0);
  const losses = data.filter((d) => d.label === 1);
  return (
    <Plot
      data={[
        { x: wins.map((d) => d.defending_team_bowling_economy),   y: wins.map((d) => d.first_innings_score),   z: wins.map((d) => d.venue_chase_winrate),
          mode: 'markers', type: 'scatter3d', name: 'Defending Won', marker: { color: CW, size: 4, opacity: 0.8 },
          hovertemplate: 'Economy: %{x:.2f}<br>Score: %{y}<br>Venue WR: %{z:.2f}<extra></extra>' },
        { x: losses.map((d) => d.defending_team_bowling_economy), y: losses.map((d) => d.first_innings_score), z: losses.map((d) => d.venue_chase_winrate),
          mode: 'markers', type: 'scatter3d', name: 'Chasing Won',   marker: { color: CL, size: 4, opacity: 0.8 },
          hovertemplate: 'Economy: %{x:.2f}<br>Score: %{y}<br>Venue WR: %{z:.2f}<extra></extra>' },
      ]}
      layout={{
        title: { text: '3D: Bowling Economy vs Score vs Venue Win Rate', font: { color: TX } },
        scene: {
          xaxis: { title: { text: 'Bowling Economy'      }, color: AC, gridcolor: GC, backgroundcolor: BG3 },
          yaxis: { title: { text: 'First Innings Score'  }, color: AC, gridcolor: GC, backgroundcolor: BG3 },
          zaxis: { title: { text: 'Venue Chase Win Rate' }, color: AC, gridcolor: GC, backgroundcolor: BG3 },
          bgcolor: PL3,
        },
        paper_bgcolor: PB, legend: { font: { color: TX } }, font: { color: TX },
      }}
      useResizeHandler style={{ width: '100%', height: '100%' }} config={{ responsive: true }}
    />
  );
}
