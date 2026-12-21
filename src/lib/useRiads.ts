import { useEffect, useState } from 'react';
import type { Riad } from './types';
import { supabase } from './supabase';

export function useRiads() {
  const [riads, setRiads] = useState<Riad[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const { data, error: err } = await supabase
        .from('riads')
        .select('*')
        .order('city')
        .order('price_per_night', { ascending: true });

      if (cancelled) return;
      if (err) {
        setError("Impossible de charger les riads pour le moment.");
        setLoading(false);
        return;
      }
      setRiads((data ?? []) as Riad[]);
      setLoading(false);
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return { riads, loading, error };
}
