export const PUBLIC_ORIGIN = 'https://timanovsergey9-crypto.github.io';

function basePrefix(): string {
  const base = import.meta.env.BASE_URL || '/';
  if (base === '/') return '';
  return base.endsWith('/') ? base.slice(0, -1) : base;
}

export function stripBase(pathname: string): string {
  const base = basePrefix();
  let path = pathname || '/';
  if (base && (path === base || path.startsWith(`${base}/`))) {
    path = path.slice(base.length) || '/';
  }
  return path;
}

export function withBase(path: string): string {
  if (
    !path ||
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('//') ||
    path.startsWith('#') ||
    path.startsWith('mailto:')
  ) {
    return path;
  }

  const base = basePrefix();
  const raw = path.startsWith('/') ? path : `/${path}`;
  const isFile = /\.[a-zA-Z0-9]+$/.test(raw);

  if (raw === '/') {
    return base ? `${base}/` : '/';
  }

  if (isFile) {
    return `${base}${raw}`;
  }

  const trimmed = raw.replace(/\/$/, '');
  return `${base}${trimmed}/`;
}

export function absoluteUrl(path: string): string {
  return `${PUBLIC_ORIGIN}${withBase(stripBase(path))}`;
}
