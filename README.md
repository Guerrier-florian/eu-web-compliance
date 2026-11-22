<div align="center">
  <img src="assets/banner.jpg" alt="eu-web-compliance Agent Skill" width="100%" />

  <p>
    <img src="https://img.shields.io/badge/Agent_Skill-agentskills.io-EE5B46?style=flat-square&labelColor=14110E" alt="Agent Skills Standard" />
    <img src="https://img.shields.io/badge/Node-18%2B_(Zero_Deps)-14110E?style=flat-square&labelColor=14110E" alt="Node 18+" />
    <img src="https://img.shields.io/badge/License-MIT-14110E?style=flat-square&labelColor=14110E" alt="MIT License" />
  </p>

  <p>
    <strong>Stop shipping non-compliant EU frontends with AI.</strong><br />
    Enforce GDPR/CNIL script blocking, EAA 2025 accessibility (WCAG 2.1 AA), and LCEN/DSA legal footers directly inside your AI coding agent.
  </p>
</div>

---

### Quick Install

```bash
npx skills add Guerrier-florian/eu-web-compliance
```

Compatible with Antigravity, Cursor, Windsurf, Claude Code, Zed, and GitHub Copilot (`SKILL.md` + root `AGENTS.md`).

---

### Why this skill?

| Area | Standard LLM Output | With eu-web-compliance |
| :--- | :--- | :--- |
| **Third-party scripts** | Injects GA4 / Pixel directly in `<head>` | Inert `type="text/plain"` placeholders activated only after explicit consent |
| **Fonts & Embeds** | Loads Google Fonts CDN & raw YouTube `<iframe>` | Self-hosted fonts & click-to-load consent facades |
| **Cookie Banner** | Dark patterns, hidden "Reject" button | Equal first-layer prominence for "Reject all" / "Accept all" + persistent withdrawal |
| **EAA Accessibility** | Clickable `<div>`, missing `alt`, broken focus | Semantic landmarks, native buttons, `:focus-visible`, skip links, focus-trapped modals |
| **Verification** | Guesswork | Zero-dependency CLI scanner (`audit-compliance.mjs`) gating `Blocker` findings |

---

### Built-in Zero-Dependency Scanner

Run the included audit script manually or let your agent execute it automatically before and after every change:

```bash
node skills/eu-web-compliance/scripts/audit-compliance.mjs ./src
```

```text
[GDPR-BLOCKER] src/app/layout.tsx:14 — Active third-party script (googletagmanager.com) without consent gate
[GDPR-HIGH] src/components/Map.tsx:22 — Direct google.com/maps iframe without click-to-load facade
[EAA-BLOCKER] src/components/Header.tsx:31 — Empty <button> missing aria-label or accessible text
Summary: 2 Blockers · 1 High · 0 Medium (Exit code 1)
```

1. **Scan** the target directory and record baseline findings.
2. **Triage** Blocker, High, and Medium issues.
3. **Fix** using `references/gdpr-consent-patterns.md` and `references/eaa-accessibility-checklist.md`.
4. **Verify** zero Blocker findings on re-scan + manual keyboard/network checks.

---

### License

MIT © 2026 [Florian Guerrier](https://florianguerrier.com/)
