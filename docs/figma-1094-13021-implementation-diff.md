# Figma → Code implementation plan: 1094:13021

Source: [Figma node 1094:13021](https://www.figma.com/design/n253eFZHs9YdPq642CJJn5/Circularity--Service-as-offer-2026?node-id=1094-13021&m=dev)

## Scope

Create a **new standalone HTML prototype** under `prototype/` based on the Figma node. Do not edit or overwrite the existing service-entry HTML, CSS, or JavaScript. Keep the implementation consistent with the repository's plain HTML/CSS/JavaScript approach; do not introduce React or Tailwind.

## Visual and content changes

- Present a mobile service-home screen (375px wide) alongside a separate documentation/flow panel on a pale lavender-gray canvas.
- Build the mobile screen with a blue-to-white branded hero, Chinese “装备养护 / 装备随行 更自由” messaging, outdoor equipment illustration, compact status bar, and service-benefit strip.
- Show the owned Rockrider ST 530 bike and two safety-check benefits with expiry information and appointment actions.
- Add category navigation and service listings for bicycle, badminton/tennis, and skiing, including descriptions, tags, and reference prices.
- Keep the bottom navigation fixed to the phone viewport, with “官方服务” active and “我的订单” secondary.
- Build a companion “完整流程 / 服务首页” documentation panel with scenario choices, journey steps, links, “复制界面到 Figma” action, and prototype disclaimer, following the provided node's content and hierarchy.
- Match the Figma's cobalt/white palette, Source Han Sans CN typography, compact mobile spacing, light dividers, and restrained card surfaces. Use local asset copies rather than expiring Figma asset URLs.

## Behavior

- Make category tabs and scenario choices visibly selectable with keyboard-accessible controls.
- Keep “了解服务”, benefit appointment actions, and flow links as prototype navigation/actions where their destination can be grounded in repository pages; avoid real payment, exchange, sign-in, or refund behavior.
- Make the Figma-copy action copy the current screen if the existing project clipboard utility supports it; otherwise provide a clear, non-disruptive prototype feedback state.

## New-file plan (after confirmation)

- `prototype/01-service-entry-figma-1094-13021.html`
- A dedicated stylesheet and script only if needed for clear separation; all created files will be new. No edits to existing prototype files.
- Download and reference required imagery/SVGs locally, checking the source page assets and repository conventions first.

## Not included

- Modifying existing service-entry pages or shared global styles/scripts.
- Installing dependencies or changing the app stack.
- Creating a live backend or real transaction behavior.
