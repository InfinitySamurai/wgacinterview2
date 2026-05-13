# Promo Code Feature Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a promo code input to the purchase bar that validates against a local text file via a Node.js server and applies a 10% discount to all displayed prices on success.

**Architecture:** A thin `server.js` (Node.js built-ins only, no npm) replaces direct file:// access — it serves `index.html` on GET `/` and validates promo codes on POST `/validate-promo` by reading `promo-codes.txt` from disk. `index.html` gains a promo input + Apply button in the purchase bar and vanilla JS that fetches the validation endpoint, then updates panel prices, unit prices, and dropdown option text.

**Tech Stack:** Node.js 18+ (built-in `http`, `fs`, `path`, `node:test`), HTML5, CSS3, vanilla JavaScript (ES6)

---

## File Structure

| File | Action | Responsibility |
|---|---|---|
| `promo-codes.txt` | Create | One valid promo code per line |
| `server.test.js` | Create | Tests for `isValidCode` |
| `server.js` | Create | HTTP server + `isValidCode` validation logic |
| `index.html` | Modify | Promo UI markup, styles, and JS discount logic |

---

### Task 1: Create `promo-codes.txt`

**Files:**
- Create: `promo-codes.txt`

- [ ] **Step 1: Create the promo codes file**

Create `promo-codes.txt` in the project root:

```
SAVE10
WELCOME
ROLLWITHIT
```

- [ ] **Step 2: Commit**

```bash
git add promo-codes.txt
git commit -m "feat: add promo codes data file"
```

---

### Task 2: Write failing tests for `isValidCode`

**Files:**
- Create: `server.test.js`

- [ ] **Step 1: Create `server.test.js`**

```js
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { isValidCode } = require('./server');

test('returns true for a valid code', function(t) {
  const tmp = path.join(os.tmpdir(), 'promo-test-1.txt');
  fs.writeFileSync(tmp, 'SAVE10\nWELCOME\n');
  assert.strictEqual(isValidCode('SAVE10', tmp), true);
  fs.unlinkSync(tmp);
});

test('is case-insensitive', function(t) {
  const tmp = path.join(os.tmpdir(), 'promo-test-2.txt');
  fs.writeFileSync(tmp, 'SAVE10\n');
  assert.strictEqual(isValidCode('save10', tmp), true);
  fs.unlinkSync(tmp);
});

test('returns false for an invalid code', function(t) {
  const tmp = path.join(os.tmpdir(), 'promo-test-3.txt');
  fs.writeFileSync(tmp, 'SAVE10\n');
  assert.strictEqual(isValidCode('INVALID', tmp), false);
  fs.unlinkSync(tmp);
});

test('returns false when file does not exist', function(t) {
  assert.strictEqual(isValidCode('SAVE10', '/nonexistent/path/codes.txt'), false);
});
```

- [ ] **Step 2: Run tests to verify they fail**

```bash
node --test server.test.js
```

Expected: tests fail with `Error: Cannot find module './server'`

- [ ] **Step 3: Commit the test file**

```bash
git add server.test.js
git commit -m "test: add failing tests for isValidCode"
```

---

### Task 3: Create `server.js`

**Files:**
- Create: `server.js`

- [ ] **Step 1: Create `server.js`**

```js
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

function isValidCode(code, codesFile) {
  if (codesFile === undefined) {
    codesFile = path.join(__dirname, 'promo-codes.txt');
  }
  try {
    const content = fs.readFileSync(codesFile, 'utf8');
    const codes = content.split('\n').map(function(c) {
      return c.trim().toUpperCase();
    }).filter(Boolean);
    return codes.includes(code.trim().toUpperCase());
  } catch (e) {
    return false;
  }
}

const server = http.createServer(function(req, res) {
  if (req.method === 'GET' && req.url === '/') {
    fs.readFile(path.join(__dirname, 'index.html'), function(err, data) {
      if (err) {
        res.writeHead(500);
        res.end('Internal Server Error');
        return;
      }
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(data);
    });
    return;
  }

  if (req.method === 'POST' && req.url === '/validate-promo') {
    let body = '';
    req.on('data', function(chunk) { body += chunk; });
    req.on('end', function() {
      const valid = isValidCode(body.trim());
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ valid: valid }));
    });
    return;
  }

  res.writeHead(404);
  res.end('Not Found');
});

if (require.main === module) {
  server.listen(PORT, function() {
    console.log('Server running at http://localhost:' + PORT);
  });
}

module.exports = { isValidCode };
```

