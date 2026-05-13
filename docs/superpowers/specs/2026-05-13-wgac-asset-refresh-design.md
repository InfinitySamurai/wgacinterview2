# WGAC Asset Refresh — Design Spec

**Date:** 2026-05-13  
**Builds on:** `docs/superpowers/specs/2026-05-13-toilet-paper-product-page-design.md`  
**Scope:** Update `index.html` in-place — no new files, no build step

---

## Goal

Make the existing product page look authentically like the Who Gives A Crap website by replacing approximated styles with WGAC's exact assets: their proprietary fonts, brand colour tokens, and product photography.

---

## Asset Loading

Four `@font-face` declarations added at the top of the inline `<style>` block, linking directly to WGAC's Shopify CDN:

| Font name | CDN URL |
|---|---|
| `CrapcaseDisplayBlackItalic` | `https://au.whogivesacrap.org/cdn/shop/files/CrapcaseDisplay-BlackItalic.otf` |
| `CrapcaseDisplayMedium` | `https://au.whogivesacrap.org/cdn/shop/files/CrapcaseDisplay-Medium.otf` |
| `Crapcase Text` (weight 400) | `https://au.whogivesacrap.org/cdn/shop/files/CrapcaseText-Regular.otf` |
| `Crapcase Text` (weight 700) | `https://au.whogivesacrap.org/cdn/shop/files/CrapcaseText-Bold.otf` |

Fallback stack for all font families: `ui-sans-serif, system-ui, sans-serif`.

Product images replace the emoji `<div>` placeholders with `<img>` tags:

| Product | Image URL |
|---|---|
| 24 Pack | `https://au.whogivesacrap.org/cdn/shop/files/WGACProductPrimaryPhotos.jpg` |
| 48 Pack | `https://au.whogivesacrap.org/cdn/shop/files/02222023_WGAC_48pkRec_Producthero_white_Fri_1254.jpg` |

Images styled with `width: 100%; max-height: 260px; object-fit: contain;`.

---

## Colour Palette

All green/approximated values replaced with WGAC's exact design tokens:

| Element | Old value | New value | Token name |
|---|---|---|---|
| Page background | `#f5f0e8` | `#f5f0e0` | `--color-oatmeal-070` |
| Nav background | `#2e7d32` | `#ffffff` | `--color-white` |
| Nav text | `#ffffff` | `#000000` | `--color-black` |
| Panel selected border | `#2e7d32` | `#4268ff` | `--color-bloo-080` |
| Price text | `#2e7d32` | `#007a23` | `--color-monstera-080` |
| Buy Now background | `#2e7d32` | `#4268ff` | `--color-bloo-080` |
| Buy Now hover | `#1b5e20` | `#0f47ff` | `--color-bloo-090` |
| Dropdown focus border | `#2e7d32` | `#4268ff` | `--color-bloo-080` |

---

## Typography

`font-weight` overrides removed from headings — Crapcase faces are already weight-specific.

| Element | Old | New |
|---|---|---|
| Nav brand name | system font, bold | `CrapcaseDisplayBlackItalic` |
| Panel `<h2>` headings | system font, weight 800 | `CrapcaseDisplayMedium` |
| Body / taglines / prices / unit prices | system font stack | `Crapcase Text` (400) |
| Dropdown + Buy Now button | system font | `Crapcase Text` (700) |

---

## Out of Scope

- Downloading or self-hosting WGAC font files
- Any layout or interaction changes
- Adding CORS handling or font fallback logic beyond the existing system font stack
