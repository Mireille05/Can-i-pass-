import { useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { PUBLIC_NAV_ITEMS, ROUTES } from '@/app/routes';
import { Badge, BrandMark, PortalSwitcher, ThemeToggle } from '@/components';
import { useDisclosure } from '@/hooks';
import { cn } from '@/utils';

/**
 * Layout for the Traveller Portal: header, page content and footer.
 */
export function TravellerLayout() {
  const { isOpen: isMobileMenuOpen, toggle, close } = useDisclosure(false);
  const location = useLocation();

  useEffect(() => {
    close();
  }, [location.pathname, close]);

  return (
    <div className="flex min-h-screen flex-col bg-[#f5f1e8] text-[#1f2623] dark:bg-[#111815] dark:text-[#f2efe7]">
      {/* Portal switcher bar */}
      <div className="border-b border-[#252d2a] bg-[#303a36] text-xs text-[#d5dfd8] dark:border-[#2a3933] dark:bg-[#0d1310]">
        <div className="mx-auto flex max-w-[82rem] flex-wrap items-center justify-between gap-2 px-4 py-1.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span
              className="inline-block h-2 w-2 rounded-full bg-[#e7a35b]"
              aria-hidden="true"
            />
            <span>Public Traveller Portal — Rwanda Feeder Road Passability</span>
          </div>
          <div className="hidden sm:block">
            <PortalSwitcher activePortal="public" variant="darkbar" />
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-[1100] border-b border-[#a9bdae] bg-[#faf8f3]/95 backdrop-blur-sm dark:border-[#2a3933] dark:bg-[#18221e]/95">
        <div className="mx-auto flex h-16 max-w-[82rem] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link
            to={ROUTES.public.home}
            className="shrink-0 rounded-[4px]"
            aria-label="Can I Pass? Home"
          >
            <BrandMark tone="auto" />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Traveller primary navigation"
            className="hidden lg:flex lg:items-center lg:gap-1"
          >
            {PUBLIC_NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.id}
                  to={item.path}
                  end={item.end}
                  className={({ isActive }) =>
                    cn(
                      'inline-flex items-center gap-1.5 rounded-[4px] px-2.5 py-2 text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-[#245b50] text-white shadow-[var(--shadow-xs)] dark:bg-[#2e7667]'
                        : 'text-[#303a36] hover:bg-[#e6ede8] hover:text-[#1b473e] dark:text-[#d5dfd8] dark:hover:bg-[#24352f] dark:hover:text-white'
                    )
                  }
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* Right Controls: Theme Toggle + Mobile Menu Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <ThemeToggle variant="lightbar" />

            <button
              type="button"
              onClick={toggle}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#a9bdae] bg-white text-[#303a36] hover:bg-[#f5f1e8] lg:hidden dark:border-[#374a42] dark:bg-[#1f2b26] dark:text-[#f2efe7] dark:hover:bg-[#26342e]"
              aria-expanded={isMobileMenuOpen}
              aria-controls="traveller-mobile-nav"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div
            id="traveller-mobile-nav"
            className="border-t border-[#c7d2ca] bg-[#faf8f3] px-4 py-4 sm:px-6 lg:hidden dark:border-[#2a3933] dark:bg-[#18221e]"
          >
            <nav aria-label="Traveller mobile navigation" className="space-y-1">
              {PUBLIC_NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.id}
                    to={item.path}
                    end={item.end}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center gap-3 rounded-[4px] px-3 py-2.5 text-sm font-medium transition-colors',
                        isActive
                          ? 'bg-[#245b50] text-white dark:bg-[#2e7667]'
                          : 'text-[#303a36] hover:bg-[#e6ede8] hover:text-[#1b473e] dark:text-[#d5dfd8] dark:hover:bg-[#24352f] dark:hover:text-white'
                      )
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>

            <div className="mt-4 border-t border-[#c7d2ca] pt-4 sm:hidden dark:border-[#2a3933]">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#55635d] dark:text-[#9eb3a5]">
                Switch Portal
              </p>
              <PortalSwitcher activePortal="public" variant="lightbar" />
            </div>
          </div>
        )}
      </header>

      {/* Main Page Content */}
      <main className="mx-auto w-full max-w-[82rem] flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <Outlet />
      </main>

      {/* Public Footer */}
      <footer className="border-t border-[#c7d2ca] bg-[#faf8f3] dark:border-[#2a3933] dark:bg-[#18221e]">
        <div className="mx-auto flex max-w-[82rem] flex-col gap-4 px-4 py-5 text-xs text-[#55635d] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8 dark:text-[#9eb3a5]">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-[#1f2623] dark:text-[#f2efe7]">
                Can I Pass?
              </span>
              <Badge tone="brand">Prototype</Badge>
            </div>
            <p>
              A Feeder Road Condition and Passability Reporting System for Rwanda. All roads and incidents shown are sample data. The system is not connected to any government agency.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              to={ROUTES.public.map}
              className="font-semibold text-[#245b50] hover:underline dark:text-[#66c4af]"
            >
              Explore Roads
            </Link>
            <Link
              to={ROUTES.public.report}
              className="font-semibold text-[#c76d50] hover:underline dark:text-[#e08b70]"
            >
              Report an Issue
            </Link>
            <Link
              to={ROUTES.public.about}
              className="font-semibold text-[#303a36] hover:underline dark:text-[#d5dfd8]"
            >
              About
            </Link>
            <Link
              to={ROUTES.operations.overview}
              className="font-semibold text-[#303a36] hover:underline dark:text-[#d5dfd8]"
            >
              Operations Portal
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
