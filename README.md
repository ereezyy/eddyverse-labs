# Eddyverse Labs — Commercial Landing Page Collection

Eight landing pages plus a pilot-inquiry page, built as a static, responsive site.

## Pages

- `index.html` — portfolio overview
- `verify.html` — AI Agent Verification service
- `proofchain.html` — ProofChain accountability API
- `command.html` — governed agent execution control
- `ops.html` — managed agent operations
- `lisa.html` — Lisa Voice API
- `persona.html` — adaptive character SDK
- `compliance.html` — agent behavior evaluation
- `contact.html` — client-side inquiry generator (NOT a live submission form)

## View locally

Run `python -m http.server 8080` in this folder and open `http://localhost:8080`.

## Important launch gates

1. This is a **commercial concept / pilot site**. The pages do not claim services are currently in production.
2. Contact form currently **does not send or retain inquiries**. It generates a text inquiry locally; integrate a real CRM/form endpoint and spam protections before publication.
3. Replace `Eddyverse Labs` if a different legal/brand name is desired; verify trademarks and domain availability.
4. Validate prices, product contracts, availability, security/privacy policy, billing, accessibility, browser QA, and terms before accepting money.
5. External Google Fonts can be self-hosted if needed; fallback fonts are configured.
6. Product diagrams are **illustrative**; example statuses and graphs are not evidence of operational performance.
7. Repositories remain untouched. No services or payments are provisioned.

## Implementation

- Plain HTML5/CSS3 and small vanilla JavaScript.
- Seven visually distinct product treatments using shared responsive design system.
- Mobile navigation, interactive FAQ, pilot inquiry drafting/copy/download.
- No build step or runtime dependencies for deployment.
- Site generator source (`build.py`) and product content (`products.json`) included for easy revision. To revise product copy, edit values in `build.py` (currently source of truth), then rerun it.
