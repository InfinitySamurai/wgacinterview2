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
