import { useRoute } from './lib/router';
import { useRiads } from './lib/useRiads';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ListPage from './pages/ListPage';
import DetailPage from './pages/DetailPage';
import BookingPage from './pages/BookingPage';
import ConfirmationPage from './pages/ConfirmationPage';

function NotFoundPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center">
      <p className="font-serif text-6xl font-semibold text-terracotta-500">404</p>
      <h1 className="mt-4 font-serif text-3xl font-semibold text-ink-900">Page introuvable</h1>
      <p className="mt-3 text-ink-500">
        Cette page n'existe pas ou a été déplacée. Retournez à l'accueil pour poursuivre votre
        voyage.
      </p>
      <a
        href="#/"
        className="mt-6 inline-block bg-terracotta-500 hover:bg-terracotta-600 text-beige-50 font-medium px-6 py-3 rounded-full transition-colors"
      >
        Retour à l'accueil
      </a>
    </div>
  );
}

export default function App() {
  const route = useRoute();
  const { riads, loading, error } = useRiads();

  const findRiad = (slug: string) => riads.find((r) => r.slug === slug);

  let page: React.ReactNode;
  switch (route.name) {
    case 'home':
      page = <HomePage />;
      break;
    case 'list':
      page = <ListPage city={route.city} />;
      break;
    case 'detail': {
      const riad = findRiad(route.slug);
      if (!loading && !error && !riad) {
        page = (
          <NotFoundPage />
        );
      } else {
        page = <DetailPage riad={riad} loading={loading} error={error} />;
      }
      break;
    }
    case 'booking':
      page = <BookingPage riad={findRiad(route.slug)} loading={loading} error={error} />;
      break;
    case 'confirmation':
      page = <ConfirmationPage reservationId={route.id} />;
      break;
    default:
      page = <NotFoundPage />;
  }

  return (
    <Layout routeName={route.name}>
      {page}
    </Layout>
  );
}
