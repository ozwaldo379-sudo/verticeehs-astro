import test from 'node:test';
import assert from 'node:assert/strict';
import {
  UMA_2026,
  MIN_UMAS,
  MAX_UMAS,
  MIN_FINE_PER_VIOLATION,
  MAX_FINE_PER_VIOLATION,
  SECTORS,
  calculateStpsRisk,
  formatMxn,
  buildCalculatorWhatsAppUrl,
  buildCalculatorSummaryText,
} from '../src/lib/risk-calculator.ts';

test('constantes legales LFT y UMA 2026 exactas', () => {
  assert.equal(UMA_2026, 117.31);
  assert.equal(MIN_UMAS, 250);
  assert.equal(MAX_UMAS, 5000);
  assert.equal(MIN_FINE_PER_VIOLATION, 29328);
  assert.equal(MAX_FINE_PER_VIOLATION, 586550);
  assert.equal(Object.keys(SECTORS).length, 4);
});

test('calculateStpsRisk calcula rangos enteros válidos para manufactura con 80 empleados', () => {
  const res = calculateStpsRisk('manufactura', 80);
  assert.equal(res.employees, 80);
  assert.equal(res.sectorKey, 'manufactura');
  assert.ok(Number.isInteger(res.estimatedLow));
  assert.ok(Number.isInteger(res.estimatedHigh));
  assert.ok(res.estimatedLow >= MIN_FINE_PER_VIOLATION);
  assert.ok(res.estimatedHigh >= MAX_FINE_PER_VIOLATION);
  assert.ok(res.estimatedHigh > res.estimatedLow);
  assert.ok(!Number.isNaN(res.estimatedLow));
  assert.ok(!Number.isNaN(res.estimatedHigh));
});

test('calculateStpsRisk hace clamping de empleados entre 10 y 1000', () => {
  const low = calculateStpsRisk('corporativo', 5);
  const high = calculateStpsRisk('construccion', 2500);
  assert.equal(low.employees, 10);
  assert.equal(high.employees, 1000);
});

test('exposición respeta jerarquía construccion > manufactura > logistica > corporativo', () => {
  const c = calculateStpsRisk('construccion', 100);
  const m = calculateStpsRisk('manufactura', 100);
  const l = calculateStpsRisk('logistica', 100);
  const o = calculateStpsRisk('corporativo', 100);

  assert.ok(c.estimatedHigh > m.estimatedHigh);
  assert.ok(m.estimatedHigh > l.estimatedHigh);
  assert.ok(l.estimatedHigh > o.estimatedHigh);
});

test('formatMxn formatea importes en pesos mexicanos sin decimales', () => {
  const formatted = formatMxn(586550);
  assert.ok(formatted.includes('586'));
  assert.ok(formatted.includes('550'));
  assert.ok(formatted.includes('$'));
});

test('buildCalculatorWhatsAppUrl y buildCalculatorSummaryText incluyen datos y marco LFT', () => {
  const res = calculateStpsRisk('manufactura', 80);
  const url = buildCalculatorWhatsAppUrl(res);
  assert.ok(url.startsWith('https://wa.me/5212213050039?text='));

  const decoded = decodeURIComponent(url.replace('https://wa.me/5212213050039?text=', ''));
  assert.ok(decoded.includes('Manufactura'));
  assert.ok(decoded.includes('80'));
  assert.ok(decoded.includes('MXN'));

  const summary = buildCalculatorSummaryText(res);
  assert.ok(summary.includes('Art. 994 fr. V'));
  assert.ok(summary.includes('Art. 992'));
  assert.ok(summary.includes('117.31'));
  assert.ok(summary.includes('UMA 2026'));
});
