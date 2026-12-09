# Product requirements | Pulse

Status: implemented prototype; future releases are proposals.

## Objective
When reviewing a launch, tell me where users drop off and which signup cohorts return, so I can prioritize the next improvement.

## Functional scope and acceptance criteria
| Priority | User story | Acceptance criteria |
|---|---|---|
| P0 | As the target user, I want to filter by segment and inspect an ordered, unique-user signup → activation → project → paid funnel. | Duplicate events do not inflate unique-user conversion; prior-stage events are required. |
| P0 | As the target user, I want to compare weekly signup cohorts using complete seven-day return windows. | An immature retention cell has no rate until the observation window ends. |
| P0 | As the target user, I want to import a validated event array and export funnel counts as CSV. | Filtering recomputes all displayed analyses; imported records with inconsistent segments are rejected. |
| P0 | As the target user, I want to inspect event volume and reproduce funnel counts using the SQLite example. | CSV preserves stage counts and rates. |

## Nonfunctional requirements
- Browser-based, no account or server-side storage needed; use sample data on first load.
- Validate inputs, surface actionable errors and preserve meaning of undefined metrics.
- Keyboard-accessible native form controls; responsive tables and readable labels.
- No real customer identifiers or credentials required for demonstration.

## Out of scope
Production authentication, shared workspaces, integrations, live ingestion and guarantees of production-scale performance.

## Launch gate
Core calculation tests green; sample workflow and invalid input reviewed; metric semantics documented. Production rollout requires research, accessibility assessment, security review and real-data validation.
