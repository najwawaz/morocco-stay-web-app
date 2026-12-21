import { useEffect, useMemo, useState } from 'react';
import { SlidersHorizontal, SearchX } from 'lucide-react';
import { CITIES } from '../lib/types';
import { useRiads } from '../lib/useRiads';
import RiadCard from '../components/RiadCard';
import Spinner from '../components/Spinner';

interface Props {
  city?: string;
}

export default function ListPage({ city: initialCity }: Props) {
  const { riads, loading, error } = useRiads();
  const [city, setCity] = useState<string>(initialCity ?? 'Toutes');
  const [maxPrice, setMaxPrice] = useState<number>(0);
  const [sortBy, setSortBy] = useState<'recommended' | 'price-asc' | 'price-desc' | 'rating'>(
    'recommended'
  );

  useEffect(() => {
    setCity(initialCity ?? 'Toutes');
  }, [initialCity]);

  const priceCeiling = useMemo(
    () => Math.max(...riads.map((r) => r.price_per_night), 1000),
    [riads]
  );

  useEffect(() => {
    setMaxPrice(priceCeiling);
  }, [priceCeiling]);

  const filtered = useMemo(() => {
    let list = riads.filter(
      (r) => (city === 'Toutes' || r.city === city) && r.price_per_night <= maxPrice
    );
    switch (sortBy) {
      case 'price-asc':
        list = list.slice().sort((a, b) => a.price_per_night - b.price_per_night);
        break;
      case 'price-desc':
        list = list.slice().sort((a, b) => b.price_per_night - a.price_per_night);
        break;
      case 'rating':
        list = list.slice().sort((a, b) => b.rating - a.rating);
        break;
      default:
        list = list.slice().sort((a, b) => b.reviews_count - a.reviews_count);
    }
    return list;
  }, [riads, city, maxPrice, sortBy]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="font-serif text-4xl font-semibold text-ink-900">
          {city === 'Toutes' ? 'Tous nos riads' : `Riads à ${city}`}
        </h1>
        <p className="mt-2 text-ink-500">
          {loading
            ? 'Chargement de nos maisons d\'hôtes…'
            : `${filtered.length} riad${filtered.length > 1 ? 's' : ''} disponible${filtered.length > 1 ? 's' : ''} — prix en MAD.`}
        </p>
      </div>

      {/* Filtres */}
      <div className="bg-white rounded-2xl border border-beige-200 shadow-sm p-5 mb-8">
        <div className="flex items-center gap-2 text-sm font-medium text-ink-700 mb-4">
          <SlidersHorizontal size={16} className="text-terracotta-600" />
          Affiner votre recherche
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          <div>
            <label className="block text-xs font-medium uppercase tracking-wide text-ink-500 mb-2">
              Ville
            </label>
            <div className="flex flex-wrap gap-1.5">
              {['Toutes', ...CITIES].map((c) => (
                <button
                  key={c}
                  onClick={() => setCity(c)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    city === c
                      ? 'bg-terracotta-500 text-beige-50'
                      : 'bg-beige-100 text-ink-700 hover:bg-terracotta-50'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium uppercase tracking-wide text-ink-500 mb-2">
              Prix maximum : <span className="text-terracotta-600">{maxPrice} MAD / nuit</span>
            </label>
            <input
              type="range"
              min={300}
              max={priceCeiling}
              step={50}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-terracotta-500"
            />
            <div className="flex justify-between text-xs text-ink-500 mt-1">
              <span>300 MAD</span>
              <span>{priceCeiling} MAD</span>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium uppercase tracking-wide text-ink-500 mb-2">
              Trier par
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="w-full rounded-xl border border-beige-300 bg-beige-50 px-3 py-2.5 text-sm text-ink-900 focus:outline-none focus:ring-2 focus:ring-terracotta-500"
            >
              <option value="recommended">Les plus populaires</option>
              <option value="price-asc">Prix croissant</option>
              <option value="price-desc">Prix décroissant</option>
              <option value="rating">Meilleures notes</option>
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <Spinner />
      ) : error ? (
        <p className="text-center text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl py-4 px-4">
          {error}
        </p>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20">
          <SearchX size={40} className="mx-auto text-terracotta-400" />
          <h2 className="mt-4 font-serif text-2xl font-semibold text-ink-900">
            Aucun riad ne correspond à ces critères
          </h2>
          <p className="mt-2 text-sm text-ink-500">
            Essayez d'augmenter le prix maximum ou de choisir une autre ville.
          </p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((riad) => (
            <RiadCard key={riad.id} riad={riad} />
          ))}
        </div>
      )}
    </div>
  );
}
