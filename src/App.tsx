import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Gift, Pause, Play, Timer } from 'lucide-react';
import { AutoClickDirector } from './components/AutoClickDirector';
import { CertificateFinalePage } from './components/CertificateFinalePage';
import { CurtainStagePage } from './components/CurtainStagePage';
import { EnvelopeTributePage } from './components/EnvelopeTributePage';
import { ErrorBoundary } from './components/ErrorBoundary';
import { GiftBoxIntroPage } from './components/GiftBoxIntroPage';
import { IshworExplosionPage } from './components/IshworExplosionPage';
import { LeadershipImpactPage } from './components/LeadershipImpactPage';
import { PromotionPage } from './components/PromotionPage';
import { TrophySpotlightPage } from './components/TrophySpotlightPage';

const TOTAL_PAGES = 6;

const CHAPTERS = [
  { page: 1, label: 'Curtain & Red Mail' },
  { page: 2, label: 'ISHWOR Tribute' },
  { page: 3, label: 'Profit & Trust' },
  { page: 4, label: 'CEO Promotion' },
  { page: 5, label: 'Golden Trophy' },
  { page: 6, label: 'Original Certificate' }
];

function CelebrationApp() {
  const [stage, setStage] = useState<'gift' | 'bomb' | 'show'>('gift');
  const [activePage, setActivePage] = useState(1);
  const [autoPlay, setAutoPlay] = useState(true);
  const [intervalSec, setIntervalSec] = useState<5 | 3>(5);
  const [remainingSec, setRemainingSec] = useState(5);

  const nextButtonRef = useRef<HTMLButtonElement | null>(null);

  const handleGiftOpened = useCallback(() => {
    setStage('bomb');
  }, []);

  const handleBombFinished = useCallback(() => {
    setStage('show');
    setActivePage(1);
    setAutoPlay(true);
    setRemainingSec(intervalSec);
  }, [intervalSec]);

  const handleReplayFromGift = useCallback(() => {
    setStage('gift');
    setActivePage(1);
    setAutoPlay(true);
  }, []);

  const handleAutoAdvance = useCallback(() => {
    setActivePage((prev) => (prev < TOTAL_PAGES ? prev + 1 : prev));
  }, []);

  // 5-second countdown starts after Gift Box & ISHWOR Bomb finish
  useEffect(() => {
    setRemainingSec(intervalSec);
    if (stage !== 'show' || !autoPlay || activePage >= TOTAL_PAGES) {
      return;
    }

    const tick = window.setInterval(() => {
      setRemainingSec((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);

    return () => window.clearInterval(tick);
  }, [stage, activePage, autoPlay, intervalSec]);

  if (stage === 'gift') {
    return <GiftBoxIntroPage onGiftOpened={handleGiftOpened} />;
  }

  if (stage === 'bomb') {
    return <IshworExplosionPage onExploded={handleBombFinished} />;
  }

  return (
    <div
      className="min-h-screen bg-black flex flex-col"
      style={{ perspective: '1600px' }}
    >
      {/* Visible Auto-Click Cursor that glides onto the target button / red mail seal */}
      <AutoClickDirector
        enabled={autoPlay}
        activePage={activePage}
        totalPages={TOTAL_PAGES}
        intervalSec={intervalSec}
        targetRef={nextButtonRef}
        onAutoAdvance={handleAutoAdvance}
      />

      {/* 3D Book-Page Flip Transitions */}
      <div className="flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          {activePage === 1 && (
            <motion.div
              key="page-1"
              initial={{ opacity: 0, rotateY: 16, x: 40 }}
              animate={{ opacity: 1, rotateY: 0, x: 0 }}
              exit={{ opacity: 0, rotateY: -22, x: -70 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'left center' }}
            >
              <CurtainStagePage
                nextButtonRef={nextButtonRef}
                onNavigateNext={() => setActivePage(2)}
              />
            </motion.div>
          )}

          {activePage === 2 && (
            <motion.div
              key="page-2"
              initial={{ opacity: 0, rotateY: 22, x: 70 }}
              animate={{ opacity: 1, rotateY: 0, x: 0 }}
              exit={{ opacity: 0, rotateY: -22, x: -70 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'left center' }}
            >
              <EnvelopeTributePage
                nextButtonRef={nextButtonRef}
                onBack={() => setActivePage(1)}
                onNavigateNext={() => setActivePage(3)}
              />
            </motion.div>
          )}

          {activePage === 3 && (
            <motion.div
              key="page-3"
              initial={{ opacity: 0, rotateY: 22, x: 70 }}
              animate={{ opacity: 1, rotateY: 0, x: 0 }}
              exit={{ opacity: 0, rotateY: -22, x: -70 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'left center' }}
            >
              <LeadershipImpactPage
                nextButtonRef={nextButtonRef}
                onBack={() => setActivePage(2)}
                onNavigateNext={() => setActivePage(4)}
              />
            </motion.div>
          )}

          {activePage === 4 && (
            <motion.div
              key="page-4"
              initial={{ opacity: 0, rotateY: 22, x: 70 }}
              animate={{ opacity: 1, rotateY: 0, x: 0 }}
              exit={{ opacity: 0, rotateY: -22, x: -70 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'left center' }}
            >
              <PromotionPage
                nextButtonRef={nextButtonRef}
                onBack={() => setActivePage(3)}
                onNavigateNext={() => setActivePage(5)}
              />
            </motion.div>
          )}

          {activePage === 5 && (
            <motion.div
              key="page-5"
              initial={{ opacity: 0, rotateY: 22, x: 70 }}
              animate={{ opacity: 1, rotateY: 0, x: 0 }}
              exit={{ opacity: 0, rotateY: -22, x: -70 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'left center' }}
            >
              <TrophySpotlightPage
                nextButtonRef={nextButtonRef}
                onBack={() => setActivePage(4)}
                onNavigateNext={() => setActivePage(6)}
              />
            </motion.div>
          )}

          {activePage === 6 && (
            <motion.div
              key="page-6"
              initial={{ opacity: 0, rotateY: 22, x: 70 }}
              animate={{ opacity: 1, rotateY: 0, x: 0 }}
              exit={{ opacity: 0, rotateY: -22, x: -70 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'left center' }}
            >
              <CertificateFinalePage
                onBack={() => setActivePage(5)}
                onReplayAll={handleReplayFromGift}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Persistent Chapter Navigation + Auto-Click Controls (No Page Numbers) */}
      <nav
        aria-label="Celebration Chapters"
        className="relative z-40 border-t border-purple-500/30 bg-[#04030A]/95 backdrop-blur-md px-4 py-2.5"
      >
        <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <button
              type="button"
              onClick={handleReplayFromGift}
              className="whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 py-1 text-xs font-bold text-[#FF1E56] hover:text-rose-300 transition-colors cursor-pointer"
              title="Back to Giant Surprise Gift Box"
            >
              <Gift className="w-3.5 h-3.5" />
              <span>Gift Box</span>
            </button>

            {CHAPTERS.map((chapter) => {
              const isActive = activePage === chapter.page;
              return (
                <button
                  key={chapter.page}
                  type="button"
                  onClick={() => setActivePage(chapter.page)}
                  className={`whitespace-nowrap shrink-0 inline-flex items-center py-1 text-xs font-semibold transition-colors cursor-pointer border-b-2 ${
                    isActive
                      ? 'text-[#00E5FF] border-[#00E5FF]'
                      : 'text-slate-400 hover:text-slate-200 border-transparent'
                  }`}
                >
                  <span>{chapter.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5">
            {autoPlay && activePage < TOTAL_PAGES && (
              <span className="text-[11px] font-bold text-[#00E5FF] tabular-nums">
                Auto-click in {remainingSec}s
              </span>
            )}

            <button
              type="button"
              onClick={() => setIntervalSec((prev) => (prev === 5 ? 3 : 5))}
              className="whitespace-nowrap shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-purple-500/40 bg-[#0E0A1E] text-[11px] font-semibold text-slate-200 hover:text-white cursor-pointer tabular-nums"
              title="Switch auto-flip interval between 5s and 3s"
            >
              <Timer className="w-3 h-3 text-[#00E5FF]" />
              {intervalSec}s
            </button>

            <button
              type="button"
              onClick={() => setAutoPlay((prev) => !prev)}
              className="whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[#00E5FF]/50 bg-[#071526] text-[11px] font-semibold text-[#00E5FF] hover:bg-[#0B223C] cursor-pointer"
            >
              {autoPlay ? (
                <>
                  <Pause className="w-3 h-3" />
                  Pause Auto
                </>
              ) : (
                <>
                  <Play className="w-3 h-3" />
                  Auto-Play
                </>
              )}
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <CelebrationApp />
    </ErrorBoundary>
  );
}
