import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FileText, Menu, X } from 'lucide-react';
import { STMonogram } from '../brand/STMonogram';

interface NavbarProps {
  onOpenResume: () => void;
}

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'credentials', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ onOpenResume }: NavbarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSectionNav = (sectionId: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleLogoClick = () => {
    setMobileOpen(false);
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-hairline/80 bg-void/85 backdrop-blur-md print:hidden">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
        <Link
          to="/"
          onClick={handleLogoClick}
          className="group inline-flex items-center gap-3 rounded-sm focus-visible:outline-none"
          aria-label="Soujanya Tikare — Return to homepage"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <STMonogram size={34} />
          </motion.div>
          <span className="hidden font-mono text-xs uppercase tracking-[0.18em] text-muted transition-colors group-hover:text-ink sm:inline">
            Soujanya Tikare
          </span>
        </Link>

        {/* Desktop navigation with animated underline */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSectionNav(item.id)}
              className="group relative py-1 font-mono text-xs uppercase tracking-[0.15em] text-muted transition-colors hover:text-ink"
            >
              {item.label}
              <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-lavender transition-transform duration-200 ease-editorial group-hover:scale-x-100" />
            </button>
          ))}

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-2 rounded-sm border border-hairline bg-surface px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-silver transition-colors duration-200 hover:border-lavender/60 hover:text-ink"
          >
            <FileText className="h-3.5 w-3.5 text-lavender" />
            Resume
          </button>
        </nav>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 rounded-sm border border-hairline bg-surface px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-silver"
          >
            <FileText className="h-3 w-3 text-lavender" />
            CV
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-hairline bg-surface text-silver"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-t border-hairline bg-obsidian px-5 md:hidden"
          >
            <div className="flex flex-col gap-3 py-4">
              {NAV_ITEMS.map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ x: -8, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.2, delay: idx * 0.03 }}
                  onClick={() => handleSectionNav(item.id)}
                  className="py-1.5 text-left font-mono text-xs uppercase tracking-[0.18em] text-silver transition-colors hover:text-lavender"
                >
                  {item.label}
                </motion.button>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
