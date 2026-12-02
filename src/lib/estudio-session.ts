import crypto from 'node:crypto';
import type { AstroCookies } from 'astro';

const COOKIE = 'vehs_estudio_global_denim';
const DURACION_SEG = 60 * 60 * 8;

function secret(): string {
  const value = import.meta.env.ESTUDIO_SESSION_SECRET ?? process.env.ESTUDIO_SESSION_SECRET;
  if (!value) throw new Error('ESTUDIO_SESSION_SECRET no está configurada');
  return value;
}

function firmar(payload: string): string {
  return crypto.createHmac('sha256', secret()).update(payload).digest('base64url');
}

function token(): string {
  const payload = Buffer.from(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + DURACION_SEG })).toString('base64url');
  return `${payload}.${firmar(payload)}`;
}

function valido(value: string | undefined): boolean {
  if (!value) return false;
  const [payload, firma] = value.split('.');
  if (!payload || !firma) return false;
  const esperada = firmar(payload);
  if (firma.length !== esperada.length || !crypto.timingSafeEqual(Buffer.from(firma), Buffer.from(esperada))) return false;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as { exp?: number };
    return typeof data.exp === 'number' && data.exp > Date.now() / 1000;
  } catch {
    return false;
  }
}

export function validarCodigoEstudio(codigo: string): boolean {
  const esperado = import.meta.env.ESTUDIO_ACCESS_CODE ?? process.env.ESTUDIO_ACCESS_CODE;
  if (!esperado) return false;
  const a = crypto.createHash('sha256').update(codigo.trim().toUpperCase()).digest();
  const b = crypto.createHash('sha256').update(esperado.trim().toUpperCase()).digest();
  return crypto.timingSafeEqual(a, b);
}

export function iniciarSesionEstudio(cookies: AstroCookies): void {
  cookies.set(COOKIE, token(), { path: '/', httpOnly: true, secure: true, sameSite: 'lax', maxAge: DURACION_SEG });
}

export function estudioEnSesion(cookies: AstroCookies): boolean {
  return valido(cookies.get(COOKIE)?.value);
}

export function cerrarSesionEstudio(cookies: AstroCookies): void {
  cookies.delete(COOKIE, { path: '/' });
}
