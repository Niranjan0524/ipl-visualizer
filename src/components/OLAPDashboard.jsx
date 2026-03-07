import { useState, useMemo } from 'react';
import Plot from 'react-plotly.js';

// ─── Helpers ─────────────────────────────────────────────────────────────────

function getYear(dateStr) {
  return dateStr ? String(dateStr).slice(0, 4) : 'Unknown';
}

function groupBy(arr, fn) {
  return arr.reduce((acc, item) => {
    const k = fn(item);
    if (!acc[k]) acc[k] = [];
    acc[k].push(item);
    return acc;
  }, {});
}

function avgField(arr, field) {
  const vals = arr.map(d => Number(d[field])).filter(v => !isNaN(v) && v > 0);
  return vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : 0;
}

function topN(data, keyFn, n = 12) {
  const counts = {};
  data.forEach(d => {
    const k = keyFn(d);
    if (k) counts[k] = (counts[k] || 0) + 1;
  });
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, n)
    .map(([k]) => k)
    .sort();
}

// ─── Shared Plotly config ─────────────────────────────────────────────────────

const BASE = {
  paper_bgcolor: '#FFFFFF',
  plot_bgcolor: '#F7F9F9',
  font: { color: '#0F1419', size: 12 },
};
const AX = { color: '#536471', gridcolor: '#E1E8ED', zerolinecolor: '#E1E8ED' };

// ─── Sub-components ───────────────────────────────────────────────────────────

