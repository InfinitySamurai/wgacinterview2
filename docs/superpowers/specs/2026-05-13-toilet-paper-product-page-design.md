# Toilet Paper Product Page — Design Spec

**Date:** 2026-05-13  
**Stack:** Raw HTML + JavaScript (single file, no build step, no dependencies)

---

## Overview

A single-page product listing for two toilet paper products, styled to resemble the Who Gives A Crap website (https://au.whogivesacrap.org/). The page allows a user to view both products, select one via a dropdown, and click a "Buy Now" button (no-op for now).

---

## Visual Style

- Background: off-white (`#f5f0e8`)
- Typography: bold, rounded sans-serif headings (system font stack)
- Accent colour: WGAC-style green (approx. `#2e7d32`) for buttons and selection highlights
- Warm neutrals for panel backgrounds and borders
- Slim top nav bar displaying the brand name

---

## Page Structure

```
[ Nav bar ]
[ Hero panels: 24 Pack | 48 Pack ]
[ Purchase bar: dropdown + Buy Now button ]
```

All in a single `index.html` file with:
- Inline `<style>` block in `<head>`
- `<script>` block at the bottom of `<body>`

---

## Hero Panels

Two panels displayed side-by-side using CSS Grid (50/50 split). On narrow viewports (< 700px) they stack vertically via a media query.

Each panel contains:

| Element | Detail |
|---|---|
| Product image | Styled `<div>` placeholder with a toilet paper roll emoji (no image assets) |
| Product name | "24 Pack" / "48 Pack" — large bold heading |
| Tagline | "Perfect for smaller households" / "Stock up and save" |
| Price | $14.99 / $26.99 — displayed prominently |
| Unit price | "62¢ per roll" / "56¢ per roll" — smaller text below price |

**Interaction:** Clicking a panel highlights it with a green border and auto-selects the corresponding option in the purchase dropdown.

---

## Purchase Bar

Centered below the panels. Contains:

- `<select>` dropdown with two options:
  - "24 Pack — $14.99"
  - "48 Pack — $26.99"
- "Buy Now" button styled in green — no-op on click

**Sync behaviour:**
- Clicking a panel → updates the dropdown to that product
- Changing the dropdown → updates the highlighted panel
- Default state on page load: 24 Pack selected

---

## JavaScript Behaviour

- No framework, no libraries
- Two-way sync between panel highlight state and dropdown value
- "Buy Now" button click handler fires but does nothing
- All logic in a single `<script>` block

---

## Out of Scope

- Actual purchase/cart integration
- Real product images
- Quantity selector
- Mobile nav menu
