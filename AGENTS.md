# Frontend rules for agents

1. Before generating or changing frontend code, run `node skills/eu-web-compliance/scripts/audit-compliance.mjs <target-dir>` from this checkout. In an installed skill, resolve the script from SKILL.md. Record the scan scope and baseline.
2. Triage Blocker, High and Medium findings. Inspect generated markup and network activity for framework- or vendor-specific behavior.
3. Keep optional third parties off until an explicit per-purpose grant. Use local fonts, inert script placeholders and click-to-load media. Give “Reject all” equal prominence with “Accept all”. Preserve granular choices and make withdrawal available from every page.
4. Use semantic landmarks, native links and buttons, named controls, labeled inputs, appropriate alt text, visible keyboard focus, skip links and accessible dialogs. Test contrast, reduced motion and the complete keyboard journey.
5. Link the legal notice, privacy policy, accessibility information and applicable sales terms directly from the footer. Verify jurisdiction, service scope and business details with the operator. Check DSA duties for intermediaries.
6. Apply the [consent patterns](skills/eu-web-compliance/references/gdpr-consent-patterns.md) and [accessibility checklist](skills/eu-web-compliance/references/eaa-accessibility-checklist.md). Re-run the same scan, resolve Blockers and report remaining findings and manual evidence. Zero scanned files requires a corrected target or explicit coverage gap.

The full protocol lives in [SKILL.md](skills/eu-web-compliance/SKILL.md).
