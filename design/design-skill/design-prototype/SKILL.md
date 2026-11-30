---
name: design-prototype
description: Develop mobile grayscale UI/UX demos by default. Use when exploring product flows, user journeys, information architecture, interaction patterns, or visual direction before implementation.
---

# Design Prototype

Turn a product or interface question into a reasoned UI/UX proposal that people can inspect and compare. Use a runnable prototype to make the experience concrete; treat visual styling as one part of the solution, not the goal by itself.

## Default delivery contract

Unless the user explicitly requests an exception, every UI demo must satisfy all of these requirements. Existing project styling, reference screenshots, and linked branch guidance do not override this contract.

- **Mobile screen, not a desktop page:** design a 390px-wide product viewport first. At browser widths above 600px, center it inside a visible phone frame with a dark outline, rounded device corners, and a neutral gray surrounding canvas. Keep the product screen mobile-sized on desktop; a narrow content column alone is not a phone frame.
- **Native mobile preview:** at browser widths of 600px or less, remove the device border, outer rounding, shadow, and surrounding canvas spacing. Fill the available width and verify both 390px and 360px.
- **Grayscale throughout:** use only black, white, and neutral grays for the screen, phone frame, preview controls, focus rings, and every variant and state. Use grayscale assets or render photos, logos, and maps in grayscale; replace colored emoji with monochrome icons. Existing brand colors are not an exception.
- **Marketing placeholders only:** represent banners, campaign posters, promotional carousel slides, and other marketing artwork with plain gray placeholder blocks, a simple border, and a short asset-type label such as "Banner placeholder". Preserve the intended placement, aspect ratio, and any navigation or carousel behavior needed to evaluate the flow. Do not create, generate, search for, or recreate finished promotional artwork, illustrations, decorative compositions, or campaign copy; grayscale finished artwork is not a placeholder. This restriction concerns marketing assets, not functional product information or controls.
- **Contained interactions:** anchor product sticky/fixed actions and overlays to the simulated phone viewport, not the desktop browser. Keep the variant switcher outside the phone on desktop and reserve space for it on mobile.

Explicit exceptions apply only to the requested dimension: requesting color does not remove the phone frame, and requesting desktop layout does not enable color. A visual style request, including Vitamin, does not authorize finished marketing assets; those require a separate explicit request. For Vitamin requests, use the confirmation gate below.

## Workflow

1. Read `prototype/UI.md` for a UI task, or `prototype/LOGIC.md` for a state/logic task. These files define the prototype shape, validation, and handoff requirements.
2. Frame the design problem: identify the target user, their primary task, the friction to address, relevant constraints, and what a successful outcome looks like. State assumptions when evidence is missing.
3. Develop distinct design directions around the user task. Explain the key tradeoffs, and vary the flow, information hierarchy, navigation, or interaction model rather than only changing colors or decoration.
4. For each direction, account for the journey and screen structure, primary and secondary actions, feedback, and relevant empty, loading, error, and success states. Design mobile-first: establish the narrow-screen task order, hierarchy, touch controls, and primary action before desktop layout. A single-column desktop layout is not sufficient mobile adaptation. Validate the UI branch's required narrow viewports in a rendered browser, then check desktop. Choose another starting viewport only when task context supports it. Include responsive behavior and accessibility in the design decisions.
5. Apply the **Default delivery contract** and **Default visual baseline**. Reuse project component behavior and content within these constraints. If the user asks for a Vitamin design, follow the confirmation gate in [Design guidelines](#design-guidelines) before drawing anything.
6. Build the directions as a runnable UI prototype using the existing product context and component conventions. Keep the prototype read-only or stub mutations unless the design question explicitly depends on real behavior.
7. Check each direction at 390px and 360px first, then at desktop width. In a rendered browser, confirm task order, control reachability, touch-target size, fixed-bar clearance, text fit, and no page-level horizontal overflow; test the primary task and applicable states at mobile width.
8. Hand off the prototype URL and variant keys with a concise recommendation, rationale, tradeoffs, and any unresolved assumptions.

## Design guidelines

### Default visual baseline

Use restrained grayscale line art under the **Default delivery contract**: white or light-gray surfaces, black/gray outlines, simple typography, and only the visual detail needed to explain content or state. Keep the interface sparse and functional. Distinguish selection, focus, errors, and success with labels, monochrome icons, borders, and contrast. Use structure, hierarchy, and interaction to make UI variants distinct. Add illustration or ornament only when it improves understanding.

Style specifications live in `guidelines/` inside this skill:

- `guidelines/vitamin-b/design.md` — the Vitamin B visual system.
- `guidelines/vitamin-c/design.md` — the Vitamin C visual system.

**Vitamin confirmation gate.** When the user asks for a Vitamin design, ask which one — Vitamin B or Vitamin C — and wait for the user's explicit confirmation before proceeding. Never guess, blend, or default to one. After confirmation, read the corresponding `design.md` in full and treat it as the source of truth for tokens, typography, components, and visual rules, applied consistently to every variant and state.

If the confirmed `design.md` is still an unfilled template (its STATUS line says so), tell the user the specification is missing and ask them to provide it before drawing in that style; do not fabricate tokens.

## Design proposal bar

- Ground decisions in the user's task and product context; avoid generic screen patterns without a clear purpose.
- Make alternatives meaningfully different in how they help users complete the task.
- Keep interaction states, content hierarchy, responsive behavior, and accessibility visible in the proposal.
- Treat the prototype as a way to evaluate the design, not production-ready implementation.

## Completion check

- The user problem, target task, constraints, and assumptions are explicit.
- The proposal includes distinct directions with their UX tradeoffs and a runnable UI prototype.
- Mobile-first checks cover the core task, relevant states, and accessible touch controls before desktop adaptation is checked.
- The UI branch's rendered delivery checks pass for every variant: grayscale at 360px, 390px, and desktop; visible phone frame on desktop and edge-to-edge screen on mobile. A failed or unrun check means the demo is not validated; report the gap instead of claiming completion.
- The handoff identifies the variants and gives a reasoned recommendation or clearly states what decision remains open.
- For a Vitamin design, the user explicitly confirmed B or C and the matching `guidelines/*/design.md` was read and applied.