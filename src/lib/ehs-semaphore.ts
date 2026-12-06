export type SemaphoreAnswer = 'si' | 'no' | 'no_se';
export type QuestionId = 'nom030' | 'nom019' | 'pipc' | 'dc3' | 'salud' | 'residuos' | 'coa';
export type SemaphoreLevel = 'verde' | 'ambar' | 'rojo';
export type SemaphoreAnswers = Record<QuestionId, SemaphoreAnswer>;

export const WHATSAPP_NUMBER = '5212213050039';
export const WHATSAPP_BUSINESS_URL = 'https://wa.me/5212213050039';

export interface SemaphoreQuestion {
  id: QuestionId;
  category: string;
  question: string;
  norm: string;
  serviceLimitNote?: string;
  closureRisk?: boolean;
}

export const EHS_QUESTIONS: SemaphoreQuestion[] = [
  {
    id: 'nom030',
    category: 'Servicios Preventivos (Seguridad)',
    question: '¿Cuentas con Diagnóstico y Programa de Seguridad y Salud en el Trabajo vigente?',
    norm: 'NOM-030-STPS-2009',
  },
  {
    id: 'nom019',
    category: 'Comisión de Seguridad e Higiene',
    question: '¿Está constituida tu CSH con actas de recorridos trimestrales al día?',
    norm: 'NOM-019-STPS-2011',
  },
  {
    id: 'pipc',
    category: 'Protección Civil e Incendios',
    question: '¿Tienes Programa Interno de Protección Civil (PIPC) vigente, visto bueno y cumplimiento contra incendios?',
    norm: 'PIPC Municipal/Estatal · NOM-002-STPS-2010',
    serviceLimitNote: 'Vértice EHS elabora, integra y coordina el PIPC; las validaciones o firmas de Tercero Acreditado se gestionan por separado según jurisdicción.',
    closureRisk: true,
  },
  {
    id: 'dc3',
    category: 'Capacitación Formal',
    question: '¿Tu personal cuenta con constancias DC-3 vigentes según los riesgos de su puesto?',
    norm: 'Art. 153-A y 153-T LFT',
  },
  {
    id: 'salud',
    category: 'Salud Ocupacional y Ergonomía/Psicosocial',
    question: '¿Tienes vigentes evaluaciones o reconocimientos de agentes físicos/químicos y riesgo psicosocial?',
    norm: 'NOM-010-STPS-2014 · NOM-011-STPS-2001 · NOM-025-STPS-2008 · NOM-035-STPS-2018',
    serviceLimitNote: 'Vértice EHS realiza el reconocimiento cualitativo y coordina las evaluaciones instrumentales con laboratorios acreditados ante EMA cuando se requieren.',
  },
  {
    id: 'residuos',
    category: 'Medio Ambiente · Residuos',
    question: '¿Cuentas con registro de generador, bitácoras, almacén temporal y manifiestos de Residuos Peligrosos o RME?',
    norm: 'LGPGIR · Normativa Estatal',
  },
  {
    id: 'coa',
    category: 'Reportes Ambientales',
    question: '¿Presentas en tiempo tu Cédula de Operación Anual (COA) o licencias ambientales aplicables a tu operación?',
    norm: 'COA · SEMARNAT / Autoridad Estatal',
  },
];

export interface SemaphoreGap {
  id: QuestionId;
  category: string;
  norm: string;
  answer: 'no' | 'no_se';
  serviceLimitNote?: string;
}

export interface SemaphoreResult {
  level: SemaphoreLevel;
  title: string;
  summary: string;
  answeredCount: number;
  compliantCount: number;
  gaps: SemaphoreGap[];
  hasClosureRisk: boolean;
}

