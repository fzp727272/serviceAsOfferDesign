# Figma → Code implementation plan: 1126:16388

Source: [Figma node 1126:16388](https://www.figma.com/design/n253eFZHs9YdPq642CJJn5/Circularity--Service-as-offer-2026?node-id=1126-16388&m=dev)

> Historical implementation plan: this variant now replaces the main service
> homepage at `prototype/01-service-entry.html`, with matching CSS and JS.
> The current prototype supports four scenarios, including orders and
> recommendations; the benefits-only scope below describes the original plan.

## Scope

Create a **new standalone HTML prototype** under `prototype/` for the benefits-only
service-home variant ("没有展示订单，目前只有权益的展示"). Do not edit or overwrite the
existing service-entry HTML, CSS, or JavaScript. Keep the repository's plain
HTML/CSS/JavaScript approach; no React, no Tailwind.

## Visual and content changes (vs. `01-service-entry-figma-1094-13021`)

- Hero (375×354) uses the **banner cut image** `prototype/assets/banner2.png`
  (1125×1062 = exact 3× of 375×354) as a single placed image instead of the
  reconstructed gradient + vector mountain layers. The banner cut already contains
  headline copy, "了解服务" pill artwork area, mountains and line illustrations.
- Background under/behind the banner is the Figma gradient, strictly from node
  `01 渐变底图 · 蓝色天空`:
  `linear-gradient(180deg, #3643ba 0%, #3e4abd 59.13%, #646fce 69.10%, #ced2fc 81.73%, #f0f1ff 99.33%)`.
  The banner's own bottom fade ends in `#f0f1ff`, matching the gradient end stop.
- Content section below the hero sits on the Figma section gradient
  `linear-gradient(180deg, #f0f1ff 0, #ffffff 551px)` (node `Section` fill).
- WeChat mini-program capsule (87×32, `assets/figma/navbar-wechat-capsule.svg`) is shown
  at top-right (top 43, right 12); the centered nav title "运动服务" is hidden in the
  design export and therefore omitted.
- Trust strip: solid white bar 351×56 at y288 (margin `-66px 12px 10px`), three items
  with 32px white circular icon wells; icons are **filled brand glyphs**
  (shield with white check, outlined wrench, filled bookmark with white cut),
  label 12px/600 `#101010`.
- Personal panel (351×252 white card, y354): equipment row 58px (image well 76×48,
  title 15px/700, sub 12px `#616161`, chevron right), benefits heading 13px/700 with
  3×14 brand bar, two benefit cards 327×64 `#f5f6fc` (48×48 thumb, title 13px/700
  `#20254e`, expiry 11px `#616161`, outlined pill action 72×32, radius 16).
- **No in-progress orders module** on this variant (design shows equipment + benefits only).
- Category nav 48px sticky, active underline 3px brand; group heading 17px/700 with
  12px count; service cards white with 72×80 image, name 14px/700, description 12px,
  tags 11px (first tag `#f0f1ff`/brand, others `#f0f0f0`/`#616161`), price row
  `参考价 ¥69.9 起` with 24px major digits.
- Bottom tab bar unchanged (68px, 官方服务 active).
- Journey panel: same shell as sibling pages; scenario switcher removed because this
  frame documents a single variant; note explains the benefits-only scope and links
  to the orders variant page.

## Behavior

- Category tabs, scroll-spy, benefit/service/equipment navigation and the
  "复制界面到 Figma" action behave as in `01-service-entry-figma-1094-13021`.
- No real payment, exchange, sign-in, or refund behavior.

## New-file plan

- `prototype/01-service-entry-figma-1126-16388.html`
- `prototype/01-service-entry-figma-1126-16388.css`
- `prototype/01-service-entry-figma-1126-16388.js`
- Reuse existing local assets: `assets/banner2.png`, `assets/figma/navbar-wechat-capsule.svg`,
  `assets/figma/device-rockrider.png`, `assets/figma/chevron.svg`, `assets/service-*.svg`.
  No expiring Figma asset URLs referenced.

## Not included

- Modifying existing service-entry pages or shared global styles/scripts.
- Orders module, backend, or transaction behavior.

## Validation

- Open `http://localhost:5173/prototype/01-service-entry-figma-1126-16388.html`
  and compare against the Figma export of 1126:16388 (hero cut placement, gradient
  continuity at y≈280-354, trust bar overlap, card metrics).
- Inline JS syntax check via `new Function` parse of the page script.