function Section({ title, icon, badge, accentColor, description, controls, chartHeight = 380, children }) {
  return (
    <div
      className="rounded-2xl overflow-hidden transition-all duration-200"
      style={{ background: '#FFFFFF', border: '1px solid #E1E8ED', borderLeft: `4px solid ${accentColor}`, boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}
    >
      <div className="px-6 py-5" style={{ borderBottom: '1px solid #E1E8ED' }}>
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          <span className="text-2xl leading-none">{icon}</span>
          <h3 className="text-lg font-bold leading-tight" style={{ color: accentColor }}>{title}</h3>
          <span
            className="text-[0.65rem] font-semibold px-2.5 py-0.5 rounded-full border uppercase tracking-wider"
            style={{ color: accentColor, borderColor: accentColor + '55', backgroundColor: accentColor + '18' }}
          >
            {badge}
          </span>
        </div>
        <p className="text-sm text-white/40 leading-relaxed mb-4">{description}</p>
        <div>{controls}</div>
      </div>
      <div style={{ height: chartHeight, padding: '8px' }}>{children}</div>
    </div>
  );
}

function EmptyHint({ icon = '📊', text }) {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-3" style={{ color: '#AAB8C2' }}>
      <span className="text-4xl opacity-50">{icon}</span>
      <p className="text-sm">{text}</p>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function OLAPDashboard({ data }) {
  // ── Roll Up state ──
  const [rollLevel, setRollLevel] = useState('season');

  // ── Drill Down state ──
  const [ddSeason, setDdSeason] = useState(null);
  const [ddTeam, setDdTeam] = useState(null);

  // ── Slice state ──
  const [sliceVenue, setSliceVenue] = useState('');

  // ── Dice state ──
  const [diceTeam, setDiceTeam] = useState('');
  const [diceVenue, setDiceVenue] = useState('');
  const [diceFrom, setDiceFrom] = useState('');
  const [diceTo, setDiceTo] = useState('');

  // ── Pivot state ──
  const [pivRows, setPivRows] = useState('defending_team');
  const [pivCols, setPivCols] = useState('year');

  // Unique dimension members
  const teams  = useMemo(() => [...new Set(data.map(d => d.defending_team).filter(Boolean))].sort(), [data]);
  const venues = useMemo(() => [...new Set(data.map(d => d.venue).filter(Boolean))].sort(), [data]);
  const years  = useMemo(() => [...new Set(data.map(d => getYear(d.date)).filter(Boolean))].sort(), [data]);

  // ── shared Tailwind class strings ──────────────────────────────────────────
  const BTN = 'px-3.5 py-1.5 rounded-lg border text-sm font-medium cursor-pointer transition-all duration-150 whitespace-nowrap focus:outline-none';
  const BTN_OFF = `${BTN} border-[#E1E8ED] bg-white text-[#536471] hover:border-[#1D9BF0] hover:text-[#1D9BF0]`;
  const BTN_ON  = `${BTN} border-[#1D9BF0] bg-[rgba(29,155,240,0.10)] text-[#1D9BF0] font-semibold`;
  const BTN_PIV = `${BTN} border-[#00875A] bg-[rgba(0,186,124,0.08)] text-[#00875A] font-semibold px-4 hover:bg-[rgba(0,186,124,0.15)] hover:border-[#00875A]`;
  const SEL = 'px-2.5 py-1.5 rounded-lg text-sm cursor-pointer transition-colors duration-150 max-w-[240px] focus:outline-none border border-[#E1E8ED] bg-white text-[#0F1419] focus:border-[#1D9BF0]';
  const LBL = 'text-xs font-medium whitespace-nowrap text-[#536471]';
  const ARR = 'text-[#AAB8C2] text-sm font-medium flex-shrink-0';
  const HINT = 'text-xs italic text-[#AAB8C2]';
  const CHIP = 'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap' + ' ' + 'bg-[rgba(29,155,240,0.10)] border border-[rgba(29,155,240,0.30)] text-[#1D9BF0]';
  const CHIP_P = 'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap' + ' ' + 'bg-[rgba(0,186,124,0.10)] border border-[rgba(0,186,124,0.30)] text-[#00875A]';

  // ── ROLL UP ────────────────────────────────────────────────────────────────
  const rollPlot = useMemo(() => {
    if (rollLevel === 'all') {
      return {
        x: ['All IPL Seasons'],
        y: [avgField(data, 'first_innings_score')],
        colors: ['#1D9BF0'],
        title: 'All-Time Average First Innings Score (rolled up from all seasons)',
      };
    }
    const by = groupBy(data, d => getYear(d.date));
    const xs = Object.keys(by).sort();
    return {
      x: xs,
      y: xs.map(yr => avgField(by[yr], 'first_innings_score')),
      colors: xs.map((_, i) => `hsl(${200 + i * 5}, 80%, ${50 + (i % 3) * 5}%)`),
      title: 'Average First Innings Score — Per Season',
    };
  }, [data, rollLevel]);

  // ── DRILL DOWN ─────────────────────────────────────────────────────────────
  const ddPlot = useMemo(() => {
    if (!ddSeason) {
      const by = groupBy(data, d => getYear(d.date));
      const xs = Object.keys(by).sort();
      return {
        level: 0,
        x: xs,
        y: xs.map(yr => avgField(by[yr], 'first_innings_score')),
        colors: '#1D9BF0',
        title: 'All Seasons — click a bar to drill into that season',
        tip: '%{x}: <b>%{y}</b> avg runs<extra></extra>',
        cd: [],
      };
    }
    if (!ddTeam) {
      const sm = data.filter(d => getYear(d.date) === ddSeason);
      const by = groupBy(sm, d => d.defending_team);
      const xs = Object.keys(by).sort();
      return {
        level: 1,
        x: xs,
        y: xs.map(t => avgField(by[t], 'first_innings_score')),
        colors: '#0a6bb5',
        title: `Season ${ddSeason}: Avg score per team — click a bar to see individual matches`,
        tip: '%{x}: <b>%{y}</b> avg runs<extra></extra>',
        cd: [],
      };
    }
    const ms = data.filter(d => getYear(d.date) === ddSeason && d.defending_team === ddTeam);
    return {
      level: 2,
      x: ms.map((_, i) => `M${i + 1}`),
      y: ms.map(d => d.first_innings_score),
      colors: ms.map(d => (d.label === 0 ? '#1D9BF0' : '#00BA7C')),
      title: `${ddTeam}, ${ddSeason} — Individual match scores (🟦 defending won, 🟢 chasing won)`,
      tip: 'Score: <b>%{y}</b><br>vs %{customdata[0]}<br>%{customdata[1]}<br>%{customdata[2]}<extra></extra>',
      cd: ms.map(d => [d.chasing_team, d.venue, d.label === 0 ? '✅ Defending Won' : '❌ Chasing Won']),
    };
  }, [data, ddSeason, ddTeam]);

  // ── SLICE ──────────────────────────────────────────────────────────────────
  const slicePlot = useMemo(() => {
    if (!sliceVenue) return null;
    const filtered = data.filter(d => d.venue === sliceVenue);
    const by = groupBy(filtered, d => d.defending_team);
    const xs = Object.keys(by).sort();
    return {
      teams: xs,
      scores: xs.map(t => avgField(by[t], 'first_innings_score')),
      wins: xs.map(t => by[t].filter(d => d.label === 0).length),
      counts: xs.map(t => by[t].length),
    };
  }, [data, sliceVenue]);

  // ── DICE ───────────────────────────────────────────────────────────────────
  const diceRows = useMemo(() => {
    const hasFilter = diceTeam || diceVenue || diceFrom || diceTo;
    if (!hasFilter) return null;
    return data.filter(d => {
      const y = Number(getYear(d.date));
      if (diceTeam && d.defending_team !== diceTeam) return false;
      if (diceVenue && d.venue !== diceVenue) return false;
      if (diceFrom && y < Number(diceFrom)) return false;
      if (diceTo && y > Number(diceTo)) return false;
      return true;
    });
  }, [data, diceTeam, diceVenue, diceFrom, diceTo]);

  // ── PIVOT ──────────────────────────────────────────────────────────────────
  const pivDimLabel = { defending_team: 'Defending Team', year: 'Season', venue: 'Venue' };

  const pivPlot = useMemo(() => {
    const fn = dim => (dim === 'year' ? d => getYear(d.date) : d => d[dim]);
    const rf = fn(pivRows);
    const cf = fn(pivCols);
    const rks = pivRows === 'venue' ? topN(data, rf) : [...new Set(data.map(rf).filter(Boolean))].sort();
    const cks = pivCols === 'venue' ? topN(data, cf) : [...new Set(data.map(cf).filter(Boolean))].sort();
    const z = rks.map(r =>
      cks.map(c => {
        const ms = data.filter(d => rf(d) === r && cf(d) === c);
        return ms.length ? avgField(ms, 'first_innings_score') : null;
      })
    );
    return { rks, cks, z };
  }, [data, pivRows, pivCols]);

  // ── JSX ────────────────────────────────────────────────────────────────────
  return (
    <div className="flex flex-col gap-8">

      {/* ═══════════════════════════════════════════════════════════════════════
          1. ROLL UP
      ════════════════════════════════════════════════════════════════════════ */}
      <Section
        title="1. Roll Up"
        icon="⬆️"
        badge="Aggregation"
        accentColor="#1D9BF0"
        description="Climb the dimension hierarchy — aggregate from per-season granularity to a single all-time summary. Roll Up reduces detail and increases abstraction across the data cube."
        controls={
          <div className="flex items-center gap-2 flex-wrap">
            <button className={rollLevel === 'season' ? BTN_ON : BTN_OFF} onClick={() => setRollLevel('season')}>
              📅 By Season
            </button>
            <span className={ARR}>→ Roll Up →</span>
            <button className={rollLevel === 'all' ? BTN_ON : BTN_OFF} onClick={() => setRollLevel('all')}>
              🌐 All Time
            </button>
          </div>
        }
      >
        <Plot
          data={[{
            x: rollPlot.x,
            y: rollPlot.y,
            type: 'bar',
            marker: { color: rollPlot.colors, opacity: 0.87 },
            hovertemplate: '%{x}: <b>%{y}</b> avg runs<extra></extra>',
          }]}
          layout={{
            ...BASE,
            margin: { t: 45, b: 60, l: 65, r: 20 },
            title: { text: rollPlot.title, font: { color: '#0F1419', size: 13 } },
            xaxis: { ...AX, title: { text: rollLevel === 'all' ? '' : 'Season', font: { color: '#536471' } } },
            yaxis: { ...AX, title: { text: 'Avg Score (runs)', font: { color: '#536471' } }, range: [130, 200] },
          }}
          useResizeHandler
          style={{ width: '100%', height: '100%' }}
          config={{ responsive: true, displayModeBar: false }}
        />
      </Section>

      {/* ═══════════════════════════════════════════════════════════════════════
          2. DRILL DOWN
      ════════════════════════════════════════════════════════════════════════ */}
      <Section
        title="2. Drill Down"
        icon="⬇️"
        badge="Navigation"
        accentColor="#00BA7C"
        description="Navigate from coarse to fine granularity. Click a season bar to see team breakdowns, then click a team bar to inspect individual match scores for that team and season."
        controls={
          <div className="flex items-center gap-2 flex-wrap">
            <button className={!ddSeason ? BTN_ON : BTN_OFF} onClick={() => { setDdSeason(null); setDdTeam(null); }}>
              All Seasons
            </button>
            {ddSeason && (
              <>
                <span className={ARR}>›</span>
                <button className={ddSeason && !ddTeam ? BTN_ON : BTN_OFF} onClick={() => setDdTeam(null)}>
                  {ddSeason}
                </button>
              </>
            )}
            {ddTeam && (
              <>
                <span className={ARR}>›</span>
                <button className={BTN_ON}>{ddTeam}</button>
              </>
            )}
            {ddPlot.level < 2 && (
              <span className={HINT}>👆 Click a bar to drill down</span>
            )}
          </div>
        }
      >
        <Plot
          data={[{
            x: ddPlot.x,
            y: ddPlot.y,
            type: 'bar',
            marker: { color: ddPlot.colors, opacity: 0.87 },
            customdata: ddPlot.cd,
            hovertemplate: ddPlot.tip,
          }]}
          layout={{
            ...BASE,
            margin: { t: 50, b: 80, l: 65, r: 20 },
            title: { text: ddPlot.title, font: { color: '#536471', size: 12 } },
            xaxis: { ...AX, tickangle: ddPlot.level === 0 ? 0 : -38 },
            yaxis: {
              ...AX,
              title: {
                text: ddPlot.level === 2 ? 'Score (runs)' : 'Avg Score (runs)',
                font: { color: '#536471' },
              },
            },
          }}
          onClick={e => {
            if (!e.points?.length) return;
            if (ddPlot.level === 0) setDdSeason(String(e.points[0].x));
            else if (ddPlot.level === 1) setDdTeam(String(e.points[0].x));
          }}
          useResizeHandler
          style={{ width: '100%', height: '100%' }}
          config={{ responsive: true, displayModeBar: false }}
        />
      </Section>

      {/* ═══════════════════════════════════════════════════════════════════════
          3. SLICE
      ════════════════════════════════════════════════════════════════════════ */}
      <Section
        title="3. Slice"
        icon="🔪"
        badge="Single-Dimension Filter"
        accentColor="#1D9BF0"
        description="Fix one dimension to get a 2D slice of the data cube. Select a venue to isolate all matches played there and compare team batting performance and wins at that ground."
        controls={
          <div className="flex items-center gap-2 flex-wrap">
            <label className={LBL}>Slice by Venue:</label>
            <select className={SEL} value={sliceVenue} onChange={e => setSliceVenue(e.target.value)}>
              <option value="">— Choose a venue —</option>
              {venues.map(v => <option key={v} value={v}>{v}</option>)}
            </select>
            {sliceVenue && (
              <span className={CHIP}>
                {data.filter(d => d.venue === sliceVenue).length} matches
              </span>
            )}
          </div>
        }
      >
        {!slicePlot
          ? <EmptyHint icon="🔪" text="Select a venue above to slice the data cube" />
          : (
            <Plot
              data={[
                {
                  x: slicePlot.teams,
                  y: slicePlot.scores,
                  type: 'bar',
                  name: 'Avg 1st Innings Score',
                  marker: { color: '#1D9BF0', opacity: 0.87 },
                  hovertemplate: '%{x}<br>Avg Score: <b>%{y}</b> runs<extra></extra>',
                },
                {
                  x: slicePlot.teams,
                  y: slicePlot.wins,
                  type: 'bar',
                  name: 'Wins (defending)',
                  marker: { color: '#00BA7C', opacity: 0.87 },
                  hovertemplate: '%{x}<br>Defending wins: <b>%{y}</b><extra></extra>',
                },
              ]}
              layout={{
                ...BASE,
                margin: { t: 50, b: 95, l: 65, r: 20 },
                barmode: 'group',
                title: { text: `Venue Slice: ${sliceVenue}`, font: { color: '#0F1419', size: 12 } },
                xaxis: { ...AX, tickangle: -40 },
                yaxis: { ...AX, title: { text: 'Value', font: { color: '#536471' } } },
                legend: { font: { color: '#536471' }, bgcolor: 'transparent' },
              }}
              useResizeHandler
              style={{ width: '100%', height: '100%' }}
              config={{ responsive: true, displayModeBar: false }}
            />
          )}
      </Section>

      {/* ═══════════════════════════════════════════════════════════════════════
          4. DICE
      ════════════════════════════════════════════════════════════════════════ */}
      <Section
        title="4. Dice"
        icon="🎲"
        badge="Multi-Dimension Filter"
        accentColor="#00BA7C"
        description="Filter on multiple dimensions simultaneously to extract a sub-cube. Combine a team, venue, and season range to isolate any precise region of the IPL data cube."
        controls={
          <div className="flex items-center gap-3 flex-wrap">
            {[
              { label: 'Team',      val: diceTeam,  set: setDiceTeam,  opts: teams },
              { label: 'Venue',     val: diceVenue, set: setDiceVenue, opts: venues },
              { label: 'From Year', val: diceFrom,  set: setDiceFrom,  opts: years },
              { label: 'To Year',   val: diceTo,    set: setDiceTo,    opts: years },
            ].map(({ label, val, set, opts }) => (
              <div key={label} className="flex items-center gap-1.5">
                <label className={LBL}>{label}</label>
                <select className={SEL} value={val} onChange={e => set(e.target.value)}>
                  <option value="">All</option>
                  {opts.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
            ))}
            {diceRows !== null && (
              <span className={CHIP_P}>
                {diceRows.length} matches in sub-cube
              </span>
            )}
          </div>
        }
      >
        {diceRows === null
          ? <EmptyHint icon="🎲" text="Apply at least one filter to define the sub-cube" />
          : diceRows.length === 0
            ? <EmptyHint icon="🚫" text="No matches match the selected filters" />
            : (
              <Plot
                data={[{
                  x: diceRows.map((_, i) => `M${i + 1}`),
                  y: diceRows.map(d => d.first_innings_score),
                  type: 'bar',
                  marker: { color: diceRows.map(d => d.label === 0 ? '#1D9BF0' : '#00BA7C'), opacity: 0.87 },
                  customdata: diceRows.map(d => [
                    d.defending_team, d.chasing_team, d.venue,
                    getYear(d.date), d.label === 0 ? '✅ Defending Won' : '❌ Chasing Won',
                  ]),
                  hovertemplate:
                    '<b>%{customdata[0]}</b> vs %{customdata[1]}<br>' +
                    '%{customdata[2]}, %{customdata[3]}<br>' +
                    'Score: <b>%{y}</b><br>%{customdata[4]}<extra></extra>',
                }]}
                layout={{
                  ...BASE,
                  margin: { t: 50, b: 55, l: 65, r: 20 },
                  title: {
                    text: `Sub-Cube: ${diceRows.length} matches  (🟦 Defending Won  🟢 Chasing Won)`,
                    font: { color: '#0F1419', size: 12 },
                  },
                  xaxis: { ...AX, title: { text: 'Matches',          font: { color: '#536471' } } },
                  yaxis: { ...AX, title: { text: '1st Innings Score', font: { color: '#536471' } } },
                }}
                useResizeHandler
                style={{ width: '100%', height: '100%' }}
                config={{ responsive: true, displayModeBar: false }}
              />
            )}
      </Section>

      {/* ═══════════════════════════════════════════════════════════════════════
          5. PIVOT
      ════════════════════════════════════════════════════════════════════════ */}
      <Section
        title="5. Pivot"
        icon="🔄"
        badge="Dimension Rotation"
        accentColor="#1D9BF0"
        description="Rotate the data cube by swapping row and column dimensions. The heatmap shows average first innings score across any two dimensions — hit Pivot to transpose the view instantly."
        chartHeight={460}
        controls={
          <div className="flex items-center gap-2 flex-wrap">
            <label className={LBL}>Rows:</label>
            <select
              className={SEL}
              value={pivRows}
              onChange={e => { if (e.target.value !== pivCols) setPivRows(e.target.value); }}
            >
              <option value="defending_team">Defending Team</option>
              <option value="year">Season</option>
              <option value="venue">Venue (top 12)</option>
            </select>
            <label className={LBL}>Cols:</label>
            <select
              className={SEL}
              value={pivCols}
              onChange={e => { if (e.target.value !== pivRows) setPivCols(e.target.value); }}
            >
              <option value="year">Season</option>
              <option value="defending_team">Defending Team</option>
              <option value="venue">Venue (top 12)</option>
            </select>
            <button
              className={BTN_PIV}
              onClick={() => { const t = pivRows; setPivRows(pivCols); setPivCols(t); }}
            >
              ⇄ Pivot (Swap Axes)
            </button>
          </div>
        }
      >
        <Plot
          data={[{
            z: pivPlot.z,
            x: pivPlot.cks,
            y: pivPlot.rks,
            type: 'heatmap',
            colorscale: [
              [0,    '#EBF5FB'],
              [0.25, '#AED6F1'],
              [0.5,  '#5DADE2'],
              [0.75, '#1D9BF0'],
              [1,    '#0d6fab'],
            ],
            hoverongaps: false,
            hovertemplate:
              `${pivDimLabel[pivRows]}: <b>%{y}</b><br>` +
              `${pivDimLabel[pivCols]}: <b>%{x}</b><br>` +
              `Avg Score: <b>%{z}</b> runs<extra></extra>`,
            colorbar: {
              tickfont: { color: '#536471' },
              title: { text: 'Avg Score', font: { color: '#536471', size: 11 } },
            },
          }]}
          layout={{
            ...BASE,
            margin: { t: 55, b: 100, l: 185, r: 80 },
            title: {
              text: `Pivot: ${pivDimLabel[pivRows]} × ${pivDimLabel[pivCols]} — Avg First Innings Score`,
              font: { color: '#0F1419', size: 13 },
            },
            xaxis: {
              ...AX,
              tickangle: -45,
              title: { text: pivDimLabel[pivCols], font: { color: '#536471' } },
            },
            yaxis: {
              ...AX,
              automargin: true,
              title: { text: pivDimLabel[pivRows], font: { color: '#536471' } },
            },
          }}
          useResizeHandler
          style={{ width: '100%', height: '100%' }}
          config={{ responsive: true, displayModeBar: false }}
        />
      </Section>

    </div>
  );
}
