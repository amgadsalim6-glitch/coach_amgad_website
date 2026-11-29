import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildPackageWhatsAppMessage,
  buildWhatsAppUrl,
  normalizeWhatsAppDigits,
  sanitizeSafeUrl,
} from './whatsapp';

test('normalizes Egyptian 11-digit mobile numbers to country code 20', () => {
  assert.equal(normalizeWhatsAppDigits('01012345678'), '201012345678');
  assert.equal(normalizeWhatsAppDigits('+20 101 234 5678'), '201012345678');
});

test('generates package-specific pre-filled WhatsApp messages and URLs', () => {
  const basicMsg = buildPackageWhatsAppMessage('BASIC');
  const proMsg = buildPackageWhatsAppMessage('PRO');
  const vipMsg = buildPackageWhatsAppMessage('VIP');

  assert.ok(basicMsg.includes('BASIC 45-day'));
  assert.ok(proMsg.includes('PRO 90-day'));
  assert.ok(vipMsg.includes('VIP 135-day'));

  const url = buildWhatsAppUrl('01012345678', proMsg);
  assert.ok(url.startsWith('https://wa.me/201012345678?text='));
  assert.ok(url.includes(encodeURIComponent('PRO 90-day')));
});

test('blocks unsafe javascript: and data: URLs in sanitizeSafeUrl', () => {
  assert.equal(sanitizeSafeUrl('javascript:alert(1)'), '');
  assert.equal(sanitizeSafeUrl('data:text/html,<script>alert(1)</script>'), '');
  assert.equal(sanitizeSafeUrl('https://instagram.com/coach'), 'https://instagram.com/coach');
  assert.equal(sanitizeSafeUrl('/uploads/photo.jpg'), '/uploads/photo.jpg');
});
