import { useEffect, useState } from 'react';
import { CheckCircle2, ArrowRight, Mail, MapPin, CalendarDays, Users } from 'lucide-react';
import type { Reservation, Riad } from '../lib/types';
import { supabase, formatMad } from '../lib/supabase';
import { navigate } from '../lib/router';
import Spinner from '../components/Spinner';

interface Props {
  reservationId: string;
}

interface Confirmation {
  reservation: Reservation;
  riad: Riad | null;
}

export default function ConfirmationPage({ reservationId }: Props) {
  const [state, setState] = useState<Confirmation | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const { data: reservation, error: err } = await supabase
        .from('reservations')
        .select('*')
        .eq('id', reservationId)
        .maybeSingle();

      if (cancelled) return;
      if (err || !reservation) {
        setError("Nous n'avons pas retrouvé cette réservation.");
        setLoading(false);
        return;
      }

      const { data: riad } = await supabase
        .from('riads')
        .select('*')
        .eq('id', reservation.riad_id)
        .maybeSingle();

      if (cancelled) return;
      setState({ reservation: reservation as Reservation, riad: (riad as Riad) ?? null });
      setLoading(false);
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [reservationId]);

  if (loading) return <Spinner label="Chargement de votre confirmation…" />;

  if (error || !state)
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-3xl font-semibold text-ink-900">Confirmation introuvable</h1>
        <p className="mt-3 text-ink-500">{error}</p>
        <button
          onClick={() => navigate('/riads')}
          className="mt-6 inline-flex items-center gap-2 bg-terracotta-500 text-beige-50 px-6 py-3 rounded-full font-medium hover:bg-terracotta-600 transition-colors"
        >
          Voir tous les riads
        </button>
      </div>
    );

  const { reservation, riad } = state;
  const fmtDate = (d: string) =>
    new Date(d + 'T00:00:00').toLocaleDateString('fr-FR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center">
        <span className="inline-flex w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 items-center justify-center">
          <CheckCircle2 size={36} />
        </span>
        <h1 className="mt-5 font-serif text-4xl font-semibold text-ink-900">
          Merci {reservation.guest_name.split(' ')[0]} !
        </h1>
        <p className="mt-3 text-ink-500 leading-relaxed">
          Votre demande de réservation est bien enregistrée. L'équipe du riad vous confirmera la
          disponibilité par e-mail sous 24 heures.
        </p>
      </div>

      <div className="mt-8 bg-white rounded-2xl border border-beige-200 shadow-sm overflow-hidden">
        {riad && (
          <div>
            <img
              src={riad.image_url}
              alt={riad.name}
              className="w-full h-44 object-cover"
              loading="lazy"
            />
            <div className="px-6 pt-4">
              <h2 className="font-serif text-2xl font-semibold text-ink-900">{riad.name}</h2>
              <p className="text-sm text-ink-500 flex items-center gap-1.5 mt-1">
                <MapPin size={13} className="text-terracotta-500" />
                {riad.city}, Maroc
              </p>
            </div>
          </div>
        )}
        <div className="p-6">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-500">
            Récapitulatif — dossier n° {reservation.id.slice(0, 8).toUpperCase()}
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-center gap-3">
              <CalendarDays size={17} className="text-terracotta-600 shrink-0" />
              <span className="text-ink-700">
                Arrivée le <strong>{fmtDate(reservation.check_in)}</strong>
                <br />
                Départ le <strong>{fmtDate(reservation.check_out)}</strong>
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Users size={17} className="text-terracotta-600 shrink-0" />
              <span className="text-ink-700">
                {reservation.guests} personne{reservation.guests > 1 ? 's' : ''}
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={17} className="text-terracotta-600 shrink-0" />
              <span className="text-ink-700">{reservation.email}</span>
            </li>
          </ul>
          {reservation.special_requests && (
            <div className="mt-4 bg-beige-100 rounded-xl p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                Vos demandes particulières
              </p>
              <p className="mt-1.5 text-sm text-ink-700">{reservation.special_requests}</p>
            </div>
          )}
          <div className="mt-5 pt-5 border-t border-beige-200 flex justify-between items-center">
            <span className="font-semibold text-ink-900">Total du séjour</span>
            <span className="font-serif text-2xl font-semibold text-terracotta-600">
              {formatMad(reservation.total_price)}
            </span>
          </div>
          <p className="mt-2 text-xs text-ink-500">
            À régler sur place, en dirhams marocains, le jour de votre arrivée.
          </p>
        </div>
      </div>

      <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
        <button
          onClick={() => navigate('/riads')}
          className="inline-flex items-center justify-center gap-2 bg-terracotta-500 hover:bg-terracotta-600 text-beige-50 font-medium px-6 py-3.5 rounded-full transition-colors"
        >
          Continuer à explorer
          <ArrowRight size={17} />
        </button>
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center justify-center gap-2 border border-terracotta-300 text-terracotta-700 font-medium px-6 py-3.5 rounded-full hover:bg-terracotta-50 transition-colors"
        >
          Retour à l'accueil
        </button>
      </div>
    </div>
  );
}
