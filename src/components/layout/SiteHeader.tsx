import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { WEDDING_DATA } from '../../data/weddingData';
import { MusicController } from './MusicController';

interface SiteHeaderProps {
  hiddenByOpening?: boolean;
}

interface NavItem {
  label: string;
  href: string;
  isRoute?: boolean;
}

export function SiteHeader({ hiddenByOpening = false }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const isEngagementPage = pathname.startsWith('/engagement');
  const isGuestGuidePage = pathname.startsWith('/guest-guide');
  const isSaveTheDatePage = pathname.startsWith('/save-the-date');
  const isInvitationPage = pathname.startsWith('/invitation');

  const navLinks: NavItem[] = isEngagementPage
    ? [
        { label: 'Home', href: '/#photo-gallery', isRoute: true },
        { label: 'Wedding Invitation', href: '/invitation', isRoute: true },
        { label: 'Guest Guide', href: '/guest-guide', isRoute: true },
        { label: 'RSVP', href: '/#rsvp', isRoute: true },
      ]
    : isGuestGuidePage
      ? [
          { label: 'Home', href: '/', isRoute: true },
          { label: 'Wedding Invitation', href: '/invitation', isRoute: true },
          { label: 'Schedule', href: '#guide-events' },
          { label: 'Venues', href: '#guide-venues' },
          { label: 'Engagement', href: '/engagement', isRoute: true },
        ]
      : isInvitationPage
        ? [
            { label: 'Home', href: '/', isRoute: true },
            { label: 'Film', href: '#invitation-film' },
            { label: 'Itinerary', href: '#invitation-itinerary' },
            { label: 'Venues', href: '#invitation-venues' },
            { label: 'RSVP & PDF', href: '#invitation-rsvp' },
          ]
        : isSaveTheDatePage
          ? [
              { label: 'Home', href: '/', isRoute: true },
              { label: 'Wedding Invitation', href: '/invitation', isRoute: true },
              { label: 'Guest Guide', href: '/guest-guide', isRoute: true },
              { label: 'Engagement', href: '/engagement', isRoute: true },
            ]
          : [
              { label: 'Celebrations', href: '#celebrations' },
              { label: 'Venues', href: '#venues' },
              { label: 'Gallery', href: '#photo-gallery' },
              { label: 'Wedding Invitation', href: '/invitation', isRoute: true },
              { label: 'Guest Guide', href: '/guest-guide', isRoute: true },
              { label: 'RSVP', href: '#rsvp' },
            ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#D6B477]/35 bg-[#240611]/95 text-[#FFF8ED] backdrop-blur-md">
      <div className="mx-auto flex min-h-[var(--header-height)] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <Link
          to={isEngagementPage ? '/#photo-gallery' : '/#top'}
          aria-label="Rishiraj and Ayushi, invitation home"
          onClick={() => setMobileOpen(false)}
          className="font-serif-editorial inline-flex min-h-[44px] min-w-[44px] items-center gap-1 text-2xl tracking-tight text-[#FFF8ED] no-underline"
        >
          <span>{WEDDING_DATA.couple.monogramLeft}</span>
          <span className="italic text-[0.72em] text-[#D6B477]">&amp;</span>
          <span>{WEDDING_DATA.couple.monogramRight}</span>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Invitation navigation"
          inert={hiddenByOpening || undefined}
          className={`hidden items-center gap-7 md:flex ${hiddenByOpening ? 'invisible' : ''}`}
        >
          {navLinks.map((item) =>
            item.isRoute ? (
              <Link
                key={item.label}
                to={item.href}
                className="relative inline-flex min-h-[44px] items-center text-xs font-semibold uppercase tracking-[0.16em] text-[#FFF8ED]/90 transition hover:text-[#EED4A4]"
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.label}
                href={item.href}
                className="relative inline-flex min-h-[44px] items-center text-xs font-semibold uppercase tracking-[0.16em] text-[#FFF8ED]/90 transition hover:text-[#EED4A4]"
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        <div className="flex items-center gap-2.5">
          <MusicController />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm border border-[#D6B477]/40 text-[#FFF8ED] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-t border-[#D6B477]/25 bg-[#240611] md:hidden"
          >
            <div className="flex flex-col px-6 py-4">
              {navLinks.map((item) =>
                item.isRoute ? (
                  <Link
                    key={item.label}
                    to={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex min-h-[44px] items-center border-b border-[#D6B477]/15 text-sm font-medium uppercase tracking-[0.15em] text-[#FFF8ED] last:border-b-0"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex min-h-[44px] items-center border-b border-[#D6B477]/15 text-sm font-medium uppercase tracking-[0.15em] text-[#FFF8ED] last:border-b-0"
                  >
                    {item.label}
                  </a>
                )
              )}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
