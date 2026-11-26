---
name: eu-web-compliance
description: Audit and generate Next.js, React, and HTML frontends for EU web compliance. Use for GDPR, CNIL, cookie consent, EAA, WCAG, and legal footer reviews.
---

# EU web compliance

Apply the same protocol to existing code and new components. For a new project, record the initial empty scan, implement the feature, then audit the resulting source. Treat the severity levels as engineering priorities. Determine legal applicability from the operator, country, audience and service.

## Four-step workflow

1. **Scan the target (heuristic static check).** From this repository run `node skills/eu-web-compliance/scripts/audit-compliance.mjs <target-dir>`. After installation, resolve `scripts/audit-compliance.mjs` relative to this SKILL.md and pass the application directory explicitly. Record the command, file count and findings. An empty scan provides no coverage. If scanning fails, resolve the path or read error and repeat. The script flags heuristic static patterns only; it does not execute code or establish runtime consent gating or full WCAG/EAA conformance.
2. **Triage by severity.** A **Blocker** is an active tracker before consent or a critical access barrier such as an unnamed control. **High** includes live third-party embeds, remote fonts, unequal refusal or missing applicable disclosures. **Medium** includes fragile custom interactions. Escalate a keyboard barrier that prevents checkout to Blocker. Record file/line or route, evidence and proposed fix. Confirm framework bindings, accessible names and vendor gates in the rendered application.
3. **Fix the cause.** Use the [consent patterns](references/gdpr-consent-patterns.md) and [accessibility checklist](references/eaa-accessibility-checklist.md). Apply the footer contract below. Make essential routes work with optional processing refused. For dynamically loaded resources verify SSR markup, hydration, navigation and the tag manager configuration.
4. **Re-scan and verify at runtime.** Run the same command again. A `100%` clean-file rate only means zero heuristic static findings in the scanned files; it is not a compliance or runtime pass. Inspect the browser network/storage on fresh entry, refusal, per-purpose acceptance and withdrawal. Test keyboard-only journeys, accessible names, contrast and legal links. Report before/after counts, outstanding High/Medium findings, any static false positives with evidence, and manual checks performed or pending. Track confirmed runtime Blockers separately and resolve them before sign-off.

## Footer contract

Render ordinary links in the shared footer, one click from every public page including checkout. Use stable URLs, descriptive localized link text and public server-renderable content. This project uses four page slots. Record the reason for any inapplicable slot in the audit.

| Page | Supply from the operator |
| --- | --- |
| Legal notice (Mentions légales) | Identify the publisher, legal form, registration, contact, publication director and host as applicable under French law. |
| Privacy policy (Politique de confidentialité) | Identify controller, purposes, lawful bases, recipients, transfers, retention, rights, complaint and contact channels. Link to the relevant notice at each collection point. |
| Accessibility statement (Déclaration d’accessibilité) | Identify scope, assessment date/method, known barriers, alternatives, feedback and applicable recourse. For EAA-covered services, also explain service accessibility in the terms or equivalent document. Use verified audit results. |
| Terms of sale (CGV) | For applicable sales flows cover seller, prices, payment, delivery, withdrawal, guarantees and disputes. Surface terms before the order is placed. |

For a French consumer storefront, render the applicable destinations in the base layout. Give each destination its own title, h1, dated content and contact route. Verify each URL returns the intended page with optional scripts disabled.

```html
<footer lang="fr">
  <nav aria-label="Informations légales">
    <a href="/mentions-legales">Mentions légales</a>
    <a href="/confidentialite">Politique de confidentialité</a>
    <a href="/accessibilite">Déclaration d’accessibilité</a>
    <a href="/conditions-generales-de-vente">Conditions générales de vente</a>
  </nav>
</footer>
```

Inspect the operator's jurisdiction. LCEN is French. Check DSA intermediary status before adding points of contact, terms on moderation or notice-and-action mechanisms. An ordinary merchant selling its own products and a marketplace can have different duties. Assess EAA service scope and exemptions, including service-providing microenterprises. Ask the owner for missing facts and flag incomplete content before release.

## Prohibited anti-patterns

- Fetching optional scripts, tag managers, pixels, thumbnails or embeds during SSR, hydration or prefetch before the relevant grant. An inert placeholder has no live network URL.
- Loading Google Fonts from its CDN without a deliberate consent gate. Prefer local font files and local CSS. Remove vendor preconnects.
- Preselecting optional checkboxes, accepting on scroll/dismissal, bundling unrelated purposes, or hiding “Reject all” behind settings. Give refusal and acceptance equal first-layer prominence.
- Treating a clickable div or span as a button. Use native buttons for actions and links for navigation. A role alone supplies no keyboard behavior.
- Removing focus outlines without a visible replacement, trapping focus outside a modal, or inventing conformance claims and legal identities.

## Authorities

Use the official guidance for the applicable service and country. [French website disclosures](https://entreprendre.service-public.gouv.fr/vosdroits/F37351) · [French online sales](https://entreprendre.service-public.gouv.fr/vosdroits/F23455) · [GDPR transparency](https://www.cnil.fr/fr/conformite-rgpd-information-des-personnes-et-transparence) · [Digital Services Act, Articles 11–16](https://eur-lex.europa.eu/eli/reg/2022/2065/oj/eng) · [European Accessibility Act, Articles 2, 4, 13 and Annex V](https://eur-lex.europa.eu/eli/dir/2019/882/oj/eng) · [French accessibility statement](https://accessibilite.numerique.gouv.fr/obligations/declaration-accessibilite/)
