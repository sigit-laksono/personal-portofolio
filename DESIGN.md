# Design Direction

Reading this as: personal cloud architect portfolio for technical recruiters and enterprise clients, with a structured sidebar-and-content layout and burnt-orange accent, dial ENERGY 2 / RHYTHM 2 / MOTION 1.

## Dials

- **ENERGY 2 (Balanced):** confident typographic hero and dark closing CTA anchored by one warm accent color on a clean light canvas.
- **RHYTHM 2 (Consistent with intentional breaks):** persistent left navigation rail, structured content sections, featured vs supporting card tiers, and a full-bleed dark footer CTA to close the page.
- **MOTION 1 (Calm):** subtle color/border transitions on hover and slide-in mobile drawer transitions only, fully disabled under `prefers-reduced-motion: reduce`.

## Palette (WCAG AA Verified)

- **Canvas base:** `#ffffff` (page), `#f8fafc` (content cards), `#fff7ed` (featured skill/project tier and active nav state), `#f1f5f9` (badges, dividers)
- **Ink:** `#0f172a` (primary headings, dark CTA surface), `#475569` (body/nav/secondary links, 7.14:1 on `#fff7ed`), `#64748b` (supporting category metadata, 4.76:1 on `#ffffff`)
- **Primary accent:** `#c2410c` (burnt orange: 5.18:1 on `#ffffff`, 4.88:1 on `#fff7ed`, 4.95:1 on `#f8fafc`), hover `#9a3412` (7.31:1 with white text), `#fb923c` focus ring on `#0f172a` dark footer (7.89:1)
- **Interactive border:** `#8594a6` (3.10:1 non-text contrast on `#ffffff`)

## Purpose-Gate Decisions (R-31)

- **Color & Flat Elevation (R-01, R-12):** Solid burnt-orange accent replaces decorative orange-amber gradients and floating hover shadows so cards stay grounded and `#fff7ed` tint marks featured hierarchy cleanly.
- **Domain SVG Glyphs & Vendor Tags (R-04):** Custom geometric SVGs in `#skills` represent each technical domain without Lucide's uniform stroke or weather metaphors (`cloud-sun` removed from Azure); Certification rows use `AWS`, `Cisco`, and `MikroTik` vendor tags instead of five identical trophy icons.
- **Typography & Labels (R-06, R-09):** `Plus Jakarta Sans` provides clear technical legibility; the redundant "Overview" eyebrow pill above `<h1>` was removed and sidebar role tracking reduced from `0.2em` to `0.08em`.
- **Card Hierarchy (R-14):** Core competencies (`MikroTik` Expert, `AWS` Advanced, `Cisco` Advanced) and flagship `BI-FAST` financial infrastructure projects span wider/tinted tiers above supporting cards, eliminating orphan grid slots.
- **Experience Consistency (R-01, R-31):** Removed the decorative orange left border stripe from the Staff IT card so `.career-timeline` remains a functional multi-role marker rather than ornament.
- **Radius & Section Rhythm (R-05, R-11):** Standardized corners to an architectural scale (`0.375rem` badges, `0.5rem` controls/nav, `0.75rem-0.875rem` cards, `1rem` footer CTA) and varied lower sections (`Community` callout block and `Education` hairline list) instead of repeating identical cards.
