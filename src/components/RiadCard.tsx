import { Heart, MapPin, Star, Users } from 'lucide-react';
import type { Riad } from '../lib/types';
import { formatMad } from '../lib/supabase';
import { navigate } from '../lib/router';

interface Props {
  riad: Riad;
}

export default function RiadCard({ riad }: Props) {
  return (
    <button
      onClick={() => navigate(`/riads/${riad.slug}`)}
      className="group text-left bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-terracotta-500"
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={riad.image_url}
          alt={`Riad ${riad.name} à ${riad.city}`}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <span className="absolute top-4 left-4 bg-beige-50/95 text-ink-900 text-xs font-medium px-3 py-1.5 rounded-full flex items-center gap-1">
          <MapPin size={12} className="text-terracotta-600" />
          {riad.city}
        </span>
        <span className="absolute top-4 right-4 bg-white/95 text-ink-900 text-xs font-medium px-2.5 py-1.5 rounded-full flex items-center gap-1">
          <Star size={12} className="fill-terracotta-500 text-terracotta-500" />
          {riad.rating}
        </span>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-serif text-2xl font-semibold text-ink-900">{riad.name}</h3>
          <span className="text-xs text-ink-500 flex items-center gap-1 whitespace-nowrap mt-1.5">
            <Users size={13} />
            {riad.capacity} pers.
          </span>
        </div>
        <p className="mt-2 text-sm text-ink-500 leading-relaxed line-clamp-2">
          {riad.description}
        </p>
        <div className="mt-4 pt-4 border-t border-beige-200 flex items-end justify-between">
          <div>
            <span className="text-lg font-semibold text-terracotta-600">
              {formatMad(riad.price_per_night)}
            </span>
            <span className="text-sm text-ink-500"> / nuit</span>
          </div>
          <span className="text-sm font-medium text-terracotta-600 group-hover:text-terracotta-700 transition-colors flex items-center gap-1">
            Découvrir
            <Heart size={14} />
          </span>
        </div>
      </div>
    </button>
  );
}
