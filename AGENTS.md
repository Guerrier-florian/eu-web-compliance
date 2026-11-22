# EU Web Compliance Rules (GDPR, EAA, DSA)

1. **Baseline scan:** Before generating or changing frontend code, run `node skills/eu-web-compliance/scripts/audit-compliance.mjs <target-dir>` (if installed as a skill, resolve the script path from `SKILL.md`). Record the scan scope. If 0 files are scanned, fix the target path or report the coverage gap explicitly.
2. **Triage:** Prioritize `Blocker`, then `High`, then `Medium` findings. Inspect generated markup and network calls for framework- or vendor-specific leaks.
3. **GDPR / ePrivacy:** Keep all non-essential third parties off until explicit per-purpose consent. Use self-hosted/local fonts, inert script placeholders (`type="text/plain"`), and click-to-load facades for embeds (YouTube, Maps). Give "Reject all" equal visual prominence to "Accept all", preserve granular choices, and expose consent withdrawal on every page.
4. **EAA / WCAG 2.1 AA:** Use semantic landmarks, native `<button>`/`<a>`, named controls, labeled inputs, accurate `alt` text, visible `:focus-visible`, skip links, and focus-trapped dialogs. Verify contrast (≥ 4.5:1 text / ≥ 3:1 UI), `prefers-reduced-motion`, and full keyboard navigation.
5. **LCEN / DSA:** Link legal notice, privacy policy, accessibility statement, and applicable sales terms directly from the footer. Confirm jurisdiction and operator details.
6. **Verify:** Apply [consent patterns](skills/eu-web-compliance/references/gdpr-consent-patterns.md) and [accessibility checklist](skills/eu-web-compliance/references/eaa-accessibility-checklist.md), then re-run the audit script.

## Non-negotiable constraints
- Never mark a task complete while `audit-compliance.mjs` exits with `Blocker` findings.
- Never load external fonts (`fonts.googleapis.com`) or analytics scripts before consent.
- Never use clickable `<div>`/`<span>` without proper `role`, `tabIndex`, and keyboard handlers.

Full protocol: [SKILL.md](skills/eu-web-compliance/SKILL.md).
