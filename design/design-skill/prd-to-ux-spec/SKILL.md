---
name: prd-to-ux-spec
description: "Use when converting a PRD, product flow, simple product request, or underspecified UX brief into a traceable UX specification for HTML implementation. Verify a confirmed user journey first, invoke user-journey-design when it is missing, and map every page to journey storyboards before specifying HTML structure and behavior."
---

# PRD to UX Spec

Produce a **closed-loop** UI/UX specification for HTML implementation, not speculative screens. The specification run has two artifacts:

- `ux-decision-log.md` is the working record of evidence, requirements, gaps, and current-run decisions.
- `<feature>-ux-spec.md` is the only final delivery document unless the user explicitly requests separate page files.

Keep supporting tables in those files. Do not create evidence ledgers, page maps, coverage matrices, closure audits, prototypes, or code as separate files by default. Journey artifacts created by the prerequisite `user-journey-design` workflow are the exception; reuse and link them rather than duplicate them. Preserve case-local page order, names, and numbering; use the per-page template below unless the user explicitly requests a different page format. HTML is the target implementation architecture; the final specification remains Markdown unless the user requests another document format. Generating product HTML or a prototype is a separate task.

## Operating rules

1. **Evidence first.** Assign `EV-xxx` to every fact affecting scope, behavior, state, content, visuals, accessibility, or technical handoff. An unknown becomes a `GAP-xxx`, never an invented UI rule.
2. **Atomic decisions.** Assign stable, monotonically increasing `REQ-xxx`, `EV-xxx`, `GAP-xxx`, and `DEC-xxx` IDs across the entire invocation; each prefix has its own counter. One gap asks one question and one answer changes one rule, state, transition, content contract, or handoff requirement.
3. **Depth first.** Process requirements in journey order and resolve the earliest dependency before later branches. Ask one atomic question through `ask_user`, wait, record the answer, then continue.
4. **Current-run confirmation.** PRD facts and prior artifacts are evidence or context, not current decisions. Confirm a gap only when the current user answers it, names an owner/action, or explicitly defers it. Previously approved journey decisions may be reused as evidence after the journey gate verifies their applicability.
5. **Traceability.** Every final requirement, page, state, interaction, content value, and visual constraint maps to `EV-xxx` or a current-run `DEC-xxx`. Recommendations remain recommendations.
6. **Pause on uncertainty.** Stop at the first missing, ambiguous, conflicting, or unevidenced item and ask the current user before continuing. Independent work may continue only when it cannot affect that decision.
7. **UX scope.** Prioritize journey, information architecture, states, actions, feedback, recovery, content, accessibility, responsive behavior, design-system fit, and HTML implementation handoff. Expand backend or policy analysis only when it changes the interface.
8. **Discovery before decomposition.** Treat a short request, feature idea, or incomplete brief as unconfirmed input. Complete the intake gate before creating the `REQ` or coverage inventories. Never infer foundational scope merely to make an inventory possible.

## 0. Verify the journey prerequisite

Before decomposing requirements or generating a spec, scan the user-supplied paths, existing delivery directory, and project documentation for journey files and their decision notes. Search names such as `*journey*.md`, `*journey*.html`, and journey/storyboard headings; inspect the content rather than treating a filename as approval.

