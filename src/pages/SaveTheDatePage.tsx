import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Copy, Download, Film, MessageCircle, Share2 } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { SiteHeader } from '../components/layout/SiteHeader';
import { SiteFooter } from '../components/layout/SiteFooter';
import { FallingPetals, GoldenDustMotes } from '../components/decor/AmbientDecor';
import {
  AmbientLightGlow,
  MandalaMedallion,
  RoyalFiligreeDivider,
} from '../components/decor/RoyalMotifs';
import { CinematicReveal, ParallaxBackdrop } from '../components/motion/CinematicMotion';
import { generateSaveTheDateBlob } from '../utils/saveTheDateCard';

export function SaveTheDatePage() {
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const websiteUrl =
    typeof window !== 'undefined' ? window.location.origin : 'https://rishiraj-ayushi-wedding';

  const whatsappText = encodeURIComponent(
    `Save the Date! Join us for The Wedding Celebration of ${WEDDING_DATA.couple.groom} & ${WEDDING_DATA.couple.bride} — Two Hearts, One Forever. 12–14 February 2027 in Ahmedabad, Gujarat. Explore the invitation: ${websiteUrl}`
  );
  const whatsappUrl = `https://wa.me/?text=${whatsappText}`;
  const canWebShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const handleDownloadCard = async () => {
    if (downloading) return;
    setDownloading(true);
    setExportError(null);
    try {
      const blob = await generateSaveTheDateBlob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'rishiraj-ayushi-save-the-date.png';
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1500);
      setDownloaded(true);
      window.setTimeout(() => setDownloaded(false), 3500);
    } catch {
      setExportError('Unable to generate the Save-the-Date image in this browser.');
    } finally {
      setDownloading(false);
    }
  };

  const handleCopyLink = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(websiteUrl);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 3000);
        return;
      }
    } catch {
      // Fall through to execCommand fallback
    }

    try {
      const input = document.createElement('input');
      input.value = websiteUrl;
      input.setAttribute('readonly', '');
      input.style.position = 'fixed';
      input.style.opacity = '0';
      document.body.appendChild(input);
      input.select();
      const ok = document.execCommand('copy');
      input.remove();
      if (ok) {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 3000);
      }
    } catch {
      setCopied(false);
    }
  };

  const handleNativeShare = async () => {
    if (!canWebShare) return;
    try {
      await navigator.share({
        title: WEDDING_DATA.couple.title,
        text: `Save the Date — ${WEDDING_DATA.couple.groom} & ${WEDDING_DATA.couple.bride}, 12–14 February 2027 · Ahmedabad, Gujarat`,
        url: websiteUrl,
      });
    } catch {
      // User cancelled share sheet
    }
  };

  return (
    <div className="min-h-screen bg-[#15080D] text-[#FFF8ED]">
      <a className="skip-link" href="#save-the-date-content">
        Skip to Save the Date
      </a>

      <SiteHeader />

      <main
        id="save-the-date-content"
        className="relative isolate overflow-hidden bg-[#15080D] px-5 py-14 sm:px-8 sm:py-20 lg:py-24"
      >
        <ParallaxBackdrop
          src="/assets/backdrops/palace-hero-desktop.png"
          width={2720}
          height={1530}
          className="opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(21,8,13,0.86)_0%,rgba(36,6,17,0.72)_50%,rgba(21,8,13,0.92)_100%)]"
        />

        <AmbientLightGlow />
        <GoldenDustMotes />
        <FallingPetals />

        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(19rem,27rem)_1fr] lg:gap-16">
          {/* Portrait Save-the-Date Card Preview */}
          <CinematicReveal className="mx-auto w-full max-w-[24rem] sm:max-w-[26rem]">
            <article
              aria-label="Save the Date card preview"
              className="foil-frame relative aspect-[9/16] overflow-hidden bg-[#15080D] p-7 text-center shadow-[0_28px_60px_-15px_rgba(0,0,0,0.8)] sm:p-9"
            >
              <img
                src="/assets/backdrops/palace-hero-mobile.png"
                width={1530}
                height={2720}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(20,5,11,0.7)_0%,rgba(20,5,11,0.42)_38%,rgba(20,5,11,0.58)_68%,rgba(20,5,11,0.9)_100%)]"
              />

              {/* 4-Corner Floral Garlands */}
              <img
                src="/assets/decor/hf-01-floral-corner.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute top-2 left-2 h-16 w-16 object-contain sm:h-20 sm:w-20"
              />
              <img
                src="/assets/decor/hf-01-floral-corner.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute top-2 right-2 h-16 w-16 -scale-x-100 object-contain sm:h-20 sm:w-20"
              />
              <img
                src="/assets/decor/hf-01-floral-corner.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2 left-2 h-16 w-16 -scale-y-100 object-contain sm:h-20 sm:w-20"
              />
              <img
                src="/assets/decor/hf-01-floral-corner.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute right-2 bottom-2 h-16 w-16 -scale-100 object-contain sm:h-20 sm:w-20"
              />

              <MandalaMedallion className="absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 text-[#D6B477]/[0.12]" />

              <div className="relative z-10 flex h-full flex-col items-center justify-center space-y-4">
                {/* R&A Monogram */}
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-[#D6B477]/80 bg-[#240611]/85 shadow-[0_0_20px_rgba(214,180,119,0.28)]">
                  <span className="font-serif-editorial text-xl tracking-tight text-[#FFF8ED]">
                    {WEDDING_DATA.couple.monogramLeft}
                    <span className="mx-0.5 italic text-[#D6B477]">&amp;</span>
                    {WEDDING_DATA.couple.monogramRight}
                  </span>
                </div>

                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D6B477]">
                  The Wedding Celebration
                </p>

                <div className="font-serif-editorial leading-[0.9] text-[#FFF8ED]">
                  <span className="block text-5xl font-normal sm:text-6xl">
                    {WEDDING_DATA.couple.groom}
                  </span>
                  <span className="my-1 block text-3xl italic text-[#D6B477]">&amp;</span>
                  <span className="block text-5xl font-normal sm:text-6xl">
                    {WEDDING_DATA.couple.bride}
                  </span>
                </div>

                <p className="font-serif-editorial text-xl italic text-[#EED4A4] sm:text-2xl">
                  Two Hearts, One Forever.
                </p>

                <RoyalFiligreeDivider />

                <div className="space-y-1">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D6B477]">
                    Save the Date
                  </p>
                  <p className="font-serif-editorial text-2xl font-medium text-[#FFF8ED]">
                    12–14 February 2027
                  </p>
                  <p className="text-xs tracking-wide text-[#F7EBD9]/90">Ahmedabad, Gujarat</p>
                </div>
              </div>
            </article>
          </CinematicReveal>

          {/* Actions & Sharing Panel */}
          <CinematicReveal delay={0.1} className="mx-auto max-w-xl space-y-6 text-center lg:mx-0 lg:text-left">
            <p className="eyebrow text-[#D6B477]">The Wedding Celebration</p>

            <h1 className="font-serif-editorial text-4xl font-normal leading-tight tracking-tight text-[#FFF8ED] sm:text-6xl">
              Save the Date
            </h1>

            <p className="font-serif-editorial text-2xl italic text-[#EED4A4] sm:text-3xl">
              Two Hearts, One Forever.
            </p>

            <RoyalFiligreeDivider className="lg:!justify-start" />

            <p className="text-base leading-relaxed text-[#F7EBD9]/90 sm:text-lg">
              Download our portrait Save-the-Date keepsake card (1080×1920) to share with family
              and friends on WhatsApp, or explore the full wedding weekend invitation.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2 lg:justify-start">
              <button
                type="button"
                onClick={() => void handleDownloadCard()}
                disabled={downloading}
                className="btn-gold cursor-pointer disabled:opacity-70"
              >
                {downloaded ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Card Downloaded
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" aria-hidden="true" />
                    {downloading ? 'Preparing Card…' : 'Download Image'}
                  </>
                )}
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-burgundy"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Share on WhatsApp
              </a>

              <button
                type="button"
                onClick={() => void handleCopyLink()}
                className="btn-ghost-gold cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#EED4A4]" aria-hidden="true" />
                    Link Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    Copy Website Link
                  </>
                )}
              </button>

              {canWebShare && (
                <button
                  type="button"
                  onClick={() => void handleNativeShare()}
                  className="btn-ghost-gold cursor-pointer"
                >
                  <Share2 className="h-4 w-4" aria-hidden="true" />
                  Share
                </button>
              )}
            </div>

            {exportError && (
              <p role="alert" className="text-xs text-[#F3C4A0]">
                {exportError}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-center gap-3 border-t border-[#D6B477]/30 pt-6 lg:justify-start">
              <a
                href="/assets/film/rishiraj-ayushi-wedding-film-vertical.mp4"
                download="rishiraj-ayushi-wedding-film-1080x1920.mp4"
                className="btn-gold"
              >
                <Film className="h-4 w-4" aria-hidden="true" />
                Download Wedding Film (MP4)
              </a>
              <Link to="/" className="btn-ghost-gold">
                Explore Wedding Website
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </CinematicReveal>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
