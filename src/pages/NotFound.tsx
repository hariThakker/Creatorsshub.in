import { Link } from 'react-router-dom';
import { usePageMeta } from '../components/usePageMeta';

export default function NotFound() {
  usePageMeta('Page not found — Harivadan Thakker');
  return (
    <main className="page flex min-h-screen flex-col items-start justify-center gap-6">
      <p className="font-mono text-sm text-copper">404</p>
      <h1 className="text-5xl sm:text-7xl">This trace doesn't connect to anything.</h1>
      <p className="max-w-md text-muted">The page you followed has moved or never existed.</p>
      <Link to="/" className="btn-primary">Go to the home page</Link>
    </main>
  );
}