1. Record each relevant candidate's path, version or date, actor/task, As-is/To-be type, scope, journey/stage/storyboard IDs, confirmation evidence, and unresolved branches in `ux-decision-log.md`.
2. A usable **confirmed journey** has a locatable user approval or explicit current-user adoption of that version and scope. File existence, generation success, a recent date, or a status label alone is insufficient. Verify that the approved scope covers the requested actors, tasks, main path, and necessary recovery branches. Preserve known blocked branches; scope approval does not approve their unresolved rules. An As-is journey is context for a To-be spec unless the user explicitly confirms reuse of its flow.
3. If one matching journey is confirmed and still applicable, reuse its effective decisions as evidence. Confirm only new gaps or conflicts; do not repeat valid journey decisions. If candidate versions conflict or approval cannot be established, use `ask_user` to resolve the candidate/version or confirm adoption before dependent work.
4. If no applicable confirmed journey remains, invoke `user-journey-design` for scenario analysis using the PRD, research, existing candidates, and confirmed scope. Load the registered skill when available; otherwise read and execute the local [user-journey-design workflow](../user-journey-design/SKILL.md) with its referenced resources, explicitly stating the loading method. If neither is accessible, report the missing prerequisite and pause dependent spec work.
5. Let that workflow resolve journey-level questions and produce or update its journey HTML and notes. Then present the journey scope and version for explicit confirmation through `ask_user`; record the approval and affected paths/IDs in the decision log. Reuse an explicit approval already captured during that workflow rather than asking twice. A draft or blocked journey is not approval of unresolved branches.
6. On deferral or cancellation, preserve the draft and resume point and stop dependent specification work. For a confirmed subset, record excluded/blocked journeys and permit only the approved subset to proceed. If later scope changes invalidate journey coverage, return to this gate before extending the spec.

Preserve source journey and storyboard IDs, including any `JYD-` namespace. If a legacy journey has no stable IDs, establish a traceable ID mapping in the decision log before page decomposition. Keep source IDs separate from this skill's `REQ/EV/GAP/DEC` counters.

**Complete when:** an applicable journey version and scope have explicit approval, its sources and storyboard IDs are locatable, and every unresolved branch has an exclusion or block. Only then proceed to intake and REQ decomposition.

## 1. Run the intake interview

Read all supplied sources first. If a question can be answered reliably from those sources, record the evidence instead of asking the user. Otherwise, interview the user until the foundational scope is shared and explicit.

Use the following questioning discipline:

1. Ask every question through `ask_user`; never embed a user question in plain response text.
2. Ask exactly one decision question at a time and wait for the answer.
3. Offer 2–4 concrete, viable choices. Put the evidence-based recommendation first and label it `Recommended`. Avoid generic yes/no choices unless the decision is genuinely binary.
4. Before asking, create an intake `GAP-xxx` with `Requirement: Intake scope (pending decomposition)`. After each answer, acknowledge the decision in no more than two sentences, record it immediately as `DEC-xxx`, then ask the next active question.
5. Resolve the highest-impact branch first. Do not ask about page structure, components, or polish while actor, outcome, platform, or journey scope can still change them.
6. Continue until every applicable intake branch is evidenced, user-confirmed, owner-blocked, explicitly deferred, or marked not applicable with a rationale. Do not stop after a fixed number of questions.
7. A user instruction such as "use your judgment" delegates decisions; it does not silently confirm every default. Record the delegation and state each consequential recommendation adopted under it.

Resolve these intake branches in order, skipping only those already evidenced:

1. product intent and observable success outcome;
2. primary actor, job, trigger, entry point, and preconditions;
3. platform, device context, requested viewports, and responsive coverage;
4. included journey, explicit exclusions, and adjacent journeys that could be confused with scope;
5. happy-path completion, failure/recovery expectation, and any irreversible action;
6. requested surfaces, deliverable fidelity, prototype behavior, and HTML implementation handoff expectation;
7. content/data source, permissions, localization, legal, analytics, and technical constraints that can alter the UI;
8. accessibility baseline, design-system dependency, validation owner, and acceptance signal.

For an underspecified request, begin with the earliest missing branch above. Do not create a speculative comprehensive checklist and present it as confirmed scope. When the branches are resolved, present a concise intake summary and use `ask_user` for one final scope checkpoint with concrete choices to confirm, amend, defer, or cancel. Only confirmation permits `REQ` decomposition.

After decomposition, link every intake `GAP-xxx` and `DEC-xxx` to each affected `REQ-xxx`. Keep `Requirement: Intake scope` only for decisions that govern the whole invocation rather than one requirement.

**Complete when:** every foundational branch has evidence or a current-run disposition, the user has confirmed the intake summary, and no unresolved intake decision can split, merge, add, or remove a requirement.

## 2. Bound and extract