export function evaluateEhsSemaphore(answers: Partial<SemaphoreAnswers>): SemaphoreResult {
  let answeredCount = 0;
  let compliantCount = 0;
  const gaps: SemaphoreGap[] = [];

  for (const q of EHS_QUESTIONS) {
    const ans = answers[q.id];
    if (!ans) continue;
    answeredCount += 1;
    if (ans === 'si') {
      compliantCount += 1;
    } else {
      gaps.push({
        id: q.id,
        category: q.category,
        norm: q.norm,
        answer: ans,
        serviceLimitNote: q.serviceLimitNote,
      });
    }
  }

  const hasClosureRisk = answers.pipc === 'no' || answers.pipc === 'no_se';

  let level: SemaphoreLevel = 'verde';
  let title = 'Riesgo Controlado';
  let summary = 'Tu centro de trabajo reporta base documental vigente en los puntos evaluados. Conviene auditar vigencias periódicas y evidencia por puesto.';

  if (hasClosureRisk || gaps.length >= 3) {
    level = 'rojo';
    title = 'Riesgo Crítico de Multa o Clausura';
    summary = hasClosureRisk
      ? 'La ausencia o incertidumbre en tu PIPC y controles contra incendios ante Protección Civil puede derivar en clausura temporal o suspensión de actividades, además de sanciones económicas.'
      : `Se detectaron ${gaps.length} brechas normativas que exponen la operación a multas acumulables ante inspección STPS o autoridad ambiental.`;
  } else if (gaps.length >= 1) {
    level = 'ambar';
    title = 'Exposición a Multas';
    summary = `Se detectaron ${gaps.length} ${gaps.length === 1 ? 'brecha normativa' : 'brechas normativas'} que conviene regularizar mediante levantamiento técnico antes de una visita de inspección.`;
  }

  return {
    level,
    title,
    summary,
    answeredCount,
    compliantCount,
    gaps,
    hasClosureRisk,
  };
}

const LEVEL_LABELS: Record<SemaphoreLevel, string> = {
  verde: 'Verde (Riesgo Controlado)',
  ambar: 'Ámbar (Exposición a Multas)',
  rojo: 'Rojo (Riesgo Crítico de Multa o Clausura)',
};

export function buildSemaphoreSummaryText(result: SemaphoreResult): string {
  const lines = [
    `Diagnóstico Semáforo EHS (7 puntos) — Vértice EHS`,
    `• Resultado: ${LEVEL_LABELS[result.level]}`,
    `• Brechas detectadas (${result.gaps.length}):`,
  ];

  if (result.gaps.length === 0) {
    lines.push('  - Ninguna brecha reportada; revisión preventiva de vigencias recomendada.');
  } else {
    for (const gap of result.gaps) {
      const stateText = gap.answer === 'no' ? 'No cumple' : 'Por verificar';
      lines.push(`  - [${stateText}] ${gap.category} (${gap.norm})`);
    }
  }

  if (result.hasClosureRisk) {
    lines.push('• Alerta crítica: La falta de PIPC o condiciones inseguras graves ante Protección Civil pueden derivar en clausura.');
  }

  lines.push('• Nota: Cada razón social requiere su propio expediente, CSH y PIPC. Requiere levantamiento técnico previo antes de cotizar.');
  return lines.join('\n');
}

export function buildSemaphoreWhatsAppUrl(result: SemaphoreResult): string {
  const normsList = result.gaps.map((g) => g.norm).join(', ');
  const text =
    result.gaps.length > 0
      ? `Hola Vértice EHS, completé el Semáforo de Inspección EHS:\n• Nivel: ${LEVEL_LABELS[result.level]}\n• Brechas detectadas (${result.gaps.length}): ${normsList}\nQuiero agendar un levantamiento técnico para cerrar estas brechas.`
      : `Hola Vértice EHS, completé el Semáforo de Inspección EHS (Resultado: ${LEVEL_LABELS[result.level]}). Quiero agendar una revisión preventiva de vigencias.`;

  return `${WHATSAPP_BUSINESS_URL}?text=${encodeURIComponent(text)}`;
}
