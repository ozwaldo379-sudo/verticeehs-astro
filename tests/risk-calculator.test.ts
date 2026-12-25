import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MIN_UMAS,
  MAX_UMAS,
  SECTORS,
  calculateStpsRange,
  formatUma,
  buildCalculatorWhatsAppUrl,
  buildCalculatorSummaryText,
} from '../src/lib/risk-calculator.ts';

test('rango legal del Art. 994 fr. V LFT', () => {
  assert.equal(MIN_UMAS, 250);
  assert.equal(MAX_UMAS, 5000);
  assert.equal(Object.keys(SECTORS).length, 4);
});

test('el rango es el legal multiplicado por los puntos, igual en todos los sectores', () => {
  for (const key of ['manufactura', 'construccion', 'logistica', 'corporativo'] as const) {
    const res = calculateStpsRange(key, 3);
    assert.equal(res.lowUmas, 750);
    assert.equal(res.highUmas, 15000);
  }
});

test('los puntos se limitan entre 1 y 10', () => {
  assert.equal(calculateStpsRange('manufactura', 0).points, 1);
  assert.equal(calculateStpsRange('manufactura', 50).points, 10);
  assert.equal(calculateStpsRange('manufactura', NaN).points, 1);
});

test('textos en UMA, nunca en pesos', () => {
  const res = calculateStpsRange('manufactura', 3);
  assert.equal(formatUma(15000), '15,000 UMA');

  const url = buildCalculatorWhatsAppUrl(res);
  assert.ok(url.startsWith('https://wa.me/5212215260489?text='));
  const decoded = decodeURIComponent(url.replace('https://wa.me/5212215260489?text=', ''));
  assert.ok(decoded.includes('Manufactura'));
  assert.ok(decoded.includes('3 puntos sin evidencia'));

  const summary = buildCalculatorSummaryText(res);
  assert.ok(summary.includes('Art. 994 fr. V'));
  assert.ok(summary.includes('Art. 992'));
  for (const text of [decoded, summary]) assert.ok(!/MXN|\$/.test(text));
});
