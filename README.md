# eu-web-compliance · Catch the request before the cookie banner

[![MIT License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
[![Agent Skills Standard](https://img.shields.io/badge/Agent_Skills-standard-6340aa)](https://agentskills.io/specification)
[![Node 18+](https://img.shields.io/badge/auditor-Node_18%2B-347447)](https://nodejs.org/)

A cookie banner can look perfect while a tracking script fires in the page head. Give your coding agent a repeatable way to find that request, fix it, and verify the result. The skill pairs a dependency-free source auditor with implementation patterns for consent, keyboard access and legal footers.

```sh
npx skills add florianguerrier/eu-web-compliance
```

## Before and after

| Before (Standard LLM) | After (With `eu-web-compliance`) |
| --- | --- |
| A banner asks about analytics after the tag manager has started. | The script URL stays inert until the visitor grants analytics. |
| An embedded map loads when it approaches the viewport. | A local button creates the iframe after the matching grant and a click. |
| “Accept all” is prominent. Refusing requires another screen. | Accept, reject and granular choices share the first layer. |
| An icon looks like a button and responds to a mouse. | A named native button works by keyboard and exposes a visible focus ring. |
| A generated footer links to generic legal copy. | Direct links lead to disclosures based on the operator, market and service. |

## Quick Start

1. Install the skill with the command above and select your agent. For an unpublished local checkout, run `npx skills add /absolute/path/to/this/checkout` from the consuming project.
2. Give the agent a target and acceptance criteria. For example, **“Use eu-web-compliance to audit our Next.js checkout. Fix the Blockers, keep Maps off until consent, and report what you verified with the keyboard.”**
3. To reproduce an audit from this repository, run the following command. Point it at your application's source tree. The default target is the current directory.

```sh
node skills/eu-web-compliance/scripts/audit-compliance.mjs ../storefront
```

After installation, use the script inside the installed skill directory. The auditor itself needs only Node.js 18+ and can run offline.

### Example output

For an HTML page with a tracking script on line 2, an image without alt text on line 3 and an ungated map on line 4, the command exits with status 1.

```text
checkout.html:2 [GDPR-BLOCKER] Gate the tracking script before it can load.
checkout.html:3 [EAA-BLOCKER] Add an alt attribute to <img>.
checkout.html:4 [GDPR-HIGH] Replace the live embed with a consent facade.
Scanned: 1 | Blocker: 2 | High: 1 | Medium: 0
Static score: 0% (0/1 files without findings)
```

| Exit | Meaning |
| --- | --- |
| 0 | No detected Blockers. Review High and Medium findings and the number of files scanned. |
| 1 | At least one detected Blocker. |
| 2 | The audit could not complete. Check arguments and filesystem access. |

The score is the percentage of scanned files with no findings. A zero-file scan reports N/A. The scanner reads HTML, JSX, TSX, Vue, Astro and PHP source. It skips node_modules, .git, .next, dist and nested symlinks.

## What needs a browser

Static rules recognize common literal vendor URLs, missing attributes, empty links/buttons and generic click handlers. Dynamic URLs, CSS imports, template branches, component props, labels resolved by ID, client-side SDKs and server-forwarded events require inspection. An id on an input only identifies a possible label association. A framework condition around a live src can produce a finding even when the rendered gate works. Keep the runtime evidence with the report.

Use a fresh browser profile to check requests before consent, after refusal and after withdrawal. Verify focus order, dialog containment, contrast, reduced motion and the footer links on actual routes. WCAG 2.1 AA is the baseline used here. Legal applicability depends on the country, service and operator. The linked rules distinguish France's LCEN disclosures, DSA intermediary duties and EAA service requirements. [Scope and four-step protocol](skills/eu-web-compliance/SKILL.md)

## Compatible Agents

Use the skills installer for **Antigravity, Cursor, Windsurf, Claude Code and Zed**. Select the intended agent at installation so the CLI can choose its discovery path. For a project that reads root instructions, merge the relevant rules from AGENTS.md and keep its referenced skill files available. [Installer support matrix](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) · [Root instructions](AGENTS.md)

## Implementation references

- [Consent patterns for React, Next.js and vanilla JS](skills/eu-web-compliance/references/gdpr-consent-patterns.md)
- [Accessibility checklist with keyboard, form and modal examples](skills/eu-web-compliance/references/eaa-accessibility-checklist.md)
- [Zero-dependency source auditor](skills/eu-web-compliance/scripts/audit-compliance.mjs)

Released under the [MIT License](LICENSE). Copyright 2026 Florian Guerrier.
