# Toilet Paper Product Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single `index.html` product page for two toilet paper products styled after Who Gives A Crap, with side-by-side hero panels, a purchase dropdown, and a no-op "Buy Now" button.

**Architecture:** Everything lives in one `index.html` file — an inline `<style>` block in `<head>` handles all styling, and a `<script>` block at the bottom of `<body>` handles all interactivity. No build step, no external dependencies, no frameworks.

**Tech Stack:** HTML5, CSS3, vanilla JavaScript (ES6)

---

## File Structure

| File | Responsibility |
|---|---|
| `index.html` | Complete page — markup, styles, and script |

---

### Task 1: HTML skeleton and nav bar

**Files:**
- Create: `index.html`

- [ ] **Step 1: Create the HTML skeleton with nav bar**

Create `index.html` with the following content:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Good Roll Co.</title>
  <style>
    /* styles go here in later tasks */
  </style>
</head>
<body>
  <nav class="nav">
    <span class="nav-brand">Good Roll Co.</span>
  </nav>

  <main class="main">
    <!-- hero panels go here in Task 2 -->
    <!-- purchase bar goes here in Task 3 -->
  </main>

  <script>
    // interactivity goes here in Task 4
  </script>
</body>
</html>
```

- [ ] **Step 2: Verify in browser**

Open `index.html` in a browser. Expected: blank page with "Good Roll Co." text visible, no console errors.

- [ ] **Step 3: Commit**

```bash
git add index.html
git commit -m "feat: add HTML skeleton and nav bar"
```

---

### Task 2: Hero panels markup and styles

**Files:**
- Modify: `index.html`

- [ ] **Step 1: Add hero panels markup**

Replace the `<!-- hero panels go here in Task 2 -->` comment with:

```html
<section class="panels">
  <div class="panel" id="panel-24" data-value="24">
    <div class="panel-image">🧻</div>
    <h2 class="panel-name">24 Pack</h2>
    <p class="panel-tagline">Perfect for smaller households</p>
    <p class="panel-price">$14.99</p>
    <p class="panel-unit-price">62¢ per roll</p>
  </div>
  <div class="panel" id="panel-48" data-value="48">
    <div class="panel-image">🧻</div>
    <h2 class="panel-name">48 Pack</h2>
    <p class="panel-tagline">Stock up and save</p>
    <p class="panel-price">$26.99</p>
    <p class="panel-unit-price">56¢ per roll</p>
  </div>
</section>
```

- [ ] **Step 2: Add styles for panels**

Replace the `/* styles go here in later tasks */` comment with:

```css
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background-color: #f5f0e8;
  color: #1a1a1a;
}

/* Nav */
.nav {
  background-color: #2e7d32;
  padding: 1rem 2rem;
}

.nav-brand {
  color: #ffffff;
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: 0.5px;
}

/* Main */
.main {
  max-width: 1100px;
  margin: 3rem auto;
  padding: 0 1.5rem;
}

/* Panels */
.panels {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}

.panel {
  background: #ffffff;
  border-radius: 16px;
  border: 3px solid transparent;
  padding: 2.5rem 2rem;
  text-align: center;
  cursor: pointer;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.panel:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.panel.selected {
  border-color: #2e7d32;
  box-shadow: 0 4px 20px rgba(46, 125, 50, 0.2);
}

.panel-image {
  font-size: 6rem;
  line-height: 1;
  margin-bottom: 1.5rem;
}

.panel-name {
  font-size: 2rem;
  font-weight: 800;
  margin-bottom: 0.5rem;
}

.panel-tagline {
  font-size: 1rem;
  color: #666666;
  margin-bottom: 1.25rem;
}

.panel-price {
  font-size: 2.25rem;
  font-weight: 700;
  color: #2e7d32;
  margin-bottom: 0.25rem;
}

.panel-unit-price {
  font-size: 0.9rem;
  color: #888888;
}

/* Responsive */
@media (max-width: 700px) {
  .panels {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 3: Verify in browser**

Open `index.html`. Expected: green nav bar, two white card panels side-by-side with emoji, product names, prices. Panels should be unstacked on mobile width.

- [ ] **Step 4: Commit**

```bash
git add index.html
git commit -m "feat: add hero panels markup and styles"
```

---

### Task 3: Purchase bar markup and styles

**Files:**
- Modify: `index.html`

- [ ] **Step 1: Add purchase bar markup**

Replace the `<!-- purchase bar goes here in Task 3 -->` comment with:

```html
<div class="purchase-bar">
  <select class="product-select" id="product-select">
    <option value="24">24 Pack — $14.99</option>
    <option value="48">48 Pack — $26.99</option>
  </select>
  <button class="buy-btn" id="buy-btn">Buy Now</button>
</div>
```

- [ ] **Step 2: Add purchase bar styles**

Append the following to the existing `<style>` block (after the `@media` rule):

```css
/* Purchase bar */
.purchase-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-top: 2.5rem;
  flex-wrap: wrap;
}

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

.product-select:focus {
  outline: none;
  border-color: #2e7d32;
}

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

- [ ] **Step 3: Verify in browser**

Expected: a dropdown and green "Buy Now" button centered below the panels. Clicking "Buy Now" does nothing.

- [ ] **Step 4: Commit**

```bash
git add index.html
git commit -m "feat: add purchase bar markup and styles"
```

---

### Task 4: JavaScript — panel/dropdown sync

**Files:**
- Modify: `index.html`

- [ ] **Step 1: Add interactivity script**

Replace the `// interactivity goes here in Task 4` comment with:

```js
const panels = document.querySelectorAll('.panel');
const select = document.getElementById('product-select');
const buyBtn = document.getElementById('buy-btn');

function selectProduct(value) {
  panels.forEach(function(panel) {
    if (panel.dataset.value === value) {
      panel.classList.add('selected');
    } else {
      panel.classList.remove('selected');
    }
  });
  select.value = value;
}

// Panel click → update dropdown and highlight
panels.forEach(function(panel) {
  panel.addEventListener('click', function() {
    selectProduct(panel.dataset.value);
  });
});

// Dropdown change → update panel highlight
select.addEventListener('change', function() {
  selectProduct(select.value);
});

// Buy Now is a no-op
buyBtn.addEventListener('click', function() {
  // intentionally empty
});

// Default selection on load
selectProduct('24');
```

- [ ] **Step 2: Verify panel → dropdown sync**

Open `index.html`. Click the 48 Pack panel. Expected: 48 Pack panel gets green border, dropdown changes to "48 Pack — $26.99".

- [ ] **Step 3: Verify dropdown → panel sync**

With 48 Pack still selected, change the dropdown back to "24 Pack — $14.99". Expected: 24 Pack panel gets green border, 48 Pack panel loses it.

- [ ] **Step 4: Verify default state**

Reload the page. Expected: 24 Pack panel has green border, dropdown shows "24 Pack — $14.99".

- [ ] **Step 5: Verify Buy Now is a no-op**

Click "Buy Now". Expected: nothing happens, no console errors.

- [ ] **Step 6: Commit**

```bash
git add index.html
git commit -m "feat: add panel and dropdown sync interactivity"
```

---

## Done

The page is complete. Final state: `index.html` is a self-contained product page with a nav bar, two interactive hero panels, a synced dropdown, and a no-op "Buy Now" button.
