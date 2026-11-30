# Figma → Code implementation plan: 1143:21047

Source: [Figma node 1143:21047](https://www.figma.com/design/n253eFZHs9YdPq642CJJn5/Circularity--Service-as-offer-2026?node-id=1143-21047&m=dev)

Target: `prototype/01-service-entry.html`, `prototype/01-service-entry.css`, and `prototype/01-service-entry.js`.

## Scope

Align the existing plain HTML/CSS/JavaScript service-home prototype with the selected Figma frame. Preserve current scenario switching, data-driven service catalog, keyboard-accessible category navigation, mobile preview, and local navigation behavior. Do not introduce React, Tailwind, or dependencies.

## Layout and hierarchy

- Preserve the 375 × 812 px phone artboard, 354 px hero, scrollable content, and fixed 68 px bottom navigation.
- Preserve the Figma order of content: hero, trust strip, current order, sticky category navigation, equipment and benefits, service groups, and bottom navigation.
- Keep the 440 px desktop sidebar beside the phone. The reference shows the design-notes section expanded and the “订单与权益” scenario selected.
- Keep the scene composition centered on the light lavender-gray canvas with the existing desktop spacing and responsive stacking.

## Content and interaction

- Match the reference’s scenario: show the booked bicycle-maintenance order and both bike-check benefits together.
- The first category tab is labeled “装备/权益” in the reference and is active in the pictured state; current implementation labels it “全部服务”. Align the label/state while retaining its current behavior of returning the scroll position to the start of the directory.
- Retain the existing service catalog content, counts, service descriptions, tags, and starting-price presentation; the reference’s bicycle, badminton/tennis, and ski groups correspond to those existing catalog categories.
- Preserve links/actions for equipment, appointments, benefits, service details, scenario controls, and copy-to-Figma.
- Keep the notes copy and flow list aligned with the screenshot where they differ from the current panel.

## Visual styling

- Reuse the current page-local tokens and styles: brand indigo `#3643ba`, canvas `#e9eaf1`, pale lavender section treatment, white surfaces, muted `#616161` text, and existing typography scale.
- Retain the 375 × 354 hero composition, local banner artwork, status indicators, WeChat capsule, and “了解服务” pill.
- Preserve the trust strip’s three columns, service cards’ 72 × 80 imagery and price hierarchy, 48 px category bar with 3 px active underline, and current order/benefit card treatments.
- The Figma screenshot shows a translucent white trust strip over the hero/content transition; compare this against the current solid-white strip and adjust if needed to match the selected frame.

## Existing implementation assessment

The order markup originally had a hidden `.order-personal` parent wrapping `.personal-order`, while scenario switching toggled only the inner `.personal-order`. Since the parent remained hidden, the order was never rendered visibly in either order-enabled scenario. The Figma frame confirms that the order belongs between the trust strip and category navigation. The fix removes the redundant wrapper and toggles the actual order section directly. The HTML also cache-busts the page script so browsers fetch the corrected scenario logic.

## Validation plan

- Review the updated page at `http://localhost:5173/prototype/01-service-entry.html?scenario=all` against the selected Figma frame.
- Check scenario switching, the first category tab’s scroll-to-directory behavior, and mobile/desktop responsive presentation.
- Run a JavaScript syntax check and inspect diagnostics for the touched page.

## Validation

- Opened `http://localhost:5173/prototype/01-service-entry.html?scenario=all` in a browser and verified the order section is not hidden, renders at 375 px width, and contains “自行车基础保养” and “已预约”.
- Verified scenario switching: `all` and `orders` show the order; `benefits` hides it; switching back to `all` shows it again.
- Editor diagnostics for the HTML, CSS, and JavaScript report no errors.

## Status

Implemented and verified. The order card appears between the trust strip and category navigation, matching the Figma hierarchy. Equipment and benefits are grouped under the active “装备/权益” tab. The trust strip uses the reference’s translucent treatment. Scenario switching and service navigation are preserved.
