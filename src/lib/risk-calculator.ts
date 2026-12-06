export const UMA_2026 = 117.31;
export const MIN_UMAS = 250;
export const MAX_UMAS = 5000;
export const MIN_FINE_PER_VIOLATION = Math.round(MIN_UMAS * UMA_2026);
export const MAX_FINE_PER_VIOLATION = Math.round(MAX_UMAS * UMA_2026);
export const WHATSAPP_NUMBER = '5212213050039';
export const WHATSAPP_BUSINESS_URL = 'https://wa.me/5212213050039';

export type SectorKey = 'manufactura' | 'construccion' | 'logistica' | 'corporativo';

export interface SectorConfig {
  key: SectorKey;
  label: string;
  factor: number;
}

export const SECTORS: Record<SectorKey, SectorConfig> = {
  manufactura: { key: 'manufactura', label: 'Manufactura', factor: 1.3 },
  construccion: { key: 'construccion', label: 'Construcción', factor: 1.5 },
  logistica: { key: 'logistica', label: 'Logística', factor: 1.15 },
  corporativo: { key: 'corporativo', label: 'Corporativo', factor: 1.0 },
};

export interface RiskCalculationResult {
  sectorKey: SectorKey;
  sectorLabel: string;
  employees: number;
  uma2026: number;
  minPerViolation: number;
  maxPerViolation: number;
  estimatedLow: number;
  estimatedHigh: number;
}

export function clampEmployees(employees: number): number {
  if (!Number.isFinite(employees)) return 10;
  return Math.max(10, Math.min(1000, Math.round(employees)));
}

/**
 * Calcula un rango referencial de exposición económica ante inspección STPS
 * anclado al Art. 994 fr. V LFT (250 a 5,000 UMAs) y Art. 992 LFT (acumulable).
 */
export function calculateStpsRisk(sectorKey: SectorKey, employees: number): RiskCalculationResult {
  const sector = SECTORS[sectorKey] ?? SECTORS.manufactura;
  const clamped = clampEmployees(employees);

  const lowMultiplier = sector.factor * (1 + (clamped - 10) / 220);
  const highMultiplier = sector.factor * (1 + (clamped - 10) / 140);

  const estimatedLow = Math.round(MIN_FINE_PER_VIOLATION * lowMultiplier);
  const estimatedHigh = Math.round(MAX_FINE_PER_VIOLATION * highMultiplier);

  return {
    sectorKey: sector.key,
    sectorLabel: sector.label,
    employees: clamped,
    uma2026: UMA_2026,
    minPerViolation: MIN_FINE_PER_VIOLATION,
    maxPerViolation: MAX_FINE_PER_VIOLATION,
    estimatedLow,
    estimatedHigh,
  };
}

export function formatMxn(amount: number): string {
  return `$${Math.round(amount).toLocaleString('en-US')} MXN`;
}

export function buildCalculatorSummaryText(result: RiskCalculationResult): string {
  return [
    `Estimación referencial de riesgo STPS — Vértice EHS`,
    `• Sector: ${result.sectorLabel}`,
    `• Plantilla evaluada: ${result.employees} empleados`,
    `• Marco legal (Art. 994 fr. V LFT · UMA 2026 $${result.uma2026}): ${formatMxn(result.minPerViolation)} a ${formatMxn(result.maxPerViolation)} por violación`,
    `• Exposición referencial acumulada (Art. 992 LFT): ${formatMxn(result.estimatedLow)} a ${formatMxn(result.estimatedHigh)}`,
    `• Nota: Estimado referencial basado en UMA 2026; no sustituye un levantamiento técnico en sitio. Cada razón social requiere su propio expediente, CSH y PIPC.`,
  ].join('\n');
}

export function buildCalculatorWhatsAppUrl(result: RiskCalculationResult): string {
  const text = `Hola Vértice EHS, calculé la exposición de mi centro de trabajo en el sitio:\n• Sector: ${result.sectorLabel}\n• Plantilla: ${result.employees} empleados\n• Exposición referencial (Art. 994 fr. V / Art. 992 LFT): ${formatMxn(result.estimatedLow)} a ${formatMxn(result.estimatedHigh)}\nMe interesa agendar un levantamiento técnico para recibir un plan de blindaje.`;
  return `${WHATSAPP_BUSINESS_URL}?text=${encodeURIComponent(text)}`;
}
