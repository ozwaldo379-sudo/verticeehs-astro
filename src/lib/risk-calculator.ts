// Las sanciones se expresan solo en UMA (ficha de marca) y sin factores propios:
// el rango sale directo del Art. 994 fr. V de la LFT, multiplicado por los puntos que marque la persona.
export const MIN_UMAS = 250;
export const MAX_UMAS = 5000;
export const MIN_POINTS = 1;
export const MAX_POINTS = 10;
export const WHATSAPP_NUMBER = '5212213050039';
export const WHATSAPP_BUSINESS_URL = 'https://wa.me/5212213050039';

export type SectorKey = 'manufactura' | 'construccion' | 'logistica' | 'corporativo';

export interface SectorConfig {
  key: SectorKey;
  label: string;
}

export const SECTORS: Record<SectorKey, SectorConfig> = {
  manufactura: { key: 'manufactura', label: 'Manufactura' },
  construccion: { key: 'construccion', label: 'Construcción' },
  logistica: { key: 'logistica', label: 'Logística' },
  corporativo: { key: 'corporativo', label: 'Corporativo' },
};

export interface RangeResult {
  sectorKey: SectorKey;
  sectorLabel: string;
  points: number;
  lowUmas: number;
  highUmas: number;
}

export function clampPoints(points: number): number {
  if (!Number.isFinite(points)) return MIN_POINTS;
  return Math.max(MIN_POINTS, Math.min(MAX_POINTS, Math.round(points)));
}

export function calculateStpsRange(sectorKey: SectorKey, points: number): RangeResult {
  const sector = SECTORS[sectorKey] ?? SECTORS.manufactura;
  const clamped = clampPoints(points);
  return {
    sectorKey: sector.key,
    sectorLabel: sector.label,
    points: clamped,
    lowUmas: MIN_UMAS * clamped,
    highUmas: MAX_UMAS * clamped,
  };
}

export function formatUma(amount: number): string {
  return `${Math.round(amount).toLocaleString('en-US')} UMA`;
}

export function pointsLabel(points: number): string {
  return `${points} ${points === 1 ? 'punto' : 'puntos'} sin evidencia`;
}

export function buildCalculatorSummaryText(result: RangeResult): string {
  return [
    `Consulta de rango legal STPS — Vértice EHS`,
    `• Sector: ${result.sectorLabel}`,
    `• ${pointsLabel(result.points)}`,
    `• Rango legal (Art. 994 fr. V y Art. 992 LFT): ${formatUma(result.lowUmas)} a ${formatUma(result.highUmas)}`,
    `• Nota: es el rango que prevé la ley, no un pronóstico. La autoridad determina cada caso.`,
  ].join('\n');
}

export function buildCalculatorWhatsAppUrl(result: RangeResult): string {
  const text = `Hola Vértice EHS, quiero solicitar un diagnóstico de cumplimiento.\n• Sector: ${result.sectorLabel}\n• Tengo ${pointsLabel(result.points)} que quiero revisar.`;
  return `${WHATSAPP_BUSINESS_URL}?text=${encodeURIComponent(text)}`;
}
