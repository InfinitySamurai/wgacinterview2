# WGAC Asset Refresh Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Update `index.html` to use WGAC's exact brand assets — Crapcase fonts, oatmeal/bloo colour tokens, and real product photography — so the page is visually indistinguishable from the Who Gives A Crap website style.

**Architecture:** All changes are confined to the single `index.html` file. Font assets are loaded via `@font-face` from WGAC's Shopify CDN. Product images replace emoji `<div>` placeholders. Colour and font-family values in the inline `<style>` block are updated in-place.

**Tech Stack:** HTML5, CSS3 (no build step, no dependencies)

---

## File Structure

| File | Changes |
|---|---|
| `index.html` | Add `@font-face` rules, update colour tokens, update font-families, swap emoji divs for `<img>` tags |

---

### Task 1: Add @font-face declarations

**Files:**
- Modify: `index.html` (inside `<style>` block, before all existing rules)

- [ ] **Step 1: Add the four @font-face blocks**

Insert the following at the very top of the `<style>` block, before the `*, *::before, *::after` rule:

```css
@font-face {
  font-family: 'CrapcaseDisplayBlackItalic';
  src: url('https://au.whogivesacrap.org/cdn/shop/files/CrapcaseDisplay-BlackItalic.otf') format('opentype');
  font-weight: 400;
  font-style: normal;
}

@font-face {
  font-family: 'CrapcaseDisplayMedium';
  src: url('https://au.whogivesacrap.org/cdn/shop/files/CrapcaseDisplay-Medium.otf') format('opentype');
  font-weight: 400;
  font-style: normal;
}

@font-face {
  font-family: 'Crapcase Text';
  src: url('https://au.whogivesacrap.org/cdn/shop/files/CrapcaseText-Regular.otf') format('opentype');
  font-weight: 400;
  font-style: normal;
}

@font-face {
  font-family: 'Crapcase Text';
  src: url('https://au.whogivesacrap.org/cdn/shop/files/CrapcaseText-Bold.otf') format('opentype');
  font-weight: 700;
  font-style: normal;
}
```

- [ ] **Step 2: Verify fonts load in browser**

