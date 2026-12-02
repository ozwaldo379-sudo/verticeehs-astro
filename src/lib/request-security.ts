const HOSTS_OFICIALES = new Set(['verticeehs.com', 'www.verticeehs.com']);

export function solicitudDesdeVertice(request: Request): boolean {
  const origin = request.headers.get('origin');
  const forwardedHost = request.headers.get('x-forwarded-host');
  const host = (forwardedHost ?? request.headers.get('host') ?? '').split(',')[0].trim().split(':')[0].toLowerCase();

  if (!HOSTS_OFICIALES.has(host)) return false;

  if (origin) {
    try {
      return HOSTS_OFICIALES.has(new URL(origin).hostname.toLowerCase());
    } catch {
      return false;
    }
  }

  const referer = request.headers.get('referer');
  if (!referer) return false;
  try {
    return HOSTS_OFICIALES.has(new URL(referer).hostname.toLowerCase());
  } catch {
    return false;
  }
}
