import { useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, ShieldAlert, X } from 'lucide-react';
import { OPERATIONS_NAV_ITEMS, ROUTES } from '@/app/routes';
import { Badge, BrandMark, PortalSwitcher, ThemeToggle } from '@/components';
import { useDisclosure } from '@/hooks';
import { cn } from '@/utils';

/**
 * Layout for the Operations Portal: sidebar, top bar and page content.
 */
export function OperationsLayout() {
  const { isOpen: isSidebarOpen, toggle, close } = useDisclosure(false);
  const location = useLocation();

  useEffect(() => {
    close();
  }, [location.pathname, close]);

  useEffect(() => {
    if (!isSidebarOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        close();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSidebarOpen, close]);

  const currentNavItem = OPERATIONS_NAV_ITEMS.find((item) =>
    item.end ? location.pathname === item.path : location.pathname.startsWith(item.path)
  );

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#252d2a] text-white dark:bg-[#141c19]">
      {/* Logo and portal label */}
      <div className="border-b border-white/10 px-4 py-4">
        <Link
          to={ROUTES.operations.overview}
          className="inline-block rounded-[4px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <BrandMark tone="light" />
        </Link>
        <div className="mt-3 flex items-center gap-2 rounded-[4px] border border-[#e7a35b]/40 bg-[#1c2220] px-2.5 py-1.5 text-[11px] text-[#f5d5b0] dark:bg-[#0e1411]">
          <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-[#e7a35b]" aria-hidden="true" />
          <span className="font-medium">Operations Portal (Demo)</span>
        </div>
      </div>

      {/* Operations Navigation */}
      <div className="flex-1 overflow-y-auto px-3 py-4">
        <p className="mb-2 px-2.5 text-[11px] font-semibold uppercase tracking-wider text-[#a9bdae]">
          Operations Menu
        </p>
        <nav aria-label="Operations portal navigation" className="space-y-1">
          {OPERATIONS_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.id}
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 rounded-[4px] border-l-2 px-3 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'border-l-[#e7a35b] bg-[#245b50] text-white dark:bg-[#2e7667]'
                      : 'border-l-transparent text-[#d5dfd8] hover:bg-[#303a36] hover:text-white dark:hover:bg-[#1f2b26]'
                  )
                }
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Sidebar Footer */}
      <div className="space-y-3 border-t border-white/10 bg-[#1c2220] p-4 dark:bg-[#0e1411]">
        <div className="sm:hidden">
          <PortalSwitcher activePortal="operations" variant="darkbar" />
        </div>
        <p className="text-[11px] leading-relaxed text-[#d5dfd8]">
          No login yet. Anyone can open this portal in the prototype.
        </p>
        <Link
          to={ROUTES.public.home}
          className="inline-flex text-xs font-semibold text-[#e7a35b] hover:underline"
        >
          &larr; Back to Traveller Portal
        </Link>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#f5f1e8] text-[#1f2623] dark:bg-[#111815] dark:text-[#f2efe7]">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-[1150] lg:block lg:w-[260px] lg:border-r lg:border-[#1c2220] dark:lg:border-[#2a3933]">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-[1200] flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Operations navigation drawer"
        >
          <div
            className="fixed inset-0 bg-[#1c2220]/70"
            onClick={close}
            aria-hidden="true"
          />
          <aside className="relative z-10 flex w-[280px] max-w-[85vw] flex-col shadow-xl">
            <button
              type="button"
              onClick={close}
              className="absolute top-3.5 right-3 z-20 inline-flex h-8 w-8 items-center justify-center rounded-[4px] border border-white/20 bg-[#1c2220] text-white hover:bg-[#303a36]"
              aria-label="Close operations sidebar"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main column */}
      <div className="flex min-w-0 flex-1 flex-col lg:pl-[260px]">
        {/* Top bar */}
        <header className="sticky top-0 z-[1100] flex h-14 items-center justify-between gap-3 border-b border-[#c7d2ca] bg-[#faf8f3] px-4 sm:px-6 dark:border-[#2a3933] dark:bg-[#18221e]">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={toggle}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-[#a9bdae] bg-white text-[#303a36] hover:bg-[#f5f1e8] lg:hidden dark:border-[#374a42] dark:bg-[#1f2b26] dark:text-[#f2efe7] dark:hover:bg-[#26342e]"
              aria-label="Open operations sidebar"
              aria-expanded={isSidebarOpen}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[#1f2623] dark:text-[#f2efe7]">
                Operations Portal
                {currentNavItem ? ` / ${currentNavItem.label}` : ''}
              </p>
            </div>
            <Badge tone="brand" className="hidden shrink-0 whitespace-nowrap md:inline-flex">
              Staff View
            </Badge>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <ThemeToggle variant="lightbar" />
            <div className="hidden sm:block">
              <PortalSwitcher activePortal="operations" variant="lightbar" />
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="mx-auto w-full max-w-[82rem] flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
