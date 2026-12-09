import { useState, type RefObject } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Crown,
  Flame,
  Heart,
  Sparkles,
  Trophy
} from 'lucide-react';
import { AnimatedBodyWords, FallingWordsText } from './FallingWordsText';
import { FireworksCanvas } from './FireworksCanvas';
import { HolographicSweep } from './HolographicSweep';
import { PetalShowerCanvas } from './PetalShowerCanvas';
import { RealisticStageBackdrop } from './RealisticStageBackdrop';
import { RoyalBackgroundLogo } from './RoyalBackgroundLogo';

interface TrophySpotlightPageProps {
  onBack: () => void;
  onNavigateNext: () => void;
  nextButtonRef?: RefObject<HTMLButtonElement | null>;
}

export function TrophySpotlightPage({
  onBack,
  onNavigateNext,
  nextButtonRef
}: TrophySpotlightPageProps) {
  const [burstTrigger, setBurstTrigger] = useState(0);
  const [heartBurst, setHeartBurst] = useState(0);
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <div className="relative min-h-[calc(100vh-52px)] w-full overflow-hidden bg-[#04030A] text-slate-100 flex flex-col justify-between">
      <RealisticStageBackdrop showGojoAccent={true} />
      <RoyalBackgroundLogo />
      <PetalShowerCanvas heartBurstTrigger={heartBurst} />
      <FireworksCanvas burstTrigger={burstTrigger} />

      <header className="relative z-30 mx-auto w-full max-w-6xl px-6 sm:px-10 pt-7 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="whitespace-nowrap shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#00E5FF]/40 bg-[#0A1324]/85 hover:bg-[#111F3A] text-xs font-semibold text-[#00E5FF] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Previous
        </button>

        <button
          type="button"
          onClick={() => {
            setHeartBurst((prev) => prev + 1);
            setBurstTrigger((prev) => prev + 1);
          }}
          className="whitespace-nowrap shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#FF1E56]/55 bg-[#2A0817]/75 hover:bg-[#3E0B22] text-xs font-semibold text-rose-200 transition-colors cursor-pointer"
        >
          <Heart className="w-3.5 h-3.5 fill-[#FF1E56] text-rose-300" />
          <Flame className="w-3.5 h-3.5 text-[#F5C451]" />
          Celebrate ISHWOR
        </button>
      </header>

      <main className="relative z-30 mx-auto w-full max-w-6xl px-6 sm:px-10 py-6 flex-1 flex items-center">
        <motion.section
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden w-full rounded-3xl border-2 border-[#A855F7]/65 bg-[#090814]/88 backdrop-blur-xl p-8 sm:p-11 shadow-[0_0_80px_rgba(168,85,247,0.28)]"
        >
          <HolographicSweep />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[#00E5FF] font-extrabold">
                <Trophy className="w-4 h-4 shrink-0 text-[#F5C451]" />
                <span>GOD-TIER GOLDEN TROPHY</span>
              </div>

              <FallingWordsText
                active={true}
                baseDelay={0.18}
                letterDelay={0.04}
                lines={[
                  { text: 'God-Tier Victory,' },
                  { text: 'ISHWOR CEO', accent: true }
                ]}
              />

              <AnimatedBodyWords
                baseDelay={0.8}
                wordDelay={0.03}
                className="text-lg text-slate-100 leading-relaxed font-semibold"
                text="कम्पनी र कार्यलयको अपार प्रगतिको शिखरमा पुग्न सफल ISHWOR लाई स्वर्ण ट्रफी तथा सर्वोच्च GOD-TIER सम्मान समर्पण गरिएको छ।"
              />

              <div className="grid grid-cols-2 gap-4">
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                  className="rounded-2xl border border-[#00E5FF]/45 bg-[#0B1022]/90 p-5 flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#00E5FF]/15 border border-[#00E5FF]/55 flex items-center justify-center shrink-0">
                    <Trophy className="w-6 h-6 text-[#00E5FF]" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Award</p>
                    <p className="font-serif text-lg font-bold text-white">God-Tier Leader</p>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2.6, delay: 0.35, repeat: Infinity, ease: 'easeInOut' }}
                  className="rounded-2xl border border-[#FF1E56]/50 bg-[#1B0A18]/90 p-5 flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#FF1E56]/15 border border-[#FF1E56]/55 flex items-center justify-center shrink-0">
                    <Crown className="w-6 h-6 text-[#F5C451]" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Title</p>
                    <p className="font-serif text-lg font-bold text-[#F5C451]">CEO · ISHWOR</p>
                  </div>
                </motion.div>
              </div>

              <div className="pt-2">
                <button
                  ref={nextButtonRef}
                  type="button"
                  onClick={onNavigateNext}
                  className="whitespace-nowrap shrink-0 inline-flex items-center gap-2.5 px-6 py-4 rounded-xl bg-gradient-to-r from-[#00E5FF] via-[#A855F7] to-[#FF1E56] hover:brightness-110 text-white font-extrabold text-sm tracking-wide shadow-[0_14px_35px_rgba(0,229,255,0.3)] border border-white/25 transition-all cursor-pointer group"
                >
                  <span>Open Original Certificate · ओरिजिनल सर्टिफिकेट हेर्नुहोस्</span>
                  <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center">
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                className="relative w-full max-w-[310px] aspect-[3/4] rounded-3xl overflow-hidden border-2 border-[#00E5FF] shadow-[0_0_65px_rgba(0,229,255,0.32)] bg-[#141925]"
              >
                {!portraitFailed ? (
                  <img
                    src="/assets/aistudio/IMG_0061_87e8c8ee.jpeg"
                    alt="ISHWOR Honor Spotlight Portrait"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="h-full w-full flex items-center justify-center bg-[#181E2E] font-serif text-4xl font-bold text-[#00E5FF]">
                    ISHWOR
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#04030A] to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#00E5FF] font-extrabold">
                      GOD CREATIVE HONOR
                    </p>
                    <p className="font-serif text-xl font-bold text-white">ISHWOR</p>
                  </div>
                  <Sparkles className="w-5 h-5 text-[#F5C451]" />
                </div>
              </motion.div>
            </div>
          </div>
        </motion.section>
      </main>
    </div>
  );
}
