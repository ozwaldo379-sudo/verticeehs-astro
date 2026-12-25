export type CatalogCategoryId = 'todos' | 'noms' | 'higiene' | 'brigadas' | 'estudios' | 'ambiental';
export type CatalogItemType = 'curso' | 'estudio' | 'ambiental';

export const WHATSAPP_NUMBER = '5212215260489';
export const WHATSAPP_BUSINESS_URL = 'https://wa.me/5212215260489';

export interface CatalogCategory {
  id: CatalogCategoryId;
  name: string;
}

export interface CatalogItem {
  id: string;
  title: string;
  duration: string;
  desc: string;
  type: CatalogItemType;
  category: Exclude<CatalogCategoryId, 'todos'>[];
}

export const CATALOG_CATEGORIES: CatalogCategory[] = [
  { id: 'todos', name: 'Todos' },
  { id: 'noms', name: 'Seguridad Industrial · NOMs' },
  { id: 'higiene', name: 'Higiene y Seguridad' },
  { id: 'brigadas', name: 'Brigadas y Protección Civil' },
  { id: 'estudios', name: 'Estudios y Mediciones' },
  { id: 'ambiental', name: 'Medio Ambiente' },
];

export const CATALOG_ITEMS: CatalogItem[] = [
  // Higiene y Seguridad / Seguridad Industrial · NOMs (14)
  {
    id: 'NOM-009',
    title: 'NOM-009-STPS · Trabajos en Alturas',
    duration: '8 HRS',
    desc: 'Sistemas anticaídas y rescate. Para personal con actividades a más de 1.80 m.',
    type: 'curso',
    category: ['higiene', 'noms'],
  },
  {
    id: 'NOM-033',
    title: 'NOM-033-STPS · Espacios Confinados',
    duration: '8 HRS',
    desc: 'Atmósferas peligrosas, permisos de trabajo y rescate básico.',
    type: 'curso',
    category: ['higiene', 'noms'],
  },
  {
    id: 'NOM-029',
    title: 'NOM-029-STPS · Instalaciones Eléctricas',
    duration: '8 HRS',
    desc: 'Seguridad en mantenimiento eléctrico y operación de equipos.',
    type: 'curso',
    category: ['higiene', 'noms'],
  },
  {
    id: 'Sustancias',
    title: 'Manejo de Sustancias Químicas Peligrosas',
    duration: '8 HRS',
    desc: 'Identificación, almacenamiento y manejo seguro alineado a NOM-005-STPS y SEMARNAT.',
    type: 'curso',
    category: ['higiene', 'noms'],
  },
  {
    id: 'Montacargas',
    title: 'Medidas de Seguridad para Montacargas',
    duration: '8 HRS',
    desc: 'Operación segura, revisión diaria y manejo de cargas conforme a NOM-006-STPS.',
    type: 'curso',
    category: ['higiene'],
  },
  {
    id: 'NOM-002',
    title: 'NOM-002-STPS-2010 · Prevención contra Incendios',
    duration: '8 HRS',
    desc: 'Teórico-práctico. Uso de extintores, clasificación de fuegos y evacuación.',
    type: 'curso',
    category: ['higiene', 'noms', 'brigadas'],
  },
  {
    id: 'NOM-026',
    title: 'NOM-026-STPS · Colores y Señales de Seguridad',
    duration: '8 HRS',
    desc: 'Interpretación y aplicación de señalética e identificación de fluidos.',
    type: 'curso',
    category: ['higiene', 'noms'],
  },
  {
    id: 'NOM-027',
    title: 'NOM-027-STPS · Soldadura y Corte',
    duration: '8 HRS',
    desc: 'Control de riesgos: radiación, humos metálicos, EPP requerido y autorizaciones.',
    type: 'curso',
    category: ['higiene', 'noms'],
  },
  {
    id: 'NOM-035',
    title: 'NOM-035-STPS-2018 · Factores Psicosociales',
    duration: '8 HRS',
    desc: 'Identificación, análisis y prevención. Incluye guías de referencia y evaluación.',
    type: 'curso',
    category: ['higiene', 'noms'],
  },
  {
    id: 'NOM-001',
    title: 'NOM-001-STPS · Condiciones en Edificios',
    duration: '12 HRS',
    desc: 'Verificación de condiciones físicas, pasillos, techos y salidas de emergencia.',
    type: 'curso',
    category: ['higiene', 'noms'],
  },
  {
    id: 'NOM-017',
    title: 'NOM-017-STPS · Equipo de Protección Personal',
    duration: '8 HRS',
    desc: 'Selección, uso correcto, almacenamiento y vida útil según análisis de riesgo.',
    type: 'curso',
    category: ['higiene', 'noms'],
  },
  {
    id: 'NOM-019',
    title: 'NOM-019-STPS-2011 · Comisiones de Seguridad e Higiene',
    duration: '12 HRS',
    desc: 'Integración, funciones, calendario de recorridos trimestrales y actas normativas.',
    type: 'curso',
    category: ['higiene', 'noms'],
  },
  {
    id: 'NOM-030',
    title: 'NOM-030-STPS-2009 · Programa Preventivo de SST',
    duration: '24 HRS',
    desc: 'Diseño e implementación del Diagnóstico y Programa de Seguridad y Salud en el Trabajo.',
    type: 'curso',
    category: ['higiene', 'noms'],
  },
  {
    id: 'NOM-031',
    title: 'NOM-031-STPS · Seguridad en Construcciones',
    duration: '24 HRS',
    desc: 'Obras de remodelación, mantenimiento mayor y construcción en centro de trabajo.',
    type: 'curso',
    category: ['higiene', 'noms'],
  },

  // Brigadas y Protección Civil (5)
  {
    id: 'Busqueda',
    title: 'Búsqueda y Rescate',
    duration: '16 HRS',
    desc: 'Técnicas de localización y extracción segura de víctimas en interior de edificios.',
    type: 'curso',
    category: ['brigadas'],
  },
  {
    id: 'Simulacros',
    title: 'Elaboración de Simulacros',
    duration: '16 HRS',
    desc: 'Diseño, coordinación y evaluación de simulacros para integración del PIPC.',
    type: 'curso',
    category: ['brigadas'],
  },
  {
    id: 'Evacuacion',
    title: 'Evacuación y Repliegue',
    duration: '16 HRS',
    desc: 'Rutas de evacuación, puntos de reunión, conteo de personal y roles de brigada.',
    type: 'curso',
    category: ['brigadas'],
  },
  {
    id: 'Comunicacion',
    title: 'La Comunicación en una Emergencia',
    duration: '8 HRS',
    desc: 'Protocolos internos, enlace con autoridades, uso de radios y código de señales.',
    type: 'curso',
    category: ['brigadas'],
  },
  {
    id: 'Fuego',
    title: 'Química del Fuego',
    duration: '18 HRS',
    desc: 'Triángulo y tetraedro del fuego, clases de incendio, agentes extinguidores y BLEVE.',
    type: 'curso',
    category: ['brigadas'],
  },

  // Estudios y Mediciones (5)
  {
    id: 'Iluminacion',
    title: 'Iluminación en el Centro de Trabajo',
    duration: 'POR ÁREA',
    desc: 'Reconocimiento cualitativo y coordinación de medición luxométrica ante laboratorio acreditado EMA conforme a NOM-025-STPS-2008.',
    type: 'estudio',
    category: ['estudios'],
  },
  {
    id: 'Ruido',
    title: 'Ruido Laboral',
    duration: 'POR ÁREA',
    desc: 'Reconocimiento de fuentes sonoras y coordinación de evaluación NER/NSCE ante laboratorio acreditado EMA conforme a NOM-011-STPS-2001.',
    type: 'estudio',
    category: ['estudios'],
  },
  {
    id: 'Termicas',
    title: 'Condiciones Térmicas Elevadas / Abatidas',
    duration: 'POR ÁREA',
    desc: 'Reconocimiento en planta y coordinación de evaluación de estrés térmico e índice WBGT ante laboratorio EMA conforme a NOM-015-STPS.',
    type: 'estudio',
    category: ['estudios'],
  },
  {
    id: 'Vibraciones',
    title: 'Vibraciones',
    duration: 'POR ÁREA',
    desc: 'Reconocimiento cualitativo y coordinación de medición cuerpo entero y mano-brazo ante laboratorio EMA conforme a NOM-024-STPS.',
    type: 'estudio',
    category: ['estudios'],
  },
  {
    id: 'Tierras',
    title: 'Puesta a Tierra / Tierras Físicas',
    duration: 'POR PUNTO',
    desc: 'Reconocimiento y coordinación de verificación de continuidad y resistencia ante laboratorio acreditado EMA conforme a NOM-022-STPS.',
    type: 'estudio',
    category: ['estudios'],
  },

  // Medio ambiente (5)
  {
    id: 'Refrendo',
    title: 'Licencia estatal de emisiones y refrendo · Puebla',
    duration: 'ENE Y FEB',
    desc: 'Integración del expediente para fuentes fijas de jurisdicción estatal. El análisis de emisiones lo realiza un laboratorio acreditado que coordinamos.',
    type: 'ambiental',
    category: ['ambiental'],
  },
  {
    id: 'COA',
    title: 'Cédula de Operación Anual (COA) federal',
    duration: 'MAR A JUN',
    desc: 'Revisión de si le aplica, integración de la información y presentación ante SEMARNAT del 1 de marzo al 30 de junio.',
    type: 'ambiental',
    category: ['ambiental'],
  },
  {
    id: 'LAU',
    title: 'Licencia Ambiental Única (LAU)',
    duration: 'POR PLANTA',
    desc: 'Integración del expediente para fuentes fijas de jurisdicción federal.',
    type: 'ambiental',
    category: ['ambiental'],
  },
  {
    id: 'Residuos-Peligrosos',
    title: 'Residuos peligrosos',
    duration: 'POR PLANTA',
    desc: 'Registro como generador, almacén temporal, bitácoras y manifiestos conforme a la LGPGIR.',
    type: 'ambiental',
    category: ['ambiental'],
  },
  {
    id: 'RME',
    title: 'Residuos de manejo especial (RME)',
    duration: 'POR PLANTA',
    desc: 'Registro, plan de manejo y evidencia de disposición ante la autoridad estatal.',
    type: 'ambiental',
    category: ['ambiental'],
  },
];

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function filterCatalogItems(category: CatalogCategoryId, query: string): CatalogItem[] {
  const normalizedQuery = normalizeText(query);

  return CATALOG_ITEMS.filter((item) => {
    const matchesCategory = category === 'todos' || item.category.includes(category);
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    const haystack = normalizeText(`${item.id} ${item.title} ${item.desc} ${item.duration}`);
    return haystack.includes(normalizedQuery);
  });
}

export function buildCatalogItemWhatsAppUrl(item: CatalogItem): string {
  if (item.type === 'ambiental') {
    const ambiental = `Hola Vértice EHS, quiero solicitar un diagnóstico sobre: ${item.title}.`;
    return `${WHATSAPP_BUSINESS_URL}?text=${encodeURIComponent(ambiental)}`;
  }
  const prefix =
    item.type === 'estudio'
      ? 'Hola Vértice EHS, me interesa agendar un reconocimiento previo y conocer el alcance del estudio:'
      : 'Hola Vértice EHS, me interesa información sobre la capacitación con constancia DC-3:';
  const text = `${prefix} ${item.title} (${item.duration}).`;
  return `${WHATSAPP_BUSINESS_URL}?text=${encodeURIComponent(text)}`;
}
