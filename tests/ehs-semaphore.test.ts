import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EHS_QUESTIONS,
  evaluateEhsSemaphore,
  buildSemaphoreWhatsAppUrl,
  buildSemaphoreSummaryText,
  type SemaphoreAnswers,
} from '../src/lib/ehs-semaphore.ts';

function allYes(): SemaphoreAnswers {
  return {
    nom030: 'si',
    nom019: 'si',
    pipc: 'si',
    dc3: 'si',
    salud: 'si',
    residuos: 'si',
    coa: 'si',
  };
}

test('EHS_QUESTIONS tiene exactamente 7 preguntas con normas y años exactos y límites de servicio', () => {
  assert.equal(EHS_QUESTIONS.length, 7);
  const joined = EHS_QUESTIONS.map((q) => `${q.norm} ${q.question} ${q.serviceLimitNote ?? ''}`).join(' ');

  for (const norm of [
    'NOM-030-STPS-2009',
    'NOM-019-STPS-2011',
    'NOM-002-STPS-2010',
    'Art. 153-A y 153-T LFT',
    'NOM-010-STPS-2014',
    'NOM-011-STPS-2001',
    'NOM-025-STPS-2008',
    'NOM-035-STPS-2018',
    'LGPGIR',
    'COA',
  ]) {
    assert.ok(joined.includes(norm), `Falta norma exacta: ${norm}`);
  }

  assert.ok(!joined.includes('NOM-019-STPS-2015'));

  const pipcQ = EHS_QUESTIONS.find((q) => q.id === 'pipc');
  assert.ok(pipcQ);
  const pipcText = `${pipcQ.question} ${pipcQ.serviceLimitNote ?? ''}`.toLowerCase();
  assert.ok(pipcText.includes('elabora'));
  assert.ok(pipcText.includes('integra'));
  assert.ok(pipcText.includes('coordina'));

  const saludQ = EHS_QUESTIONS.find((q) => q.id === 'salud');
  assert.ok(saludQ);
  const saludText = `${saludQ.question} ${saludQ.serviceLimitNote ?? ''}`;
  assert.ok(saludText.toLowerCase().includes('reconocimiento cualitativo'));
  assert.ok(saludText.includes('EMA'));
});

test('7 respuestas "si" producen nivel verde sin brechas ni riesgo de clausura', () => {
  const res = evaluateEhsSemaphore(allYes());
  assert.equal(res.level, 'verde');
  assert.equal(res.gaps.length, 0);
  assert.equal(res.hasClosureRisk, false);
});

test('2 brechas sin PIPC producen nivel ámbar', () => {
  const answers = { ...allYes(), nom030: 'no' as const, coa: 'no_se' as const };
  const res = evaluateEhsSemaphore(answers);
  assert.equal(res.level, 'ambar');
  assert.equal(res.gaps.length, 2);
  assert.equal(res.hasClosureRisk, false);
});

test('PIPC en "no" o "no_se" escala a rojo con riesgo explícito de clausura', () => {
  const resNo = evaluateEhsSemaphore({ ...allYes(), pipc: 'no' });
  assert.equal(resNo.level, 'rojo');
  assert.equal(resNo.hasClosureRisk, true);
  assert.ok(resNo.summary.toLowerCase().includes('clausura'));

  const resNoSe = evaluateEhsSemaphore({ ...allYes(), pipc: 'no_se' });
  assert.equal(resNoSe.level, 'rojo');
  assert.equal(resNoSe.hasClosureRisk, true);
});

test('4 brechas sin PIPC producen nivel rojo', () => {
  const res = evaluateEhsSemaphore({
    ...allYes(),
    nom030: 'no',
    nom019: 'no',
    dc3: 'no',
    salud: 'no',
  });
  assert.equal(res.level, 'rojo');
  assert.equal(res.gaps.length, 4);
  assert.equal(res.hasClosureRisk, false);
});

test('buildSemaphoreWhatsAppUrl y buildSemaphoreSummaryText incluyen nivel, brechas y normas', () => {
  const res = evaluateEhsSemaphore({
    ...allYes(),
    pipc: 'no',
    nom019: 'no_se',
  });
  const url = buildSemaphoreWhatsAppUrl(res);
  assert.ok(url.startsWith('https://wa.me/5212213050039?text='));

  const decoded = decodeURIComponent(url.replace('https://wa.me/5212213050039?text=', ''));
  assert.ok(decoded.toLowerCase().includes('rojo'));
  assert.ok(decoded.includes('2'));
  assert.ok(decoded.includes('NOM-019-STPS-2011'));
  assert.ok(decoded.includes('NOM-002-STPS-2010'));

  const summary = buildSemaphoreSummaryText(res);
  assert.ok(summary.includes('NOM-019-STPS-2011'));
  assert.ok(summary.includes('razón social'));
});
