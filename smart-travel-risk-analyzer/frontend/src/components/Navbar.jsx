import { Link, useLocation } from 'react-router-dom';
import clsx from 'clsx';

export default function Navbar() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
      <div className="h-16 w-full px-margin-desktop flex items-center justify-between max-w-container-max mx-auto">
        <Link to="/" className="flex items-center gap-stack-md">
          {/* We will just use an icon or simple text if logo isn't available, but user said use actual assets if possible. For MVP, material icon + text is good */}
          <span className="material-symbols-outlined text-primary text-3xl">shield</span>
          <span className="font-headline-sm text-primary uppercase tracking-tight">Smart Travel Risk</span>
        </Link>
        <nav className="flex items-center gap-stack-lg hidden md:flex">
          <Link to="/" className={clsx("transition-colors", isActive('/') ? "text-secondary font-bold" : "font-body-sm text-on-surface-variant hover:text-secondary")}>Home</Link>
          <Link to="/analyze" className={clsx("transition-colors", isActive('/analyze') ? "text-secondary font-bold" : "font-body-sm text-on-surface-variant hover:text-secondary")}>Analyze Trip</Link>
          <Link to="/destinations" className={clsx("transition-colors", isActive('/destinations') ? "text-secondary font-bold" : "font-body-sm text-on-surface-variant hover:text-secondary")}>Destinations</Link>
          <Link to="/admin/login" className="px-stack-md py-base bg-secondary text-on-secondary rounded-lg font-body-sm hover:bg-on-secondary-container transition-all">Admin Login</Link>
        </nav>
        {/* Mobile menu toggle would go here */}
      </div>
    </header>
  );
}
