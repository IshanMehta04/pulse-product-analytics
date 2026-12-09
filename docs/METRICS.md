# Metrics & measurement | Pulse

Primary: activation conversion = users reaching activation in sequence / users who signed up. Secondary: paid conversion, per-step conversion and week 1–3 retention. Guardrail: percentage of malformed records; no silent inclusion.

## Data definitions
`data/sample.json` contains an array of {user, segment, event, date} records. Dates are YYYY-MM-DD; allowed event names are signup, activated, created_project, paid and active. The observed latest event sets the cohort cutoff.

## Measurement plan
Instrument sample loaded, import accepted/rejected, analysis viewed and export completed if a production version is built. Use unique workspace/session identifiers rather than user names; event telemetry is not implemented in this local prototype. Establish baseline before setting targets. Report denominators and exclude unobservable periods.

## Decision and limitations
Prioritize investigating the largest sequential drop-off before redesigning later steps. Same-day events are ordered using the defined funnel sequence because timestamps are day-granular; validate precise timestamps before making production decisions.

Incomplete instrumentation, same-day ambiguity, changing segment membership and survivorship bias. A conversion sequence does not prove causality.
