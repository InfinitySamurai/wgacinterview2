# Promo Code Feature — Design Spec

**Date:** 2026-05-13  
**Stack:** Node.js (built-ins only) + existing raw HTML + vanilla JavaScript

---

## Overview

Add a promo code input to the product page purchase bar. When a valid code is submitted, all displayed prices update to reflect a 10% discount. Validation happens server-side against a plain text file on the local filesystem, so valid codes are never exposed to the browser.

---

## Architecture

The existing `index.html` is currently opened as a local file. This feature introduces a thin Node.js server so the page can make HTTP requests for validation.

| File | Responsibility |
|---|---|
| `server.js` | Serves `index.html` and handles promo code validation |
| `promo-codes.txt` | One valid promo code per line |
| `index.html` | Updated with promo UI and discount logic |

Run with `node server.js`, then browse to `http://localhost:3000`.

---

## Server (`server.js`)

Uses only Node.js built-in modules: `http`, `fs`, `path`. No npm, no install step.

**Routes:**

| Method | Path | Behaviour |
|---|---|---|
| `GET /` | Serves `index.html` | Reads and pipes the file |
| `POST /validate-promo` | Validates a promo code | Reads `promo-codes.txt`, checks submitted code case-insensitively, returns `{ "valid": true }` or `{ "valid": false }` |

The full list of valid codes is read fresh from disk on each request. Codes never leave the server.

**Error handling:** If `promo-codes.txt` does not exist, respond `{ "valid": false }` (no crash).

---

## Promo Codes File (`promo-codes.txt`)

- One code per line, plain text
- Matching is case-insensitive (server normalises to uppercase before comparing)
- Example content:
  ```
  SAVE10
  WELCOME
  ROLLWITHIT
  ```

---

## UI Changes (`index.html`)

### Purchase bar layout

The promo code controls are added to the left of the existing dropdown:

```
[ Promo input ] [ Apply ] [ Product dropdown ] [ Buy Now ]
```

On narrow viewports the bar already wraps (`flex-wrap: wrap`), so the new controls wrap naturally.

### Prices

Original prices are stored as JS constants (not re-read from the DOM):

| Product | Original price | Discounted (10% off) |
|---|---|---|
| 24 Pack | $14.99 | $13.49 |
| 48 Pack | $26.99 | $24.29 |
| 24 Pack unit | 62¢ per roll | 56¢ per roll |
| 48 Pack unit | 56¢ per roll | 50¢ per roll |

When a valid code is applied, the JS updates:
- Both panel price elements (`.panel-price`)
- Both panel unit price elements (`.panel-unit-price`)
- Both `<option>` texts in the product dropdown

### Promo code interaction states

| State | UI behaviour |
|---|---|
| Default | Input empty, Apply button enabled |
| Invalid code submitted | Inline error message near input: "Invalid promo code" |
| Valid code applied | Prices update, input and Apply button disabled, inline confirmation: "10% discount applied" |

The Apply button triggers on click only (no form submit, no Enter key handling required).

### JavaScript

- No framework, no libraries
- `applyDiscount()` function computes and sets all price DOM elements to discounted values
- `fetch('/validate-promo', { method: 'POST', body: code })` sends the code as plain text
- Discount is one-time per page load — once applied, controls lock

---

## Out of Scope

- Removing or toggling the discount after it's applied
- Multiple promo codes
- Per-code discount amounts
- Persisting the applied discount across page reloads
- Any purchase/cart integration
