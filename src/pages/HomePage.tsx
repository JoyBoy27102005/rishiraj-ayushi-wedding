import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { WEDDING_EVENTS } from '../data/eventsData';
import { SiteHeader } from '../components/layout/SiteHeader';
import { SiteFooter } from '../components/layout/SiteFooter';
import { PalaceHero } from '../components/sections/PalaceHero';
import { FamilyInvitation } from '../components/sections/FamilyInvitation';
import { CelebrationsOverview } from '../components/sections/CelebrationsOverview';
import { EventChapter } from '../components/sections/EventChapter';
import { VenueMapGuide } from '../components/sections/VenueMapGuide';
import { GalleryShowcase } from '../components/sections/GalleryShowcase';
import { RsvpSection } from '../components/sections/RsvpSection';

export function HomePage() {
  const [openingInProgress, setOpeningInProgress] = useState(false);
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const el = document.querySelector(hash);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash]);

  return (
    <div className="min-h-screen bg-[#240611] text-[#FFF8ED]">
      <a className="skip-link" href="#content">
        Skip to main content
      </a>

      <SiteHeader hiddenByOpening={openingInProgress} />

      <main id="content" inert={openingInProgress || undefined}>
        <PalaceHero onOpeningStateChange={setOpeningInProgress} />
        <FamilyInvitation />
        <CelebrationsOverview />
        {WEDDING_EVENTS.map((ev, idx) => (
          <EventChapter key={ev.id} event={ev} chapterNumber={idx + 1} />
        ))}
        <VenueMapGuide />
        <GalleryShowcase />
        <RsvpSection />
      </main>

      <SiteFooter />
    </div>
  );
}
