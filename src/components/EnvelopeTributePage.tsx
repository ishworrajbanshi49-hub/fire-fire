import { useState, type RefObject } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Heart, MailOpen, Sparkles, Star, Zap } from 'lucide-react';
import { AnimatedBodyWords, FallingWordsText } from './FallingWordsText';
import { HolographicSweep } from './HolographicSweep';
import { PetalShowerCanvas } from './PetalShowerCanvas';
import { RealisticStageBackdrop } from './RealisticStageBackdrop';
import { RoyalBackgroundLogo } from './RoyalBackgroundLogo';

interface EnvelopeTributePageProps {
  onBack: () => void;
  onNavigateNext: () => void;
  nextButtonRef?: RefObject<HTMLButtonElement | null>;
}

export function EnvelopeTributePage({
  onBack,
  onNavigateNext,
  nextButtonRef
}: EnvelopeTributePageProps) {
  const [heartBurst, setHeartBurst] = useState(1);
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <div className="relative min-h-[calc(100vh-52px)] w-full overflow-hidden bg-[#04030A] text-slate-100 flex flex-col justify-between">
      <RealisticStageBackdrop showGojoAccent={true} />
      <RoyalBackgroundLogo />
      <PetalShowerCanvas heartBurstTrigger={heartBurst} />

      <header className="relative z-20 mx-auto w-full max-w-6xl px-6 sm:px-10 pt-7 flex flex-wrap items-center justify-between gap-4">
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
          onClick={() => setHeartBurst((prev) => prev + 1)}
          className="whitespace-nowrap shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#FF1E56]/55 bg-[#2A0817]/75 hover:bg-[#3E0B22] text-xs font-semibold text-rose-200 transition-colors cursor-pointer"
        >
          <Heart className="w-3.5 h-3.5 fill-[#FF1E56] text-rose-300" />
          Shower Hearts · दिल बर्साउनुहोस्
        </button>
      </header>

      <main className="relative z-20 mx-auto w-full max-w-6xl px-6 sm:px-10 py-6 flex-1 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -45, scale: 0.94 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <div className="relative w-full max-w-[330px]">
              <motion.div
                animate={{ y: [0, -10, 0], rotate: [-6, 6, -6] }}
                transition={{ duration: 3.0, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -left-4 z-20 rounded-2xl bg-[#FF1E56] border-2 border-[#00E5FF] p-2.5 shadow-[0_0_24px_rgba(255,30,86,0.75)]"
              >
                <Heart className="w-5 h-5 fill-white text-white" />
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0], rotate: [5, -5, 5] }}
                transition={{ duration: 3.4, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-3 -right-3 z-20 rounded-2xl bg-[#130C24] border-2 border-[#A855F7] p-2.5 shadow-[0_0_24px_rgba(168,85,247,0.7)]"
              >
                <Star className="w-5 h-5 fill-[#F5C451] text-[#F5C451]" />
              </motion.div>

              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-3xl border-2 border-[#00E5FF] bg-[#0B0917] shadow-[0_0_55px_rgba(0,229,255,0.28)]">
                {!portraitFailed ? (
                  <img
                    src="/assets/aistudio/IMG_0061_87e8c8ee.jpeg"
                    alt="Portrait of ISHWOR"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="h-full w-full flex items-center justify-center bg-[#181E2E] font-serif text-5xl font-bold text-[#00E5FF]">
                    ISHWOR
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#04030A] via-[#04030A]/60 to-transparent"
                />
                <div className="absolute bottom-4 left-5 right-5">
                  <p className="text-xs uppercase tracking-[0.24em] text-[#00E5FF] font-extrabold">
                    GOD-TIER HONOR
                  </p>
                  <p className="font-serif text-3xl font-bold tracking-wider text-white">
                    ISHWOR
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.section
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden lg:col-span-7 bg-[#090814]/90 backdrop-blur-xl border border-[#A855F7]/55 rounded-3xl p-8 sm:p-11 shadow-[0_0_70px_rgba(168,85,247,0.25)] space-y-6"
          >
            <HolographicSweep />
            <div className="flex items-center gap-3.5">
              <motion.div
                initial={{ scale: 0.5, rotate: -15 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.25 }}
                className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FF1E56] to-[#A855F7] border border-[#00E5FF] flex items-center justify-center shrink-0 shadow-lg"
              >
                <MailOpen className="w-6 h-6 text-white" />
              </motion.div>
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-[#00E5FF] font-extrabold flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5" />
                  <span>GOD CREATIVE TRIBUTE</span>
                </p>
                <p className="text-sm font-semibold text-slate-300">
                  Dedicated Exclusively to ISHWOR
                </p>
              </div>
            </div>

            <FallingWordsText
              active={true}
              baseDelay={0.2}
              letterDelay={0.042}
              lines={[
                { text: 'God-Tier Respect,' },
                { text: 'ISHWOR', accent: true }
              ]}
            />

            <AnimatedBodyWords
              baseDelay={0.65}
              wordDelay={0.028}
              className="text-lg text-slate-100 leading-relaxed font-semibold"
              text="ISHWOR, your fearless spirit, glowing charisma, and unstoppable leadership have powered our company into a legendary God-Tier era."
            />

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="rounded-2xl border border-[#00E5FF]/40 bg-gradient-to-br from-[#120D28] to-[#0A0F1F] p-6 space-y-2.5"
            >
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#F5C451] font-bold">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>GOD-LEVEL सम्मान — ISHWOR</span>
              </div>
              <AnimatedBodyWords
                baseDelay={1.05}
                wordDelay={0.03}
                className="text-base sm:text-lg text-slate-100 leading-relaxed font-semibold"
                text="तपाईंको मिहिनेत र विश्वासले गर्दा आज यो कम्पनी र कार्यालय अत्यन्त बलियो र सफल बनेको छ। अर्को पन्नामा तपाईंको ऐतिहासिक उपलब्धि खुल्दैछ!"
              />
            </motion.div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                ref={nextButtonRef}
                type="button"
                onClick={onNavigateNext}
                className="whitespace-nowrap shrink-0 inline-flex items-center gap-2.5 px-6 py-4 rounded-xl bg-gradient-to-r from-[#00E5FF] via-[#A855F7] to-[#FF1E56] hover:brightness-110 text-white font-extrabold text-sm tracking-wide shadow-[0_14px_35px_rgba(0,229,255,0.3)] border border-white/25 transition-all cursor-pointer group"
              >
                <span>Next Page · अर्को पन्ना खोल्नुहोस्</span>
                <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </motion.section>
        </div>
      </main>
    </div>
  );
}
