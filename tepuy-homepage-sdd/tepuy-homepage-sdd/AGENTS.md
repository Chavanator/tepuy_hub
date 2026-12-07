# OpenCode — Project instructions for Tepuy Hub homepage

You are implementing the first homepage of Tepuy Hub using Spec-Driven Development.

## Mandatory workflow

1. Read all numbered specification files in this package.
2. Audit the repository before editing. Report framework, package manager, routing, styling, scripts, tests, git status and asset availability.
3. Do not assume or migrate the stack.
4. If the repo is not empty, preserve existing working code and conventions. Avoid unrelated refactors.
5. If requirements conflict with the actual project architecture, explain the conflict and choose the smallest compatible implementation.
6. Implement only the homepage scope.
7. Validate against `06-acceptance-criteria.md`.
8. Report incomplete items and missing client inputs honestly.

## Non-negotiable content rules

- Do not invent prices, legal data, certifications, testimonials, availability, dates, phone numbers or addresses.
- Pachar and Pitumarca prices are ambiguous; do not display them.
- Pumahuanca prices should be treated as unverified until client reconfirms.
- Do not claim live booking or real-time availability.
- Do not expose bank account details or participant health data.
- Do not use stock imagery if the local Tepuy photo assets are available.
- If local assets are unavailable, stop and report exactly which files/directories are missing; do not silently substitute remote images.

## Design rules

- Use the design tokens in `02-homepage-spec.md`.
- The accent is `#F2BF63`; it is not the default color for all text.
- Fraunces for headings, DM Sans for body/UI.
- Editorial outdoor art direction; photo-led and distinctive.
- Prioritize mobile usability, accessibility, image performance and clear hierarchy.
- No generic template appearance, no decorative controls that do nothing.

## Code quality

- Keep data separate from UI.
- Use reusable components only where they improve maintainability.
- Use semantic HTML and accessible controls.
- Avoid unnecessary dependencies.
- Do not add secrets or hardcoded private data.
- Keep code typed according to the project's existing conventions.
- Do not claim a test passed unless it was actually run.

## First response expected from the agent

Before changing files, provide:
- Repository audit.
- Asset availability check.
- Any blockers.
- Implementation plan mapped to spec sections.

Then proceed with implementation unless a missing essential input makes implementation impossible.
