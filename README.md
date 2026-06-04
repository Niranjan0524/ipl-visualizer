# IPL Data Mining Dashboard

An interactive React dashboard for exploring Indian Premier League (IPL) match data through data mining, visual analytics, and OLAP operations. The project uses raw match statistics and engineered features to study how first-innings performance, venue behavior, team history, and chasing conditions relate to match outcomes.

## What This Project Does

This project turns IPL match data into an interactive analysis tool. Instead of only showing static charts, it lets users compare raw match attributes, engineered model features, and multi-dimensional OLAP views in one browser-based dashboard.

The dashboard focuses on a binary match outcome:

- `label = 0`: defending team won
- `label = 1`: chasing team won

It helps answer questions such as:

- Does a higher first-innings score usually lead to a defending win?
- How do powerplay runs and death-over runs affect the final score?
- Do venues with higher chase win rates favor chasing teams?
- How do teams perform across seasons, venues, and match situations?
- How can OLAP operations such as roll up, drill down, slice, dice, and pivot simplify IPL analysis?

## Why It Is Important

Cricket outcomes depend on many interacting factors: score, wickets, venue, toss, team strength, powerplay performance, death-over scoring, and historical chasing success. A dashboard like this is useful because it makes those relationships visible.

For a data mining project, this is important because it connects the complete workflow:

- data collection and cleaning
- feature engineering
- exploratory data analysis
- outcome comparison
- multi-dimensional analysis
- visual interpretation of patterns useful for prediction

The project also demonstrates how sports analytics can support better decision-making for teams, analysts, fans, and researchers.

## Dataset

The project uses two CSV datasets:

| File | Description |
| --- | --- |
| `matches.csv` | Raw IPL match-level dataset containing teams, venues, scores, wickets, powerplay/death-over statistics, boundaries, toss information, and final outcome label. |
| `noisy_match.csv` | Engineered feature dataset containing derived attributes such as run rate, score compared with venue average, venue chase win rate, team chase win rate, and bowling economy features. |

### Dataset Summary

| Metric | Value |
| --- | ---: |
| Match rows | 1,146 |
| Engineered/noisy rows | 1,246 |
| Seasons covered | 2008-2025 |
| Teams represented | 19 |
| Venues represented | 59 |
| Defending wins | 525 |
| Chasing wins | 621 |
| Average first-innings score | 167.28 |
| Minimum first-innings score | 67 |
| Maximum first-innings score | 287 |

## How It Is Done

The project is implemented as a Vite + React application.

1. CSV files are placed in `public` so they can be loaded by the browser.
2. The custom `useCSV` hook fetches each CSV file and parses it using PapaParse.
3. React state is used to switch between dashboard tabs and manage user-selected filters.
4. Plotly renders 2D charts, 3D scatter plots, histograms, box plots, bar charts, and heatmaps.
5. OLAP operations are implemented directly in React using grouping, filtering, aggregation, and pivot-style transformations.
6. The dashboard provides light/dark theme support and responsive layouts for interactive exploration.

## Main Features

- Overview dashboard with key dataset statistics.
- 2D visualizations for raw match data:
  - score distribution
  - win/loss distribution
  - powerplay runs vs first-innings score
  - death-over runs vs first-innings score
  - wickets lost by outcome
  - sixes vs fours
- 2D visualizations for engineered features:
  - run rate distribution
  - score vs venue average
  - venue chase win rate vs team chase win rate
- 3D visualizations:
  - powerplay runs, death-over runs, and total score
  - sixes, fours, and dot balls
  - run rate, powerplay runs, and death-over runs
  - bowling economy, first-innings score, and venue chase win rate
- OLAP dashboard:
  - Roll Up: aggregate season-level data into all-time summaries
  - Drill Down: move from season to team to individual matches
  - Slice: filter the data cube by one dimension such as venue
  - Dice: filter by multiple dimensions such as team, venue, and year range
  - Pivot: rotate dimensions to compare average scores across teams, seasons, and venues

## Results and Observations

The analysis shows that chasing teams won more matches in the dataset than defending teams, with 621 chasing wins compared to 525 defending wins. This suggests that IPL conditions often give chasing teams a meaningful advantage, especially when venue behavior, toss, dew, and target clarity are considered.

The average first-innings score is about 167 runs, but scores vary widely from 67 to 287. This makes first-innings score an important feature, but not the only deciding factor. The dashboard helps show that powerplay runs, wickets lost, death-over acceleration, boundaries, venue average, and historical chase win rate also influence the final outcome.

The engineered dataset is especially useful for predictive modeling because it converts raw cricket statistics into more informative features such as run rate, score compared with venue average, venue chase win rate, and team-specific chase history.

## Tech Stack

- React 19
- Vite
- Plotly.js
- react-plotly.js
- PapaParse
- Tailwind CSS
- ESLint

## Project Structure

```text
.
|-- public
|   |-- matches.csv
|   `-- noisy_match.csv
|-- src
|   |-- components
|   |   |-- Charts2D.jsx
|   |   |-- Charts3D.jsx
|   |   `-- OLAPDashboard.jsx
|   |-- hooks
|   |   `-- useCSV.js
|   |-- App.jsx
|   |-- App.css
|   `-- main.jsx
|-- README.md
|-- package.json
|-- package-lock.json
|-- index.html
`-- vite.config.js
```

## How To Run

Open a terminal in this folder and install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Then open the local URL shown by Vite, usually:

```text
http://localhost:5173
```

## Available Scripts

```bash
npm run dev
```

Runs the app in development mode.

```bash
npm run build
```

Creates a production build.

```bash
npm run preview
```

Previews the production build locally.

```bash
npm run lint
```

Runs ESLint checks.

## Future Scope

- Add machine learning model training and evaluation inside the project.
- Compare classifiers such as logistic regression, random forest, SVM, and XGBoost.
- Show accuracy, precision, recall, F1-score, ROC curve, and confusion matrix.
- Add filters for individual teams, seasons, and venues across all charts.
- Add downloadable chart images and filtered CSV export.
- Connect the dashboard to a live backend or database for larger datasets.

## Conclusion

This project demonstrates how IPL data can be transformed into meaningful visual insights using data mining and OLAP techniques. It combines raw match analysis, engineered feature exploration, and interactive visual dashboards to explain patterns behind defending and chasing wins in IPL matches.