- [ ] **Step 2: Run tests to verify they pass**

```bash
node --test server.test.js
```

Expected: all 4 tests pass, output shows `✔ returns true for a valid code`, `✔ is case-insensitive`, `✔ returns false for an invalid code`, `✔ returns false when file does not exist`

- [ ] **Step 3: Verify the server starts and serves `index.html`**

In one terminal:
```bash
node server.js
```
Expected output: `Server running at http://localhost:3000`

In a second terminal:
```bash
curl http://localhost:3000/
```
Expected: HTML content of `index.html` is printed. Stop the server with Ctrl+C.

- [ ] **Step 4: Verify the validate-promo endpoint**

Start the server, then in a second terminal:
```bash
curl -X POST http://localhost:3000/validate-promo -d "SAVE10"
```
Expected: `{"valid":true}`

```bash
curl -X POST http://localhost:3000/validate-promo -d "FAKECODE"
```
Expected: `{"valid":false}`

```bash
curl -X POST http://localhost:3000/validate-promo -d "save10"
```
Expected: `{"valid":true}` (case-insensitive)

Stop the server with Ctrl+C.

- [ ] **Step 5: Commit**

```bash
git add server.js
git commit -m "feat: add Node.js server with promo code validation endpoint"
```

---

### Task 4: Add promo UI markup and styles to `index.html`

**Files:**
- Modify: `index.html`

- [ ] **Step 1: Add promo message div to the purchase bar**

In the `.purchase-bar` div, add a `<p>` after the existing `<button id="buy-btn">`:

Replace:
```html
    <div class="purchase-bar">
      <select class="product-select" id="product-select">
        <option value="24">24 Pack — $14.99</option>
        <option value="48">48 Pack — $26.99</option>
      </select>
      <button class="buy-btn" id="buy-btn">Buy Now</button>
    </div>
```

With:
```html
    <div class="purchase-bar">
      <input type="text" class="promo-input" id="promo-input" placeholder="Promo code" aria-label="Promo code" />
      <button class="promo-btn" id="promo-btn">Apply</button>
      <select class="product-select" id="product-select">
        <option value="24">24 Pack — $14.99</option>
        <option value="48">48 Pack — $26.99</option>
      </select>
      <button class="buy-btn" id="buy-btn">Buy Now</button>
      <p class="promo-message" id="promo-message"></p>
    </div>
```

- [ ] **Step 2: Add promo styles to the `<style>` block**

Append these rules inside the `<style>` block, after the `.buy-btn:hover` rule:

```css
    .promo-input {
      font-size: 1rem;
      padding: 0.75rem 1.25rem;
      border: 2px solid #cccccc;
      border-radius: 8px;
      background: #ffffff;
      min-width: 160px;
    }

    .promo-input:focus {
      outline: none;
      border-color: #2e7d32;
    }

    .promo-btn {
      font-size: 1rem;
      font-weight: 700;
      padding: 0.75rem 1.25rem;
      background-color: #ffffff;
      color: #2e7d32;
      border: 2px solid #2e7d32;
      border-radius: 8px;
      cursor: pointer;
      transition: background-color 0.2s ease, color 0.2s ease;
    }

    .promo-btn:hover {
      background-color: #2e7d32;
      color: #ffffff;
    }

    .promo-btn:disabled,
    .promo-input:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .promo-message {
      font-size: 0.9rem;
      margin-top: 0.5rem;
      width: 100%;
      text-align: center;
    }

    .promo-message.success {
      color: #2e7d32;
    }

    .promo-message.error {
      color: #c62828;
    }
```

