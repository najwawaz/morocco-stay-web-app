import { MapPin, Phone, Mail } from 'lucide-react';
import { CITIES } from '../lib/types';
import { navigate } from '../lib/router';

interface Props {
  routeName: string;
}

export default function Layout({ routeName, children }: Props & { children: React.ReactNode }) {
  const navItems = [
    { label: 'Accueil', hash: '/', active: routeName === 'home' },
    { label: 'Nos riads', hash: '/riads', active: routeName === 'list' || routeName === 'detail' },
  ];

  return (
    <div className="min-h-screen bg-beige-50 flex flex-col">
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-beige-200 shadow-sm shadow-terracotta-900/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 focus:outline-none"
          >
            <span className="w-9 h-9 rounded-full bg-terracotta-500 text-beige-50 flex items-center justify-center font-serif font-bold text-lg">
              M
            </span>
            <span className="font-serif text-2xl font-semibold text-ink-900">
              Morocco <span className="text-terracotta-600">Stay</span>
            </span>
          </button>
          <nav className="flex items-center gap-1 sm:gap-2">
            {navItems.map((item) => (
              <button
                key={item.hash}
                onClick={() => navigate(item.hash)}
                className={`px-3 sm:px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  item.active
                    ? 'bg-terracotta-500 text-beige-50'
                    : 'text-ink-700 hover:bg-terracotta-50 hover:text-terracotta-700'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-white border-t border-beige-200 text-ink-700 mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-9 h-9 rounded-full bg-terracotta-500 text-beige-50 flex items-center justify-center font-serif font-bold text-lg">
                M
              </span>
              <span className="font-serif text-2xl font-semibold text-ink-900">
                Morocco <span className="text-terracotta-600">Stay</span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ink-500">
              Des riads authentiques sélectionnés avec soin dans les plus belles villes du Maroc.
              Réservation simple, prix en dirhams, accueil chaleureux garanti.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-ink-900">
              Nos destinations
            </h4>
            <ul className="mt-4 space-y-2">
              {CITIES.map((city) => (
                <li key={city}>
                  <button
                    onClick={() => navigate(`/riads?city=${encodeURIComponent(city)}`)}
                    className="text-sm text-ink-500 hover:text-terracotta-600 transition-colors flex items-center gap-1.5"
                  >
                    <MapPin size={13} className="text-terracotta-500" />
                    Riads à {city}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-ink-900">
              Contact
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-ink-500">
              <li className="flex items-center gap-2">
                <Phone size={13} className="text-terracotta-500" />
                +212 5 24 00 00 00
              </li>
              <li className="flex items-center gap-2">
                <Mail size={13} className="text-terracotta-500" />
                bonjour@moroccostay.ma
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={13} className="text-terracotta-500" />
                12, Derb Sidi Bouloukat, Marrakech
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-beige-200 py-5 text-center text-xs text-ink-500">
          © {new Date().getFullYear()} Morocco Stay — Tous les prix sont affichés en dirhams
          marocains (MAD).
        </div>
      </footer>
    </div>
  );
}
