# Service Status Dashboard – Assessment Notes

## Links & Evidence
- **Repository URL:** https://github.com/sanjaikumarkaleeswaran/Hands-on-Assignment-4---DevOps-Deploy
- **Live GitHub Pages URL:** https://sanjaikumarkaleeswaran.github.io/Hands-on-Assignment-4---DevOps-Deploy/
- **Run 1 (Baseline v1):** https://sanjaikumarkaleeswaran.github.io/Hands-on-Assignment-4---DevOps-Deploy/
- **Run 2 (Blocked v2):** https://sanjaikumarkaleeswaran.github.io/Hands-on-Assignment-4---DevOps-Deploy/
- **Run 3 (Deployed v2):** https://sanjaikumarkaleeswaran.github.io/Hands-on-Assignment-4---DevOps-Deploy/
- **Live Site Verification After Run 2:** After Run 2 failed at the form ID check and skipped the `deploy` job, refreshing the live GitHub Pages URL confirmed that **Release v1** remained active with Payments API still shown as Degraded.

---

## Browser Test Results (Release v2)

| Check | Expected Result | Actual Result | Status |
| :--- | :--- | :--- | :--- |
| Select **Degraded** filter | Empty-state message (`No services match this status.`) appears | Displayed `No services match this status.` while keeping `2 Operational, 0 Degraded, 1 Outage` in the banner | Pass |
| Select **Operational** on v2 | Employee Portal and Payments API appear | Both Employee Portal and Payments API rendered with Operational badges | Pass |
| Select **Outage**, then **All statuses** on v2 | Notification Service appears first, then all 3 services return | Notification Service showed alone under Outage; all 3 services restored under All statuses | Pass |
| Submit with no service & spaces only | Both service and summary errors appear | Displayed field errors beside both inputs and retained entered spaces | Pass |
| Select **Payments API** & enter `Payment dashboard failed to load.` | Shows `Demo report accepted for Payments API.` | Cleared errors and displayed `Demo report accepted for Payments API.` | Pass |

---

## Failed Check, Root Cause & Fix
- **Failed Check:** `Check required heading text and form ID` in the `validate-and-package` job during Run 2.
- **Root Cause:** The HTML `<form>` element ID was changed from `incident-form` to `incident-preview`, causing the CI regex check (`<form[^>]*id=["']incident-form["']`) to exit with code `1` and block artifact upload and deployment.
- **Fix:** Restored the `<form>` ID back to `incident-form` in `site/index.html` (and its matching selector in `site/app.js`) and pushed a new commit to `main`, allowing validation and Pages deployment to succeed.

---

## Rollback Explanation
If a defective release is already deployed to production, you can roll back cleanly by running `git revert <bad-commit-sha>` on the `main` branch and pushing the revert commit. This preserves Git history while triggering the GitHub Actions pipeline to validate, package, and redeploy the previous known-good version automatically.

---

## Verification of AI-Generated Behavior
During initial code generation, the AI placed the status filter inside the `<form>` element and recalculated the top summary banner counts from the *filtered* array rather than the full `servicesData` array. I corrected the layout so the filter sits directly above the service table and updated `renderSummaryCounts()` to always compute totals from `servicesData` regardless of the active filter.
