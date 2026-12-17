import { Link } from 'react-router-dom';
import { WEDDING_DATA } from '../../data/weddingData';
import { RoyalFiligreeDivider } from '../decor/RoyalMotifs';
import { CinematicReveal } from '../motion/CinematicMotion';

export function SiteFooter() {
  return (
    <footer className="surface-burgundy-brocade relative border-t border-[#D6B477]/45 py-10 text-center text-[#FFF8ED]">
      <CinematicReveal y={12} className="mx-auto max-w-5xl space-y-3 px-5">
        <RoyalFiligreeDivider />
        <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
          <Link
            to="/#top"
            className="font-serif-editorial inline-flex min-h-[44px] items-center text-lg tracking-wide text-[#FFF8ED] transition hover:text-[#EED4A4]"
          >
            {WEDDING_DATA.couple.groom} &amp; {WEDDING_DATA.couple.bride}
          </Link>
          <span aria-hidden="true" className="text-[#D6B477]">
            ✧
          </span>
          <span className="text-xs uppercase tracking-widest text-[#F7EBD9]/90">
            {WEDDING_DATA.dateTime.footerLabel} · Ahmedabad
          </span>
          <span aria-hidden="true" className="text-[#D6B477]">
            ✧
          </span>
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-4 text-xs uppercase tracking-[0.14em]">
            <Link to="/invitation" className="text-[#EED4A4] transition hover:text-[#FFF8ED]">
              Wedding Invitation
            </Link>
            <Link to="/guest-guide" className="text-[#EED4A4] transition hover:text-[#FFF8ED]">
              Guest Guide
            </Link>
            <Link to="/engagement" className="text-[#EED4A4] transition hover:text-[#FFF8ED]">
              Engagement
            </Link>
          </nav>
        </div>
      </CinematicReveal>
    </footer>
  );
}
