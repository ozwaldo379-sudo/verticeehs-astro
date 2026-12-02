import type { APIRoute } from 'astro';
import { cerrarSesionEmpresa, cerrarSesionAdmin } from '../../lib/session';
import { solicitudDesdeVertice } from '../../lib/request-security';

export const prerender = false;

export const POST: APIRoute = async ({ request, cookies, redirect }) => {
  if (!solicitudDesdeVertice(request)) return new Response('Solicitud no autorizada', { status: 403 });

  cerrarSesionEmpresa(cookies);
  cerrarSesionAdmin(cookies);
  return redirect('/clientes', 303);
};