Read the PRD and all supplied research, prototype, design-system, analytics, legal, and technical constraints. Establish:

- platform and requested viewports;
- recommended reference viewport: `375×812` when no viewport is evidenced; offer it through `ask_user` and apply it only after the user confirms it or explicitly delegates viewport selection; this is a responsive reference, not a fixed-size canvas;
- actor, job, trigger, entry point, and observable outcome;
- included and excluded journeys;
- requested HTML pages/routes, document or application structure, and fidelity; reuse the existing stack and routing conventions when present;
- existing case-local page structure.

After the intake gate is confirmed, create the complete `REQ` inventory before the requirement-level decision interview. A requirement is an actor-triggered, observable outcome, not a page, component, state, question, or interview round. Separate requirements when actor, trigger, success, recovery, or acceptance differs. For each requirement record actor, trigger, target surface, outcome, acceptance criterion, and source. Child states and interactions stay as gaps unless independently observable and accepted.

### REQ decomposition gate

Treat the REQ inventory as a mandatory structural gate, not a provisional placeholder:

1. Enumerate every independently observable user or system outcome implied by the current request, PRD, and confirmed intake scope before asking any requirement-level UX decision question.
2. Create separate `REQ-xxx` items whenever actor, trigger, entry surface, success criterion, recovery path, acceptance criterion, or owner differs.
3. Never represent an entire product, website, funnel, or feature as one `REQ` when it contains multiple independently accepted journeys.
4. Except for foundational intake records, do not create a `GAP` or `DEC` for a later independent journey until that journey has its own `REQ` identity.
5. If a scope decision adds, removes, merges, or splits an outcome, stop the current interview path and recompute the complete REQ inventory. Preserve IDs whose meaning is unchanged; allocate new IDs monotonically and explicitly invalidate obsolete records.
6. Present the complete REQ inventory as a checkpoint before starting `REQ-001`. This is a structural confirmation, not approval of the UX decisions within each REQ.

For example, a commerce website normally separates homepage discovery, search/filtering, product detail and add-to-cart, cart review, checkout/fulfillment, and payment/order creation when their observable outcomes or acceptance criteria differ, even if they share navigation and components.

**Complete when:** every in-scope outcome has an actor, trigger, target surface, and source, or has a gap explaining what is missing.

### Build and print the coverage inventory

Before asking any requirement-level UX decision question, create a requirement-level coverage inventory in `ux-decision-log.md`. For every in-scope surface and requested viewport, enumerate one atomic check for each applicable dimension. **After the intake checkpoint, print the complete inventory list to the user as the decomposition checkpoint; do not summarize it or begin the requirement-level interview before it is shown.**

- journey: approved journey/stage/storyboard IDs, entry, precondition, action, response, result, next step, and exit;
- information architecture: hierarchy, navigation, grouping, labels, search/filter, and back behavior;
- states: default, loading, empty, partial, success, error, unavailable, permission-denied, validation, destructive, and recovery;
- interaction: affordance, action, transition, feedback, retry, undo, and reversibility;
- content/data: source, owner, format, localization, permissions, and failure copy;
- responsive behavior: hierarchy, navigation, interaction model, and overflow at every requested viewport;
- accessibility: focus order, keyboard behavior, screen-reader name/state/value, contrast, touch target, and error announcement;
- delivery: semantic HTML structure, page/route and component boundaries, CSS tokens/layout, state/event/data contracts, design-system fit, analytics, legal, technical feasibility, and browser validation.

Each row must contain `REQ-xxx`, surface/state, atomic question or fact, trace, status, dependency, and owner where relevant. Print the rows in journey order, grouped by `REQ-xxx`, surface, viewport, and dimension. Allowed statuses are `Evidence`, `Confirmed`, `Owner-blocked`, `Deferred`, and `Not applicable — rationale required`. A row cannot be silently omitted. `Not applicable` requires evidence or current-user confirmation explaining why it does not apply.

**Complete when:** every requested surface and viewport has an inventory, every dimension has been considered, every row has a status, and the complete list has been printed to the user and saved in the decision log. Only then may the requirement-level interview begin.

