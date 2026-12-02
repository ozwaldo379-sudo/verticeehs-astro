import type { APIRoute } from 'astro';
import { iniciarSesionEstudio, validarCodigoEstudio } from '../../lib/estudio-session';
import { solicitudDesdeVertice } from '../../lib/request-security';

export const prerender = false;

export const GET: APIRoute = ({ redirect }) => redirect('/clientes/estudios/acceso', 303);

export const POST: APIRoute = async ({ request, cookies, redirect }) => {
  if (!solicitudDesdeVertice(request)) return new Response('Solicitud no autorizada', { status: 403 });

  let codigo = '';
  if (request.headers.get('content-type')?.includes('application/json')) {
    const body = await request.json() as { codigo?: unknown };
    codigo = String(body.codigo ?? '').trim().toUpperCase();
  } else {
    const form = await request.formData();
    codigo = String(form.get('codigo') ?? '').trim().toUpperCase();
  }

  if (!/^[A-Z0-9]{6}$/.test(codigo) || !validarCodigoEstudio(codigo)) {
    await new Promise(resolve => setTimeout(resolve, 350));
    if (request.headers.get('content-type')?.includes('application/json')) {
      return new Response(JSON.stringify({ ok: false, error: 'codigo' }), { status: 401, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
    }
    return redirect('/clientes/estudios/acceso?error=codigo', 303);
  }

  iniciarSesionEstudio(cookies);
  if (request.headers.get('content-type')?.includes('application/json')) {
    return new Response(JSON.stringify({ ok: true, redirect: '/clientes/estudios' }), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
  }
  return redirect('/clientes/estudios', 303);
};
