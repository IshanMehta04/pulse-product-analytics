# Pulse — Product case study

## Context and opportunity
PMs need to identify the step losing users and distinguish early engagement problems from acquisition problems.

**Target user:** Growth PM at a self-serve B2B SaaS product; analyst who checks tracking quality.

**Job to be done:** When reviewing a launch, tell me where users drop off and which signup cohorts return, so I can prioritize the next improvement.

## Solution and tradeoffs
- Filter by segment and inspect an ordered, unique-user signup → activation → project → paid funnel.
- Compare weekly signup cohorts using complete seven-day return windows.
- Import a validated event array and export funnel counts as CSV.
- Inspect event volume and reproduce funnel counts using the SQLite example.

**Key decision:** Prioritize investigating the largest sequential drop-off before redesigning later steps. Same-day events are ordered using the defined funnel sequence because timestamps are day-granular; validate precise timestamps before making production decisions.

## Evaluation
Prototype evaluation: compare drop-off ordering and maturity against hand-calculated fixtures, then run five synthetic-data scenario reviews. Target: 100% correct known fixture counts and four of five participants finding the largest drop-off within two minutes (not measured).

## Limitations and iteration
Incomplete instrumentation, same-day ambiguity, changing segment membership and survivorship bias. A conversion sequence does not prove causality.

Next: timestamped event instrumentation and date range controls; then experiment annotation and tracking QA; later warehouse integrations.

The prototype demonstrates the workflow on synthetic inputs; results do not represent actual business impact. See [requirements](PRD.md) for acceptance and [metrics](METRICS.md) for measurement.