Open `index.html` in a browser. Open DevTools → Network tab, filter by "Font". Reload. Expected: four `.otf` requests to `au.whogivesacrap.org` with status 200. (If CORS blocks them, they'll appear as failed — note this but continue; the page will fall back to system fonts.)

- [ ] **Step 3: Commit**

```bash
git add index.html
git commit -m "feat: add Crapcase @font-face declarations from WGAC CDN"
```

---

### Task 2: Update colour tokens

**Files:**
- Modify: `index.html` (inside `<style>` block)

- [ ] **Step 1: Update body background colour**

Change:
```css
background-color: #f5f0e8;
```
To:
```css
background-color: #f5f0e0;
```

- [ ] **Step 2: Update nav colours**

Change the `.nav` rule from:
```css
.nav {
  background-color: #2e7d32;
  padding: 1rem 2rem;
}
```
To:
```css
.nav {
  background-color: #ffffff;
  padding: 1rem 2rem;
  border-bottom: 1px solid #e6e6e6;
}
```

Change the `.nav-brand` rule from:
```css
.nav-brand {
  color: #ffffff;
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: 0.5px;
}
```
To:
```css
.nav-brand {
  color: #000000;
  font-size: 1.5rem;
  font-weight: 400;
  letter-spacing: 0.5px;
}
```

- [ ] **Step 3: Update panel selected border colour**

Change:
```css
.panel.selected {
  border-color: #2e7d32;
  box-shadow: 0 4px 20px rgba(46, 125, 50, 0.2);
}
```
To:
```css
.panel.selected {
  border-color: #4268ff;
  box-shadow: 0 4px 20px rgba(66, 104, 255, 0.2);
}
```

- [ ] **Step 4: Update price colour**

Change:
```css
.panel-price {
  font-size: 2.25rem;
  font-weight: 700;
  color: #2e7d32;
  margin-bottom: 0.25rem;
}
```
To:
```css
.panel-price {
  font-size: 2.25rem;
  font-weight: 700;
  color: #007a23;
  margin-bottom: 0.25rem;
}
```

- [ ] **Step 5: Update dropdown focus border**

Change:
```css
.product-select:focus {
  outline: none;
  border-color: #2e7d32;
}
```
To:
```css
.product-select:focus {
  outline: none;
  border-color: #4268ff;
}
```

- [ ] **Step 6: Update Buy Now button colours**

Change:
```css
.buy-btn {
  font-size: 1rem;
  font-weight: 700;
  padding: 0.75rem 2rem;
  background-color: #2e7d32;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s ease;
  letter-spacing: 0.5px;
}

.buy-btn:hover {
  background-color: #1b5e20;
}
```
To:
```css
.buy-btn {
  font-size: 1rem;
  font-weight: 700;
  padding: 0.75rem 2rem;
  background-color: #4268ff;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s ease;
  letter-spacing: 0.5px;
}

.buy-btn:hover {
  background-color: #0f47ff;
}
```

- [ ] **Step 7: Verify colours in browser**

Open `index.html`. Expected: white nav bar with black text, blue "Buy Now" button, blue panel border when 24 Pack is selected (default), green price text, oatmeal background.

- [ ] **Step 8: Commit**

```bash
git add index.html
git commit -m "feat: update colour tokens to WGAC brand palette"
```

---

### Task 3: Update font families

**Files:**
- Modify: `index.html` (inside `<style>` block)

- [ ] **Step 1: Update body font**

Change:
```css
body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background-color: #f5f0e0;
  color: #1a1a1a;
}
```
To:
```css
body {
  font-family: 'Crapcase Text', ui-sans-serif, system-ui, sans-serif;
  background-color: #f5f0e0;
  color: #1a1a1a;
}
```

- [ ] **Step 2: Update nav brand font**

Change:
```css
.nav-brand {
  color: #000000;
  font-size: 1.5rem;
  font-weight: 400;
  letter-spacing: 0.5px;
}
```
To:
```css
.nav-brand {
  color: #000000;
  font-family: 'CrapcaseDisplayBlackItalic', ui-sans-serif, system-ui, sans-serif;
  font-size: 1.5rem;
  font-weight: 400;
  letter-spacing: 0.5px;
}
```

- [ ] **Step 3: Update panel heading font and remove weight override**

Change:
```css
.panel-name {
  font-size: 2rem;
  font-weight: 800;
  margin-bottom: 0.5rem;
}
```
To:
```css
.panel-name {
  font-family: 'CrapcaseDisplayMedium', ui-sans-serif, system-ui, sans-serif;
  font-size: 2rem;
  font-weight: 400;
  margin-bottom: 0.5rem;
}
```

- [ ] **Step 4: Update Buy Now button font**

Change:
```css
.buy-btn {
  font-size: 1rem;
  font-weight: 700;
  padding: 0.75rem 2rem;
  background-color: #4268ff;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s ease;
  letter-spacing: 0.5px;
}
```
To:
```css
.buy-btn {
  font-family: 'Crapcase Text', ui-sans-serif, system-ui, sans-serif;
  font-size: 1rem;
  font-weight: 700;
  padding: 0.75rem 2rem;
  background-color: #4268ff;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s ease;
  letter-spacing: 0.5px;
}
```

- [ ] **Step 5: Update dropdown font**

Change:
```css
.product-select {
  font-size: 1rem;
  padding: 0.75rem 1.25rem;
  border: 2px solid #cccccc;
  border-radius: 8px;
  background: #ffffff;
  cursor: pointer;
  appearance: none;
  min-width: 220px;
}
```
To:
```css
.product-select {
  font-family: 'Crapcase Text', ui-sans-serif, system-ui, sans-serif;
  font-size: 1rem;
  padding: 0.75rem 1.25rem;
  border: 2px solid #cccccc;
  border-radius: 8px;
  background: #ffffff;
  cursor: pointer;
  appearance: none;
  min-width: 220px;
}
```

- [ ] **Step 6: Verify typography in browser**

Open `index.html`. Expected: brand name in the italic display font, product name headings in the medium display font, all body text and buttons in Crapcase Text. If fonts haven't loaded (CORS issue), the page will look the same as before — system fonts are the fallback.

- [ ] **Step 7: Commit**

```bash
git add index.html
git commit -m "feat: update typography to Crapcase font family"
```

---

### Task 4: Swap product images

**Files:**
- Modify: `index.html` (HTML markup + CSS for `.panel-image`)

- [ ] **Step 1: Replace emoji divs with img tags**

In the HTML, find the 24 Pack panel and replace:
```html
<div class="panel-image">🧻</div>
```
With:
```html
<img class="panel-image" src="https://au.whogivesacrap.org/cdn/shop/files/WGACProductPrimaryPhotos.jpg" alt="24 Pack toilet paper" />
```

Find the 48 Pack panel and replace:
```html
<div class="panel-image">🧻</div>
```
With:
```html
<img class="panel-image" src="https://au.whogivesacrap.org/cdn/shop/files/02222023_WGAC_48pkRec_Producthero_white_Fri_1254.jpg" alt="48 Pack toilet paper" />
```

- [ ] **Step 2: Update .panel-image CSS**

Change:
```css
.panel-image {
  font-size: 6rem;
  line-height: 1;
  margin-bottom: 1.5rem;
}
```
To:
```css
.panel-image {
  width: 100%;
  max-height: 260px;
  object-fit: contain;
  margin-bottom: 1.5rem;
  display: block;
}
```

- [ ] **Step 3: Verify images in browser**

Open `index.html`. Expected: real WGAC product photos displayed in each panel, contained within the card without overflow or distortion. Both images load from the WGAC CDN (check Network tab if uncertain).

- [ ] **Step 4: Commit**

```bash
git add index.html
git commit -m "feat: replace emoji placeholders with WGAC product images"
```

---

## Done

All four tasks complete. `index.html` now uses WGAC's exact Crapcase fonts, oatmeal/bloo/monstera colour tokens, and real product photography. The page should be visually close to the Who Gives A Crap website style.