- [ ] **Step 3: Verify in browser**

Start the server (`node server.js`) and open `http://localhost:3000`.

Expected:
- A text input labelled "Promo code" and an "Apply" button appear to the left of the product dropdown.
- The input has a grey border that turns green on focus.
- The "Apply" button is white with a green border; hovering fills it green.
- The `<p id="promo-message">` is invisible (empty).

Stop the server.

- [ ] **Step 4: Commit**

```bash
git add index.html
git commit -m "feat: add promo code UI markup and styles"
```

---

### Task 5: Add JavaScript promo validation logic to `index.html`

**Files:**
- Modify: `index.html`

- [ ] **Step 1: Add promo constants and DOM references to the `<script>` block**

Add these lines at the top of the `<script>` block, before the existing `const panels = ...` line:

```js
    const promoInput = document.getElementById('promo-input');
    const promoBtn = document.getElementById('promo-btn');
    const promoMessage = document.getElementById('promo-message');

    var PRODUCTS = {
      '24': { price: 14.99, unitPrice: 0.62 },
      '48': { price: 26.99, unitPrice: 0.56 }
    };

    function formatUnitPrice(val) {
      return Math.round(val * 100) + '¢ per roll';
    }

    function applyDiscount() {
      Object.keys(PRODUCTS).forEach(function(key) {
        var orig = PRODUCTS[key];
        var discountedPrice = (orig.price * 0.9).toFixed(2);
        var discountedUnit = formatUnitPrice(orig.unitPrice * 0.9);

        var panel = document.getElementById('panel-' + key);
        panel.querySelector('.panel-price').textContent = '$' + discountedPrice;
        panel.querySelector('.panel-unit-price').textContent = discountedUnit;

        var option = select.querySelector('option[value="' + key + '"]');
        option.textContent = key + ' Pack — $' + discountedPrice;
      });
    }

    promoBtn.addEventListener('click', function() {
      var code = promoInput.value.trim();
      if (!code) return;

      fetch('/validate-promo', {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain' },
        body: code
      })
        .then(function(res) { return res.json(); })
        .then(function(data) {
          if (data.valid) {
            applyDiscount();
            promoInput.disabled = true;
            promoBtn.disabled = true;
            promoMessage.textContent = '10% discount applied';
            promoMessage.className = 'promo-message success';
          } else {
            promoMessage.textContent = 'Invalid promo code';
            promoMessage.className = 'promo-message error';
          }
        });
    });
```

- [ ] **Step 2: Verify valid promo code applies discount**

Start the server (`node server.js`) and open `http://localhost:3000`.

Type `SAVE10` in the promo input and click Apply.

Expected:
- 24 Pack panel: price updates to `$13.49`, unit price updates to `56¢ per roll`
- 48 Pack panel: price updates to `$24.29`, unit price updates to `50¢ per roll`
- Dropdown options update to `24 Pack — $13.49` and `48 Pack — $24.29`
- The promo input and Apply button become disabled (faded)
- Green message reads `10% discount applied`

- [ ] **Step 3: Verify invalid promo code shows error**

Reload the page. Type `FAKECODE` and click Apply.

Expected:
- Prices do not change
- Red message reads `Invalid promo code`
- Input and button remain enabled (user can try again)

- [ ] **Step 4: Verify case-insensitive**

Reload the page. Type `save10` (lowercase) and click Apply.

Expected: same behaviour as `SAVE10` — prices update, discount message appears.

- [ ] **Step 5: Verify one-time use**

Reload the page. Apply `SAVE10`. Then try to apply again — the input and button are disabled, so no second request can be made.

- [ ] **Step 6: Commit**

```bash
git add index.html
git commit -m "feat: add promo code validation and discount logic"
```

---

## Done

The feature is complete. Run `node server.js` and browse to `http://localhost:3000`. Valid codes from `promo-codes.txt` apply a 10% discount to all displayed prices.