## 3. Run the depth-first decision path

Execute the decision stage strictly in two phases:

```text
Phase 1: complete and present the REQ inventory for the full confirmed scope
Phase 2: for REQ-001, then REQ-002, ...:
         expand atomic GAPs → ask one question → record DEC
         → rerun the state loop → close the current REQ
```

Do not use `REQ-001` as a container for decisions belonging to later independent journeys. A GAP belongs to the smallest REQ whose acceptance would change. If one rule affects multiple REQs, record the shared evidence/dependency and create separate child GAPs under each affected REQ. Do not move to the next REQ until the current one is `Ready`, `Blocked`, or `Out of scope`.

For the current `REQ`, work only from its completed coverage inventory. Convert every unresolved row into an atomic gap, then resolve gaps in this priority order:

**journey and scope → information architecture → states and recovery → interaction and feedback → content and data → accessibility and responsive behavior → design-system and HTML delivery → validation**

Use this closed-loop path:

```text
scope → actor/trigger/entry/outcome → happy path
→ information architecture → meaningful states
→ actions/rules/feedback/recovery → content/data
→ accessibility/responsive/handoff → feasibility/validation → Ready
```

For each surface, verify the inventory against:

- entry, precondition, primary action, response, visible result, next step, and exit;
- default, loading, empty, partial, success, error, unavailable, permission-denied, validation, destructive, and recovery states;
- content source, owner, format, localization, permissions, and failure copy;
- responsive hierarchy, navigation, interaction model, and overflow at every requested viewport;
- focus order, keyboard behavior, screen-reader name/state/value, contrast, touch target, and error announcement;
- semantic structure, routing, component/state boundaries, analytics, legal, and HTML implementation constraints that alter the UI.

Do not ask about polish while an earlier branch can change the flow. Do not close a parent gap while a child gap remains open.

After every answer, update the affected inventory rows and run the state loop:

1. Read every branch and gap for the current requirement.
2. Find the earliest unresolved gap and its dependencies.
3. Record the answer immediately as a new `DEC-xxx`.
4. Resolve the gap and invalidate or revalidate downstream decisions.
5. Recompute the unresolved list and ask only the next active question.
6. Continue until every branch is `Confirmed`, `Blocked by owner`, or `Deferred by user`.

**Complete when:** the requirement is `Ready`, `Blocked`, or `Out of scope`, and every prior branch has a decision, completed evidence/validation action, or explicit owner block.

### Ready-depth audit

Before marking a requirement `Ready`, audit its complete coverage inventory and verify:

1. every row has one allowed status and a trace or owner;
2. every `Not applicable` row has evidence or current-user rationale;
3. every state has an action, system rule, visible feedback, and recovery or exit;
4. every requested viewport and surface has responsive and HTML handoff decisions;
5. every page maps to approved journey storyboards, including applicable failure/recovery branches, and each in-scope storyboard maps to a page/state or explicit non-UI responsibility;
6. no dependent decision or gap was left valid after an upstream change.

If any check fails, create or activate the earliest missing child gap. A requirement cannot be `Ready` merely because no currently visible gap remains.

## 4. Record decisions and close the interview

Use `ux-decision-log.md` as a running record. Before each question, expose only the active gap and 2–4 viable choices. Put the evidence-based recommendation first and label it `Recommended`. Do not ask when the source already answers the question; record the evidence instead. When evidence cannot distinguish options, recommend a focused prototype or validation action with an owner and measurable success condition.

Each gap card must contain:

```md
### GAP-xxx: <UX decision>
- Requirement: REQ-xxx | Intake scope (pending decomposition)
- Question: <exact unanswered UI/UX question>
- Affected surface or state: <where it appears>
- Impact: <what remains ambiguous>
- Recommendation: **A — <option>**; <evidence-based reason>
- Alternatives: <viable alternatives and material consequence>
- Smallest confirmation: <exact answer needed>
- Evidence / owner: <EV-xxx, role, system, or validation action>
- Parent GAP: <GAP-xxx or None>
- Depends on: <GAP-xxx or DEC-xxx or None>
- Invalidates: <dependent DEC-xxx or GAP-xxx>
- Branch: <scope | journey | information-architecture | state-recovery | interaction-feedback | content-data | accessibility-responsive | design-system-delivery | validation>
- Parent status: <Open until all child GAPs are closed | Closed>
- Status: Blocked pending user confirmation
- Next question: <next dependent question or Recompute from the state loop>
```

