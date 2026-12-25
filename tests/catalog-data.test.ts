import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CATALOG_CATEGORIES,
  CATALOG_ITEMS,
  filterCatalogItems,
  buildCatalogItemWhatsAppUrl,
} from '../src/lib/catalog-data.ts';

test('CATALOG_CATEGORIES tiene 6 filtros, los 24 servicios originales y 5 ambientales', () => {
  assert.equal(CATALOG_CATEGORIES.length, 6);
  assert.deepEqual(
    CATALOG_CATEGORIES.map((c) => c.id),
    ['todos', 'noms', 'higiene', 'brigadas', 'estudios', 'ambiental']
  );

  assert.equal(CATALOG_ITEMS.length, 29);
  assert.equal(CATALOG_ITEMS.filter((i) => i.type === 'ambiental').length, 5);
  const cursos = CATALOG_ITEMS.filter((i) => i.type === 'curso');
  const estudios = CATALOG_ITEMS.filter((i) => i.type === 'estudio');
  assert.equal(cursos.length, 19);
  assert.equal(estudios.length, 5);
});

test('filterCatalogItems filtra correctamente por categoría y búsqueda sin distinguir mayúsculas ni acentos', () => {
  assert.equal(filterCatalogItems('todos', '').length, 29);
  assert.equal(filterCatalogItems('estudios', '').length, 5);
  assert.equal(filterCatalogItems('ambiental', '').length, 5);
  assert.equal(filterCatalogItems('todos', 'refrendo')[0].id, 'Refrendo');
  assert.equal(filterCatalogItems('brigadas', '').length, 6);

  const montacargas = filterCatalogItems('todos', 'montacargas');
  assert.equal(montacargas.length, 1);
  assert.equal(montacargas[0].id, 'Montacargas');

  const ruido = filterCatalogItems('estudios', 'Ruido');
  assert.equal(ruido.length, 1);
  assert.equal(ruido[0].id, 'Ruido');

  const nom19 = filterCatalogItems('noms', 'nom-019');
  assert.equal(nom19.length, 1);
  assert.equal(nom19[0].id, 'NOM-019');

  const fuego = filterCatalogItems('brigadas', 'fuego');
  assert.equal(fuego.length, 2);
  assert.ok(fuego.some((i) => i.id === 'Fuego'));

  // Búsqueda con acentos normalizados
  const termicas = filterCatalogItems('todos', 'termicas');
  assert.equal(termicas.length, 1);
  assert.equal(termicas[0].id, 'Termicas');
});

test('normas con años exactos, límites de servicio y cero marcas/correos prohibidos', () => {
  const joined = CATALOG_ITEMS.map((i) => `${i.title} ${i.desc}`).join(' ');

  for (const norm of [
    'NOM-002-STPS-2010',
    'NOM-019-STPS-2011',
    'NOM-030-STPS-2009',
    'NOM-035-STPS-2018',
    'NOM-025-STPS-2008',
    'NOM-011-STPS-2001',
  ]) {
    assert.ok(joined.includes(norm), `Falta norma exacta: ${norm}`);
  }

  assert.ok(!joined.includes('NOM-019-STPS-2015'));
  assert.ok(!joined.toLowerCase().includes('gmail'));
});

test('buildCatalogItemWhatsAppUrl genera enlace al +52 221 526 0489 con título del servicio', () => {
  const item = CATALOG_ITEMS[0];
  const url = buildCatalogItemWhatsAppUrl(item);
  assert.ok(url.startsWith('https://wa.me/5212215260489?text='));
  const decoded = decodeURIComponent(url.replace('https://wa.me/5212215260489?text=', ''));
  assert.ok(decoded.includes(item.title));
});
