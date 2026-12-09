# Pulse | Product analytics

A working, dependency-free product portfolio prototype.

## Product problem
PMs need to identify the step losing users and distinguish early engagement problems from acquisition problems.

## What it does
- Filter by segment and inspect an ordered, unique-user signup → activation → project → paid funnel.
- Compare weekly signup cohorts using complete seven-day return windows.
- Import a validated event array and export funnel counts as CSV.
- Inspect event volume and reproduce funnel counts using the SQLite example.

## Run locally

Use Node.js 18+ for tests and Python 3 for the local static server.

```bash
python -m http.server 8000
```

Open http://localhost:8000 in a browser. No API key, external service or package installation is required. To run automated checks:

```bash
npm test
```

## Data contract
`data/sample.json` contains an array of {user, segment, event, date} records. Dates are YYYY-MM-DD; allowed event names are signup, activated, created_project, paid and active. The observed latest event sets the cohort cutoff.

## Product artifacts
- [Case study](docs/CASE_STUDY.md)
- [Product requirements](docs/PRD.md)
- [Discovery plan](docs/DISCOVERY.md)
- [Roadmap](docs/ROADMAP.md)
- [Metrics definitions](docs/METRICS.md)
- [QA & test plan](docs/QA.md)

## Scope & limitations
Incomplete instrumentation, same-day ambiguity, changing segment membership and survivorship bias. A conversion sequence does not prove causality.

This is an independent portfolio concept using synthetic data, not a commissioned product or a production case study. Proposed targets and research activities have not been measured with real customers.
