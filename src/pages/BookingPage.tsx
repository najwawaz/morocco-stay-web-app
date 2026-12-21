import { useMemo, useState } from 'react';
import { ArrowLeft, CalendarDays, Lock } from 'lucide-react';
import type { Riad } from '../lib/types';
import { supabase, formatMad } from '../lib/supabase';
import { navigate } from '../lib/router';
import Spinner from '../components/Spinner';

interface Props {
  riad: Riad | undefined;
  loading: boolean;
  error: string | null;
}

interface FormState {
  guest_name: string;
  email: string;
  phone: string;
  check_in: string;
  check_out: string;
  guests: number;
  special_requests: string;
}

export default function BookingPage({ riad, loading, error }: Props) {
  const today = new Date().toISOString().slice(0, 10);
  const [form, setForm] = useState<FormState>({
    guest_name: '',
    email: '',
    phone: '',
    check_in: '',
    check_out: '',
    guests: 2,
    special_requests: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const nights = useMemo(() => {
    if (!form.check_in || !form.check_out) return 0;
    const diff =
      (new Date(form.check_out).getTime() - new Date(form.check_in).getTime()) / 86_400_000;
    return Number.isFinite(diff) ? Math.max(0, Math.round(diff)) : 0;
  }, [form.check_in, form.check_out]);

  if (loading) return <Spinner label="Préparation du formulaire…" />;
  if (error)
    return (
      <div className="max-w-3xl mx-auto px-4 py-20">
        <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl py-4 px-4">
          {error}
        </p>
      </div>
    );
  if (!riad)
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-3xl font-semibold text-ink-900">Riad introuvable</h1>
        <p className="mt-3 text-ink-500">Impossible de réserver : ce riad n'existe pas.</p>
        <button
          onClick={() => navigate('/riads')}
          className="mt-6 inline-flex items-center gap-2 bg-terracotta-500 text-beige-50 px-6 py-3 rounded-full font-medium hover:bg-terracotta-600 transition-colors"
        >
          Voir tous les riads
        </button>
      </div>
    );

  const totalPrice = nights * riad.price_per_night;

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const validate = (): string | null => {
    if (form.guest_name.trim().length < 2) return "Merci d'indiquer votre nom complet.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      return "Merci d'indiquer une adresse e-mail valide.";
    if (!form.check_in) return "Merci de choisir une date d'arrivée.";
    if (!form.check_out) return "Merci de choisir une date de départ.";
    if (nights <= 0)
      return 'La date de départ doit être postérieure à la date d\'arrivée.';
    if (form.guests < 1) return 'Le nombre de personnes doit être au moins 1.';
    if (form.guests > riad.capacity)
      return `Ce riad accueille au maximum ${riad.capacity} personnes.`;
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setFormError(validationError);
      return;
    }
    setFormError(null);
    setSubmitting(true);
    const { data, error: insertError } = await supabase
      .from('reservations')
      .insert({
        riad_id: riad.id,
        guest_name: form.guest_name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        check_in: form.check_in,
        check_out: form.check_out,
        guests: form.guests,
        special_requests: form.special_requests.trim(),
        total_price: totalPrice,
      })
      .select('id')
      .maybeSingle();

    setSubmitting(false);
    if (insertError || !data) {
      setFormError(
        "Une erreur est survenue lors de l'envoi de votre réservation. Merci de réessayer."
      );
      return;
    }
    navigate(`/confirmation/${data.id}`);
  };

  const inputClass =
    'w-full rounded-xl border border-beige-300 bg-beige-50 px-4 py-3 text-sm text-ink-900 placeholder:text-ink-500/60 focus:outline-none focus:ring-2 focus:ring-terracotta-500 transition-shadow';

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <button
        onClick={() => navigate(`/riads/${riad.slug}`)}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-500 hover:text-terracotta-600 transition-colors"
      >
        <ArrowLeft size={16} />
        Retour au riad
      </button>

      <h1 className="mt-4 font-serif text-4xl font-semibold text-ink-900">
        Réservez votre séjour
      </h1>
      <p className="mt-2 text-ink-500">
        {riad.name} — {riad.city} · {formatMad(riad.price_per_night)} la nuit
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-5">
        {/* Formulaire */}
        <form onSubmit={handleSubmit} noValidate className="lg:col-span-3 space-y-5">
          <div className="bg-white rounded-2xl border border-beige-200 shadow-sm p-6 space-y-5">
            <h2 className="font-serif text-2xl font-semibold text-ink-900">Vos coordonnées</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-ink-700 mb-1.5">
                  Nom complet *
                </label>
                <input
                  id="name"
                  type="text"
                  value={form.guest_name}
                  onChange={(e) => set('guest_name', e.target.value)}
                  placeholder="Amina El Fassi"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-ink-700 mb-1.5">
                  E-mail *
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => set('email', e.target.value)}
                  placeholder="amina@example.com"
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-ink-700 mb-1.5">
                Téléphone
              </label>
              <input
                id="phone"
                type="tel"
                value={form.phone}
                onChange={(e) => set('phone', e.target.value)}
                placeholder="+212 6 00 00 00 00"
                className={inputClass}
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-beige-200 shadow-sm p-6 space-y-5">
            <h2 className="font-serif text-2xl font-semibold text-ink-900 flex items-center gap-2">
              <CalendarDays size={20} className="text-terracotta-600" />
              Votre séjour
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="in" className="block text-sm font-medium text-ink-700 mb-1.5">
                  Date d'arrivée *
                </label>
                <input
                  id="in"
                  type="date"
                  min={today}
                  value={form.check_in}
                  onChange={(e) => set('check_in', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="out" className="block text-sm font-medium text-ink-700 mb-1.5">
                  Date de départ *
                </label>
                <input
                  id="out"
                  type="date"
                  min={form.check_in || today}
                  value={form.check_out}
                  onChange={(e) => set('check_out', e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label htmlFor="guests" className="block text-sm font-medium text-ink-700 mb-1.5">
                Nombre de personnes (max. {riad.capacity})
              </label>
              <select
                id="guests"
                value={form.guests}
                onChange={(e) => set('guests', Number(e.target.value))}
                className={inputClass}
              >
                {Array.from({ length: riad.capacity }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n} personne{n > 1 ? 's' : ''}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="requests" className="block text-sm font-medium text-ink-700 mb-1.5">
                Demandes particulières
              </label>
              <textarea
                id="requests"
                rows={3}
                value={form.special_requests}
                onChange={(e) => set('special_requests', e.target.value)}
                placeholder="Arrivée tardive, régime alimentaire, anniversaire à fêter…"
                className={inputClass}
              />
            </div>
          </div>

          {formError && (
            <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl py-3 px-4">
              {formError}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 bg-terracotta-500 hover:bg-terracotta-600 disabled:opacity-60 text-beige-50 font-medium px-6 py-4 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-terracotta-500/30"
          >
            {submitting ? (
              <>
                <span className="w-4 h-4 rounded-full border-2 border-beige-50/40 border-t-beige-50 animate-spin" />
                Envoi en cours…
              </>
            ) : (
              <>
                <Lock size={16} />
                Confirmer ma réservation
              </>
            )}
          </button>
        </form>

        {/* Récapitulatif */}
        <aside className="lg:col-span-2">
          <div className="lg:sticky lg:top-24 bg-white rounded-2xl border border-beige-200 shadow-sm overflow-hidden">
            <img
              src={riad.image_url}
              alt={riad.name}
              className="w-full h-40 object-cover"
              loading="lazy"
            />
            <div className="p-6">
              <h3 className="font-serif text-2xl font-semibold text-ink-900">{riad.name}</h3>
              <p className="text-sm text-ink-500 mt-1">
                {riad.city}, Maroc · jusqu'à {riad.capacity} personnes
              </p>
              <dl className="mt-5 space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-ink-500">{formatMad(riad.price_per_night)} × {nights} nuit{nights > 1 ? 's' : ''}</dt>
                  <dd className="font-medium text-ink-900">{formatMad(totalPrice)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-500">Frais de service</dt>
                  <dd className="font-medium text-emerald-700">Offerts</dd>
                </div>
                <div className="flex justify-between border-t border-beige-200 pt-3 text-base">
                  <dt className="font-semibold text-ink-900">Total</dt>
                  <dd className="font-semibold text-terracotta-600">{formatMad(totalPrice)}</dd>
                </div>
              </dl>
              <p className="mt-4 text-xs text-ink-500 leading-relaxed">
                Aucun paiement maintenant : vous réglerez la totalité du séjour sur place, en
                dirhams marocains (MAD).
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
