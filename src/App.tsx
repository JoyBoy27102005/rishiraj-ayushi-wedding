import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MusicProvider } from './components/layout/MusicController';
import { HomePage } from './pages/HomePage';

const EngagementPage = lazy(() =>
  import('./pages/EngagementPage').then((m) => ({ default: m.EngagementPage }))
);

const HeroPreviewPage = lazy(() =>
  import('./pages/HeroPreviewPage').then((m) => ({ default: m.HeroPreviewPage }))
);

const GuestGuidePage = lazy(() =>
  import('./pages/GuestGuidePage').then((m) => ({ default: m.GuestGuidePage }))
);

const SaveTheDatePage = lazy(() =>
  import('./pages/SaveTheDatePage').then((m) => ({ default: m.SaveTheDatePage }))
);

const WeddingFilmPage = lazy(() =>
  import('./pages/WeddingFilmPage').then((m) => ({ default: m.WeddingFilmPage }))
);

const UnifiedInvitationPage = lazy(() =>
  import('./pages/UnifiedInvitationPage').then((m) => ({ default: m.UnifiedInvitationPage }))
);

export default function App() {
  return (
    <MusicProvider>
      <BrowserRouter>
        <Suspense fallback={<div className="min-h-screen bg-[#15080D]" />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/preview-hero" element={<HeroPreviewPage />} />
            <Route path="/guest-guide" element={<GuestGuidePage />} />
            <Route path="/save-the-date" element={<SaveTheDatePage />} />
            <Route path="/wedding-film" element={<WeddingFilmPage />} />
            <Route path="/invitation" element={<UnifiedInvitationPage />} />
            <Route path="/engagement" element={<EngagementPage />} />
            <Route path="/engagement/*" element={<EngagementPage />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </MusicProvider>
  );
}
