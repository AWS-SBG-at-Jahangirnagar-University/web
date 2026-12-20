import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AwsWordmark } from '../BrandMark';
import { Button } from '../Button';
import { navLinks } from '../../data/links';
import { cn } from '../../lib/cn';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (!menuOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-16 border-b border-line bg-void min-[960px]:h-[72px]">
      <div className="canopy-container flex h-full items-center justify-between gap-4">
        {/* Left lockup: aws wordmark + aws-sbg square mark + two-line text */}
        <Link
          to="/"
          className="group flex shrink-0 items-center gap-3 rounded-sharp focus-visible:outline-offset-4"
          aria-label="AWS Student Builder Group at Jahangirnagar University — Home"
        >
          <span className="flex items-center gap-2">
            <AwsWordmark className="h-7 w-7 min-[960px]:h-8 min-[960px]:w-8" />
            <span className="h-6 w-px bg-line" aria-hidden="true" />
            <img
              src="/assets/aws-sbg.png"
              alt=""
              width="28"
              height="28"
              className="h-7 w-7 rounded-sharp border border-line object-cover min-[960px]:h-8 min-[960px]:w-8"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.08em] text-ivory">
              AWS SBG
            </span>
            <span className="mt-1 text-[11px] font-medium text-muted min-[960px]:text-[12px]">
              Jahangirnagar University
            </span>
          </span>
        </Link>

        {/* Desktop navigation (>= 960px) — Constitution intentionally omitted */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 min-[960px]:flex"
        >
          <ul className="flex items-center gap-6">
            {navLinks.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    cn(
                      'inline-flex items-center gap-2 font-mono text-[13px] transition-colors duration-200',
                      isActive ? 'text-ivory' : 'text-muted hover:text-ivory'
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <span
                          className="inline-block h-1.5 w-1.5 shrink-0 bg-canopy-green"
                          aria-hidden="true"
                        />
                      )}
                      <span>{item.label}</span>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <Button to="/join" variant="orange" className="min-h-[40px] px-4 py-2 text-[12px]">
            <span>Join Us</span>
            <span aria-hidden="true">↗</span>
          </Button>
        </nav>

        {/* Mobile hamburger button (< 960px) */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-sheet"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-sharp border border-line text-ivory transition-colors hover:border-ivory min-[960px]:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Full-width mobile dark sheet */}
      {menuOpen && (
        <div
          id="mobile-nav-sheet"
          className="fixed inset-x-0 top-16 bottom-0 z-40 flex flex-col justify-between overflow-y-auto border-t border-line bg-forest px-6 py-8 min-[960px]:hidden"
        >
          <nav aria-label="Mobile navigation">
            <ul className="divide-y divide-line-soft border-y border-line-soft">
              {navLinks.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'flex min-h-[60px] items-center justify-between py-3 text-[28px] font-semibold tracking-[-0.025em] transition-colors',
                        isActive ? 'text-ivory' : 'text-muted hover:text-ivory'
                      )
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span className="inline-flex items-center gap-3">
                          {isActive && (
                            <span
                              className="inline-block h-2 w-2 shrink-0 bg-canopy-green"
                              aria-hidden="true"
                            />
                          )}
                          <span>{item.label}</span>
                        </span>
                        <span className="font-mono text-[12px] uppercase text-muted">
                          {isActive ? 'Active' : 'Open'}
                        </span>
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-8 space-y-4">
            <Button
              to="/join"
              variant="orange"
              className="w-full py-3.5 text-[14px]"
              onClick={() => setMenuOpen(false)}
            >
              <span>Join Us</span>
              <span aria-hidden="true">↗</span>
            </Button>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
              AWS SBG · Jahangirnagar University
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
