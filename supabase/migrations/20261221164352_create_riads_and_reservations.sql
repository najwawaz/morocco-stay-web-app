/*
# Morocco Stay — riads et réservations (application sans connexion)

1. Nouvelles tables
- `riads` : catalogue des riads proposés à la réservation
  - `id` (uuid, clé primaire)
  - `slug` (text, unique, identifiant lisible pour les URLs)
  - `name` (text, nom du riad)
  - `city` (text, Marrakech / Fès / Chefchaouen / Essaouira / Agadir)
  - `description` (text, présentation détaillée)
  - `price_per_night` (integer, prix en MAD)
  - `rating` (numeric, note de 0 à 5)
  - `reviews_count` (integer, nombre d'avis)
  - `capacity` (integer, nombre de personnes maximum)
  - `bedrooms` (integer, nombre de chambres)
  - `bathrooms` (integer, nombre de salles de bain)
  - `amenities` (jsonb, liste d'équipements)
  - `image_url` (text, photo principale)
  - `gallery_urls` (jsonb, photos supplémentaires)
  - `created_at` (timestamp)
- `reservations` : réservations envoyées via le formulaire
  - `id` (uuid, clé primaire)
  - `riad_id` (uuid, référence vers le riad réservé)
  - `guest_name` (text, nom du client)
  - `email` (text, email du client)
  - `phone` (text, téléphone du client)
  - `check_in` (date, date d'arrivée)
  - `check_out` (date, date de départ)
  - `guests` (integer, nombre de personnes)
  - `special_requests` (text, demandes particulières)
  - `total_price` (integer, total estimé en MAD)
  - `created_at` (timestamp)

2. Données de départ (seed)
- 10 riads répartis sur Marrakech, Fès, Chefchaouen, Essaouira et Agadir.

3. Sécurité
- RLS activé sur les deux tables.
- Application sans écran de connexion : politiques `TO anon, authenticated`.
- Lecture publique des riads (catalogue visible par tous).
- Écriture de réservations autorisée pour tous (formulaire public), sans modification ni suppression depuis le front.
- Grants SELECT/INSERT conformes sur les deux tables.
*/

CREATE TABLE IF NOT EXISTS riads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  name text NOT NULL,
  city text NOT NULL,
  description text NOT NULL,
  price_per_night integer NOT NULL CHECK (price_per_night > 0),
  rating numeric(2,1) NOT NULL DEFAULT 4.5 CHECK (rating >= 0 AND rating <= 5),
  reviews_count integer NOT NULL DEFAULT 0,
  capacity integer NOT NULL DEFAULT 2 CHECK (capacity > 0),
  bedrooms integer NOT NULL DEFAULT 1,
  bathrooms integer NOT NULL DEFAULT 1,
  amenities jsonb NOT NULL DEFAULT '[]'::jsonb,
  image_url text NOT NULL DEFAULT '',
  gallery_urls jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS reservations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  riad_id uuid NOT NULL REFERENCES riads(id) ON DELETE CASCADE,
  guest_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL DEFAULT '',
  check_in date NOT NULL,
  check_out date NOT NULL,
  guests integer NOT NULL CHECK (guests > 0),
  special_requests text NOT NULL DEFAULT '',
  total_price integer NOT NULL CHECK (total_price >= 0),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE riads ENABLE ROW LEVEL SECURITY;
ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON riads TO anon, authenticated;
GRANT INSERT ON reservations TO anon, authenticated;
GRANT SELECT ON reservations TO anon, authenticated;

DROP POLICY IF EXISTS "riad_select_public" ON riads;
CREATE POLICY "riad_select_public" ON riads
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "reservation_insert_public" ON reservations;
CREATE POLICY "reservation_insert_public" ON reservations
FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "reservation_select_public" ON reservations;
CREATE POLICY "reservation_select_public" ON reservations
FOR SELECT TO anon, authenticated USING (true);
