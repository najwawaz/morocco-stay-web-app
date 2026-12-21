import { ArrowRight, MapPin, ShieldCheck, Sparkles, Star } from 'lucide-react';
import { CITIES } from '../lib/types';
import { navigate } from '../lib/router';
import { useRiads } from '../lib/useRiads';
import RiadCard from '../components/RiadCard';
import Spinner from '../components/Spinner';

const HERO_IMAGE =
  'https://images.pexels.com/photos/412050/pexels-photo-412050.jpeg?auto=compress&cs=tinysrgb&w=1600';

const CITY_IMAGES: Record<string, string> = {
  Marrakech:
    'https://images.pexels.com/photos/17649841/pexels-photo-17649841.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  Fès: 'https://images.pexels.com/photos/36782884/pexels-photo-36782884.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  Chefchaouen:
    'https://images.pexels.com/photos/25070537/pexels-photo-25070537.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  Essaouira:
    'https://images.pexels.com/photos/38540302/pexels-photo-38540302.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  Agadir:
    'https://images.pexels.com/photos/30557503/pexels-photo-30557503.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
};

export default function HomePage() {
  const { riads, loading, error } = useRiads();
  const featured = riads
    .slice()
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);

  return (
    <div>
      {/* Héros */}
      <section className="relative">
        <img
          src={HERO_IMAGE}
          alt="Patio de riad marocain avec fontaine et zellige"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-beige-50/70 via-beige-50/40 to-beige-50/80" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-28 sm:py-36 text-center">
          <p className="inline-flex items-center gap-2 text-ink-700 text-sm tracking-wide uppercase border border-terracotta-300 bg-white/80 rounded-full px-4 py-1.5 backdrop-blur-sm">
            <Sparkles size={14} className="text-terracotta-500" />
            Maisons d'hôtes sélectionnées avec amour
          </p>
          <h1 className="mt-6 font-serif text-4xl sm:text-6xl font-semibold text-ink-900 leading-tight">
            Dormez au cœur des plus beaux riads du Maroc
          </h1>
          <p className="mt-5 max-w-2xl mx-auto text-ink-700 text-lg leading-relaxed">
            De Marrakech à Essaouira, réservez une maison d'hôtes authentique : patios fleuris,
            zellige millénaire et hospitalité marocaine, au juste prix en dirhams.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => navigate('/riads')}
              className="inline-flex items-center gap-2 bg-terracotta-500 hover:bg-terracotta-600 text-beige-50 font-medium px-7 py-3.5 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-terracotta-500/30 hover:-translate-y-0.5"
            >
              Découvrir nos riads
              <ArrowRight size={18} />
            </button>
            <button
              onClick={() => navigate('/riads?city=Marrakech')}
              className="inline-flex items-center gap-2 border border-terracotta-500 text-terracotta-700 bg-white/80 font-medium px-7 py-3.5 rounded-full transition-colors hover:bg-terracotta-50 backdrop-blur-sm"
            >
              Riads à Marrakech
            </button>
          </div>
        </div>
      </section>

      {/* Villes */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink-900 text-center">
          Choisissez votre destination
        </h2>
        <p className="mt-3 text-ink-500 text-center max-w-xl mx-auto">
          Cinq villes, cinq atmosphères : l'agitation de la médina, la brise de l'Atlantique ou le
          bleu des montagnes du Rif.
        </p>
        <div className="mt-10 grid grid-cols-2 md:grid-cols-5 gap-4">
          {CITIES.map((city) => (
            <button
              key={city}
              onClick={() => navigate(`/riads?city=${encodeURIComponent(city)}`)}
              className="group relative h-36 sm:h-44 rounded-2xl overflow-hidden focus:outline-none focus:ring-2 focus:ring-terracotta-500"
            >
              <img
                src={CITY_IMAGES[city]}
                alt={`Ville de ${city}`}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/95 via-white/30 to-transparent transition-colors duration-300" />
              <span className="absolute bottom-3 left-0 right-0 text-ink-900 font-serif text-xl font-semibold flex items-center justify-center gap-1.5">
                <MapPin size={15} className="text-terracotta-500" />
                {city}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Coups de cœur */}
      <section className="bg-beige-100/60 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink-900">
                Nos coups de cœur
              </h2>
              <p className="mt-2 text-ink-500 text-sm flex items-center gap-1.5">
                <Star size={14} className="fill-terracotta-500 text-terracotta-500" />
                Les riads les mieux notés par nos voyageurs
              </p>
            </div>
            <button
              onClick={() => navigate('/riads')}
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-terracotta-600 hover:text-terracotta-700 transition-colors"
            >
              Voir tous les riads
              <ArrowRight size={16} />
            </button>
          </div>
          {loading ? (
            <Spinner label="Chargement des coups de cœur…" />
          ) : error ? (
            <p className="mt-8 text-center text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl py-4 px-4">
              {error}
            </p>
          ) : (
            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featured.map((riad) => (
                <RiadCard key={riad.id} riad={riad} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Garanties */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            {
              icon: <Sparkles size={22} />,
              title: 'Riads authentiques',
              text: "Chaque maison d'hôtes est visitée et choisie pour son caractère et son accueil.",
            },
            {
              icon: <ShieldCheck size={22} />,
              title: 'Réservation sans surprise',
              text: 'Prix affichés en dirhams marocains, confirmation immédiate, sans frais cachés.',
            },
            {
              icon: <MapPin size={22} />,
              title: 'Adresses au cœur des médinas',
              text: 'Tous nos riads se trouvent à quelques minutes des lieux incontournables.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl p-6 shadow-sm border border-beige-200 hover:shadow-md transition-shadow"
            >
              <span className="w-11 h-11 rounded-full bg-terracotta-50 text-terracotta-600 flex items-center justify-center">
                {item.icon}
              </span>
              <h3 className="mt-4 font-serif text-xl font-semibold text-ink-900">{item.title}</h3>
              <p className="mt-2 text-sm text-ink-500 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