After each answer, add:

```md
### DEC-xxx: <decision>
- Resolves: GAP-xxx / REQ-xxx / Intake scope
- User-confirmed rule: <faithful record>
- Consequence: <enabled or constrained UX>
- Status: Confirmed | Blocked by owner | Deferred by user
```

The interview ends only when every in-scope requirement has a terminal status.

## 5. Release and specify

Release is a second current-run confirmation. Summarize closed decisions and delivery consequences, then ask the user to choose one:

- **A — Generate the complete UX spec (Recommended):** all requested surfaces are unblocked.
- **B — Amend decisions:** return to the decision log.
- **C — Generate confirmed surfaces only:** explicitly exclude blocked surfaces.
- **D — Defer:** create no final specification.

Record a new `DEC-RELEASE-xxx`. Only A or C permits generation. Mark unresolved surfaces `Blocked pending user confirmation`; do not substitute a proposed UI.

The final spec follows case-local page order and contains:

1. **Scope and traceability:** actors, entry, outcome, linked `REQ/EV/DEC/GAP`, exclusions, and delivery status.
2. **Journey explanation and Information Architecture:** link the approved journey and notes with version, approval trace, actor, context/trigger, As-is/To-be type, goal, stages, main path, recovery branches, and exclusions. Explain how the journey leads to the page structure, navigation, transitions, and back/exit behavior. Include the bidirectional storyboard mapping below.
3. **Per-page UX and HTML contract:** lead with user scenarios and the design breakdown derived from them; retain the journey storyboard trace, semantic document hierarchy, routes/anchors, reusable components, content, state/event/data contracts, CSS tokens/layout, and responsive behavior. Use the per-page template and HTML architecture requirements below.
4. **State and interaction matrix:** applicable states plus action, rule, feedback, retry, undo, and exit.
5. **Content and accessibility:** source, format, validation, copy constraints, focus, keyboard/screen-reader behavior, contrast, touch targets, and localization where evidenced.
6. **Acceptance and handoff:** one closed-loop acceptance row per `REQ-xxx`, UI-affecting analytics/legal requirements, owner blocks, and exclusions.

**Final completion criterion:** every in-scope requirement is `Closed`, `Blocked`, or `Out of scope`; every closed item has a complete coverage inventory with no unstatused row; every closed item maps to a surface, state, interaction, or explicit non-UI responsibility; every page starts with user scenarios linked to the applicable confirmed journey, followed by a scenario-mapped design breakdown and an HTML contract; every in-scope storyboard has an implementation or non-UI mapping; every specified detail traces to evidence or a current-run decision; and no unresolved proposal is presented as implementation-ready.

### Journey-to-page mapping

Keep this mapping in the final spec. A storyboard can span several pages, and a shared page can serve several storyboards; enumerate those relationships rather than forcing one-to-one mapping. Offline or service touchpoints remain explicit non-UI responsibilities.

| Journey / stage / source storyboard ID | Scenario / actor goal | Page / route / state or non-UI owner | Entry / action | Feedback / observable result | Next storyboard / recovery | REQ / trace | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| <source IDs and link> | | | | | | REQ-xxx / EV-xxx / DEC-xxx | Closed / Blocked / Out of scope |

### HTML architecture requirements

Specify contracts for implementation, not product code:

