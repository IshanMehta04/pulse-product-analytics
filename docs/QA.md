# QA & release checklist | Pulse

## Automated tests
Run `npm test` from repository root (Node 18+). Tests exercise pure calculation and validation functions in `core.mjs`.

## Manual acceptance scenarios
1. **Scenario:** Filter by segment and inspect an ordered, unique-user signup → activation → project → paid funnel.
   - Expected: Duplicate events do not inflate unique-user conversion; prior-stage events are required.
2. **Scenario:** Compare weekly signup cohorts using complete seven-day return windows.
   - Expected: An immature retention cell has no rate until the observation window ends.
3. **Scenario:** Import a validated event array and export funnel counts as CSV.
   - Expected: Filtering recomputes all displayed analyses; imported records with inconsistent segments are rejected.
4. **Scenario:** Inspect event volume and reproduce funnel counts using the SQLite example.
   - Expected: CSV preserves stage counts and rates.
5. Serve the app locally, reload the sample, check no console errors, and confirm CSV headers and values.
6. Import a malformed JSON file, then a valid one; verify recovery and no silent corruption.
7. Check keyboard navigation, labels, narrow viewport and contrast.

## Release risks
Incomplete instrumentation, same-day ambiguity, changing segment membership and survivorship bias. A conversion sequence does not prove causality.

Automated fixture coverage is not a substitute for a real-data audit, user acceptance testing or browser accessibility review. Manual checks are listed as a test plan rather than claims of completed testing.
