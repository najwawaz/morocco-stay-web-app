import { useState } from 'react';
import {
  ArrowLeft,
  Bath,
  BedDouble,
  CalendarCheck,
  MapPin,
  Share2,
  Star,
  Users,
} from 'lucide-react';
import type { Riad } from '../lib/types';
import { formatMad } from '../lib/supabase';
import { navigate } from '../lib/router';
import Spinner from '../components/Spinner';

interface Props {
  riad: Riad | undefined;
  loading: boolean;
  error: string | null;
}

export default function DetailPage({ riad, loading, error }: Props) {
  const [activeImage, setActiveImage] = useState(0);
  const [copied, setCopied] = useState(false);

  if (loading) return <Spinner label="Chargement du riad…" />;
  if (error)
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl py-4 px-4">
          {error}
        </p>
      </div>
    );
  if (!riad)
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-3xl font-semibold text-ink-900">Riad introuvable</h1>
        <p className="mt-3 text-ink-500">Ce riad n'existe pas ou n'est plus disponible.</p>
        <button
          onClick={() => navigate('/riads')}
          className="mt-6 inline-flex items-center gap-2 bg-terracotta-500 text-beige-50 px-6 py-3 rounded-full font-medium hover:bg-terracotta-600 transition-colors"
        >
          Voir tous les riads
        </button>
      </div>
    );

  const gallery = [riad.image_url, ...riad.gallery_urls];

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="pb-4">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6">
        <button
          onClick={() => navigate('/riads')}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-500 hover:text-terracotta-600 transition-colors"
        >
          <ArrowLeft size={16} />
          Retour à la liste
        </button>
      </div>

      {/* Galerie */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-4">
        <div className="grid gap-3 md:grid-cols-3 md:h-96">
          <div className="md:col-span-2 rounded-2xl overflow-hidden h-64 md:h-full">
            <img
              src={gallery[activeImage]}
              alt={`${riad.name} — photo ${activeImage + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="hidden md:grid grid-rows-2 gap-3">
            {gallery.slice(0, 2).map((url, i) => (
              <button
                key={url}
                onClick={() => setActiveImage(i)}
                className={`rounded-2xl overflow-hidden focus:outline-none focus:ring-2 focus:ring-terracotta-500 transition-opacity ${
                  activeImage === i ? 'ring-2 ring-terracotta-500' : 'opacity-90 hover:opacity-100'
                }`}
              >
                <img
                  src={url}
                  alt={`${riad.name} — miniature ${i + 1}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </button>
            ))}
          </div>
        </div>
        <div className="flex md:hidden gap-2 mt-3 overflow-x-auto pb-1">
          {gallery.map((url, i) => (
            <button
              key={url}
              onClick={() => setActiveImage(i)}
              className={`shrink-0 w-20 h-14 rounded-lg overflow-hidden focus:outline-none focus:ring-2 focus:ring-terracotta-500 ${
                activeImage === i ? 'ring-2 ring-terracotta-500' : ''
              }`}
            >
              <img src={url} alt="" className="w-full h-full object-cover" loading="lazy" />
            </button>
          ))}
        </div>
      </div>

      {/* Infos */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-8 grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 bg-terracotta-50 text-terracotta-700 text-xs font-medium px-3 py-1.5 rounded-full">
                <MapPin size={13} />
                {riad.city}, Maroc
              </span>
              <h1 className="mt-3 font-serif text-4xl font-semibold text-ink-900">{riad.name}</h1>
              <p className="mt-2 text-sm text-ink-500 flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <Star size={14} className="fill-terracotta-500 text-terracotta-500" />
                  {riad.rating} · {riad.reviews_count} avis
                </span>
              </p>
            </div>
            <button
              onClick={share}
              className="inline-flex items-center gap-2 border border-beige-300 text-ink-700 text-sm font-medium px-4 py-2.5 rounded-full hover:bg-beige-100 transition-colors"
            >
              <Share2 size={15} />
              {copied ? 'Lien copié !' : 'Partager'}
            </button>
          </div>

          <p className="mt-6 text-ink-700 leading-relaxed">{riad.description}</p>

          <h2 className="mt-10 font-serif text-2xl font-semibold text-ink-900">Le riad en détail</h2>
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-4">
            {[
              { icon: <Users size={18} />, label: 'Capacité', value: `${riad.capacity} personnes` },
              { icon: <BedDouble size={18} />, label: 'Chambres', value: `${riad.bedrooms}` },
              { icon: <Bath size={18} />, label: 'Salles de bain', value: `${riad.bathrooms}` },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-white rounded-xl border border-beige-200 p-4 flex items-center gap-3"
              >
                <span className="text-terracotta-600">{item.icon}</span>
                <div>
                  <p className="text-xs text-ink-500">{item.label}</p>
                  <p className="text-sm font-medium text-ink-900">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          <h2 className="mt-10 font-serif text-2xl font-semibold text-ink-900">Équipements</h2>
          <ul className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {riad.amenities.map((a) => (
              <li
                key={a}
                className="flex items-center gap-2 text-sm text-ink-700 bg-white border border-beige-200 rounded-xl px-3 py-2.5"
              >
                <Star size={13} className="fill-terracotta-400 text-terracotta-400 shrink-0" />
                {a}
              </li>
            ))}
          </ul>
        </div>

        {/* Carte réservation */}
        <aside className="lg:sticky lg:top-24 h-fit">
          <div className="bg-white rounded-2xl border border-beige-200 shadow-sm p-6">
            <p className="flex items-baseline gap-1.5">
              <span className="font-serif text-3xl font-semibold text-terracotta-600">
                {formatMad(riad.price_per_night)}
              </span>
              <span className="text-sm text-ink-500">/ nuit</span>
            </p>
            <ul className="mt-4 space-y-2 text-sm text-ink-700">
              <li className="flex justify-between">
                <span className="text-ink-500">Note des voyageurs</span>
                <span className="font-medium flex items-center gap-1">
                  <Star size={13} className="fill-terracotta-500 text-terracotta-500" />
                  {riad.rating}
                </span>
              </li>
              <li className="flex justify-between">
                <span className="text-ink-500">Capacité maximale</span>
                <span className="font-medium">{riad.capacity} personnes</span>
              </li>
              <li className="flex justify-between">
                <span className="text-ink-500">Annulation</span>
                <span className="font-medium">Gratuite jusqu'à 48 h</span>
              </li>
            </ul>
            <button
              onClick={() => navigate(`/reserver/${riad.slug}`)}
              className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-terracotta-500 hover:bg-terracotta-600 text-beige-50 font-medium px-6 py-3.5 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-terracotta-500/30"
            >
              <CalendarCheck size={18} />
              Réserver ce riad
            </button>
            <p className="mt-3 text-xs text-center text-ink-500">
              Aucun paiement en ligne — vous réglez sur place, en dirhams.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
