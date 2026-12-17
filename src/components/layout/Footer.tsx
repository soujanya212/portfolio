import { ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { STMonogram } from '../brand/STMonogram';
import { portfolioData } from '../../data/portfolio';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-hairline bg-void print:hidden">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-10 sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <div className="flex items-center gap-3.5">
          <Link to="/" onClick={scrollToTop} aria-label="Return to top">
            <STMonogram size={30} />
          </Link>
          <div>
            <p className="font-display text-sm font-medium text-ink">
              {portfolioData.identity.name}
            </p>
            <p className="font-mono text-[11px] text-dim">
              © 2026 {portfolioData.identity.name}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="group inline-flex items-center gap-2 rounded-sm border border-hairline bg-obsidian px-3.5 py-2 font-mono text-xs uppercase tracking-[0.14em] text-muted transition-colors hover:border-[#3F3F46] hover:text-ink"
        >
          Back to Top
          <ArrowUp className="h-3.5 w-3.5 text-lavender transition-transform duration-200 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </footer>
  );
}
