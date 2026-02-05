import { Link } from 'react-router-dom';

export function Navigation() {
  return (
    <header className="bg-surface-white border-b border-border-subtle sticky top-0 z-40">
      <nav className="container flex items-center justify-between">
        <Link to="/" className="text-lg font-bold text-primary hover:text-primary-hover">
          Tranqui
        </Link>
        <div className="text-sm text-text-muted">
          MVP
        </div>
      </nav>
    </header>
  );
}
