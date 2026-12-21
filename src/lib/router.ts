import { useEffect, useState } from 'react';

export type Route =
  | { name: 'home' }
  | { name: 'list'; city?: string }
  | { name: 'detail'; slug: string }
  | { name: 'booking'; slug: string }
  | { name: 'confirmation'; id: string }
  | { name: 'notfound' };

export function parseHash(hash: string): Route {
  const path = hash.replace(/^#/, '') || '/';
  const parts = path.split('/').filter(Boolean);

  if (parts.length === 0) return { name: 'home' };
  if (parts[0] === 'riads' && parts.length === 1) return { name: 'list' };
  if (parts[0] === 'riads' && parts.length === 2) return { name: 'detail', slug: parts[1] };
  if (parts[0] === 'reserver' && parts.length === 2) return { name: 'booking', slug: parts[1] };
  if (parts[0] === 'confirmation' && parts.length === 2)
    return { name: 'confirmation', id: parts[1] };
  return { name: 'notfound' };
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash));

  useEffect(() => {
    const onChange = () => {
      setRoute(parseHash(window.location.hash));
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return route;
}

export function navigate(to: string) {
  window.location.hash = to;
}
