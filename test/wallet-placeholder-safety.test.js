'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { generateWallet, SurayaWallet, ERROR_CODE } = require('../wallet/wallet-core');

test('placeholder wallet core refuses to generate pseudo-addresses or in-memory balances', () => {
  assert.throws(() => generateWallet(), error => error.code === ERROR_CODE);
  assert.throws(() => new SurayaWallet(), error => error.code === ERROR_CODE);
});

test('wallet UI does not fabricate balances, addresses, or local transfers', () => {
  const html = fs.readFileSync(path.join(__dirname, '../wallet/wallet-ui.fa.html'), 'utf8');
  assert.match(html, /عملیات مالی غیرفعال/);
  assert.match(html, /هیچ موجودی یا دارایی ساختگی نمایش داده نمی‌شود/);
  assert.match(html, /ساخت کیف امن/);
  assert.match(html, /واریز و برداشت ریالی/);
  assert.match(html, /disabled/);
  assert.doesNotMatch(html, /Math\.random\(/);
  assert.doesNotMatch(html, /balances\s*:\s*\{\s*ARZA\s*:\s*100/);
  assert.doesNotMatch(html, /ارسال ثبت شد \(نسخه آزمایشی محلی\)/);
  assert.doesNotMatch(html, /privateKey/);
});