- **Document and navigation:** page/route inventory, entry URLs or anchors, heading hierarchy, semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), links versus actions, and back/exit behavior. Use existing routing conventions; confirm consequential architecture choices when no stack is established.
- **Components and layout:** reusable component boundaries, inputs/content slots, variants/states, ownership of page versus shared state, CSS custom-property tokens, layout flow, breakpoints, reflow, and overflow. DOM reading/focus order follows the user task and remains meaningful when styles are absent.
- **Interaction and data:** event → validation → state transition → rendered feedback → recovery/exit; field types, required/optional rules, source and loading/error contracts, form submission, dialogs, asynchronous updates, and persistence or refresh behavior where applicable. Distinguish simulated behavior from real integration; do not invent APIs.
- **Accessibility:** native controls first, accessible names/labels, keyboard operation, focus placement/restoration, status/error announcements, and alternative text or decorative image treatment. Specify ARIA only when native semantics are insufficient.
- **Verification and handoff:** route/anchor checks, state and interaction acceptance cases, target browsers/viewports, keyboard/focus checks, and no unintended horizontal overflow. Define measurable expected results; report unexecuted browser checks as unverified. A spec-only run defines these checks without claiming an HTML implementation was tested.

## Per-page output template

Use the following order for every page: 用户使用场景 → 设计方案拆解 → 设计说明 → 状态说明 → 视觉指导 → 约束与特殊要求 → HTML 结构与交付要求. Put the page goal and content hierarchy inside the design breakdown instead of inserting headings before the scenarios. When the user explicitly supplies a different page format, follow that format and retain scenario-to-design and HTML traceability.

Write each user scenario as a short, natural-language storyboard from the user's perspective: what the user needs or where they enter, what they want to do on this page, and the relevant outcome or next step. Cover distinct entry paths, goals, and evidenced exceptions separately; give each a stable scenario label and link its source journey/storyboard ID. Keep the story readable rather than using a mandatory arrow chain or a field-by-field template. A user's assumed question is a design inference, not a quotation or research finding. State unknown outcomes as unresolved without inventing actions or results.

In the immediately following design breakdown, map each scenario label to the page goal, information hierarchy, components and actions that address it. Distinguish confirmed behavior, recommendations pending review, and blocked details; cite REQ / EV / DEC / GAP as applicable. Place detailed transitions, state feedback and recovery in 设计说明 and 状态说明, while retaining the complete cross-page journey mapping and HTML contracts elsewhere in the spec.

```md
## <页面名称>

#### 用户使用场景
- **<场景 ID> · <简短标题>**：<用户有什么需求或从哪里进入，想在页面上完成什么，接下来如何继续或遇到什么已知限制>。[<Journey / stage / source storyboard ID and link>]
- <each distinct applicable entry, goal, or exception in the same simple narrative form>

#### 设计方案拆解
- <page goal and content hierarchy, from top to bottom>
- **<场景 ID>｜已确认 / 建议·待评审 / 阻塞**：<how information, components and actions support this scenario; REQ / EV / DEC / GAP trace>
- <map every scenario to its specific design or explicit blocked boundary>

#### 设计说明
- <affordance → action → transition → feedback → recovery/exit>

#### 状态说明
- <every evidenced meaningful state for this page>

#### 视觉指导（参考视口：<viewport>）
- <emphasized, normal, and de-emphasized information; no visual prescriptions>

#### 约束与特殊要求
- <scope, business, accessibility, technical constraints, and exclusions>

#### HTML 结构与交付要求
- <page/route/anchor; semantic landmarks and heading hierarchy; DOM reading order>
- <shared/page components; content/data inputs; state ownership and event transitions>
- <CSS tokens, layout, breakpoints, reflow, overflow, and safe areas where applicable>
- <native controls/forms/dialog semantics; focus/keyboard and feedback contracts>
- <browser/viewport acceptance cases; integration boundaries and handoff notes>
```

Keep this table in the final spec:

| REQ | Trigger / precondition | Action | Rule / transition | Visible feedback | Recovery / exit | Acceptance criterion | Trace | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| REQ-xxx | | | | | | | EV-xxx / DEC-xxx | Closed / Blocked / Out of scope |

## Asset metadata

- owner: UX Lead
- status: Candidate
- risk_level: High
- ai_permission: Human-Approval
