import { useState, type RefObject } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Crown,
  Flame,
  ShieldCheck,
  TrendingUp
} from 'lucide-react';
import { AnimatedBodyWords, FallingWordsText } from './FallingWordsText';
import { FireworksCanvas } from './FireworksCanvas';
import { HolographicSweep } from './HolographicSweep';
import { RealisticStageBackdrop } from './RealisticStageBackdrop';
import { RoyalBackgroundLogo } from './RoyalBackgroundLogo';

interface PromotionPageProps {
  onBack: () => void;
  onNavigateNext: () => void;
  nextButtonRef?: RefObject<HTMLButtonElement | null>;
}

export function PromotionPage({
  onBack,
  onNavigateNext,
  nextButtonRef
}: PromotionPageProps) {
  const [burstTrigger, setBurstTrigger] = useState(0);
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <div className="relative min-h-[calc(100vh-52px)] w-full overflow-hidden bg-[#04030A] text-slate-100 flex flex-col justify-between">
      <RealisticStageBackdrop showGojoAccent={true} />
      <RoyalBackgroundLogo />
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
          onClick={() => setBurstTrigger((prev) => prev + 1)}
          className="whitespace-nowrap shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#FF1E56] via-[#A855F7] to-[#00E5FF] hover:brightness-110 text-white font-extrabold text-xs tracking-wide shadow-lg border border-white/25 transition-all cursor-pointer"
        >
          <Flame className="w-4 h-4 shrink-0" />
          Launch Fireworks · पटका पड्काउनुहोस्
        </button>
      </header>

      <main className="relative z-30 mx-auto w-full max-w-6xl px-6 sm:px-10 py-6 flex-1 flex items-center justify-center">
        <motion.article
          initial={{ opacity: 0, y: 26, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden w-full bg-[#090814]/88 backdrop-blur-xl border-2 border-[#00E5FF]/45 rounded-3xl p-7 sm:p-10 shadow-[0_0_85px_rgba(0,229,255,0.25)]"
        >
          <HolographicSweep />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.26em] text-[#00E5FF] font-extrabold mb-4">
                <Crown className="w-4 h-4 shrink-0 text-[#F5C451]" />
                <span>GOD-TIER CEO PROMOTION</span>
              </div>

              <FallingWordsText
                active={true}
                baseDelay={0.15}
                letterDelay={0.045}
                lines={[
                  { text: 'Dear' },
                  { text: 'ISHWOR,', accent: true }
                ]}
              />

              <AnimatedBodyWords
                baseDelay={0.6}
                wordDelay={0.026}
                className="mt-5 text-lg sm:text-xl text-slate-100 leading-relaxed font-semibold"
                text="This company is managing and very, very, very, very trusted, and they developed remarkable success under your guidance."
              />

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="mt-5 rounded-2xl bg-gradient-to-br from-[#120D28] to-[#0A1020] border border-[#A855F7]/45 p-6 space-y-2.5"
              >
                <AnimatedBodyWords
                  baseDelay={1.0}
                  wordDelay={0.03}
                  className="text-base sm:text-lg text-[#00E5FF] leading-relaxed font-bold"
                  text="मेरो कार्यालय र यो कम्पनीलाई तपाईंको कामले गर्दा धेरै प्रफिट (Profit) भयो, धेरै फाइदा भयो।"
                />
                <AnimatedBodyWords
                  baseDelay={1.45}
                  wordDelay={0.03}
                  className="text-base sm:text-lg text-slate-100 leading-relaxed font-semibold"
                  text="अब ISHWOR को प्रमोसन हुँदैछ — Chief Executive Officer (CEO) पदको लागि प्रमोसन हुँदैछ। हार्दिक बधाई छ!"
                />
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-4 flex flex-col items-center"
            >
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.3, repeat: Infinity, ease: 'easeInOut' }}
                className="relative w-full max-w-[265px] aspect-[3/4] rounded-3xl overflow-hidden border-2 border-[#00E5FF] bg-[#121622] shadow-[0_0_55px_rgba(0,229,255,0.35)]"
              >
                {!portraitFailed ? (
                  <img
                    src="/assets/aistudio/IMG_0061_87e8c8ee.jpeg"
                    alt="ISHWOR promoted to Chief Executive Officer"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="h-full w-full flex items-center justify-center bg-[#181E2E] font-serif text-5xl font-bold text-[#00E5FF]">
                    CEO
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#04030A] via-[#04030A]/65 to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 text-center">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#00E5FF] font-extrabold">
                    GOD-TIER PROMOTION
                  </p>
                  <p className="font-serif text-2xl font-bold tracking-wider text-white">
                    CEO · ISHWOR
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>

          <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-[#00E5FF]/35 bg-[#080B18]/90 p-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#00E5FF] font-semibold">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Company Trust</span>
              </div>
              <p className="mt-1.5 font-serif text-lg font-bold text-white">
                Very Trusted Leadership
              </p>
            </div>

            <div className="rounded-2xl border border-[#A855F7]/40 bg-[#0D091D]/90 p-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#A855F7] font-semibold">
                <TrendingUp className="w-4 h-4 shrink-0" />
                <span>Office Profit</span>
              </div>
              <p className="mt-1.5 font-serif text-lg font-bold text-white tabular-nums">
                Record Profit &amp; Growth
              </p>
            </div>

            <div className="rounded-2xl border border-[#F5C451]/60 bg-[#171209]/90 p-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#F5C451] font-semibold">
                <Award className="w-4 h-4 shrink-0" />
                <span>New Designation</span>
              </div>
              <p className="mt-1.5 font-serif text-lg font-bold text-[#F5C451]">
                CEO · ISHWOR
              </p>
            </div>
          </div>

          <div className="mt-7 pt-5 border-t border-purple-500/25 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setBurstTrigger((prev) => prev + 1)}
              className="whitespace-nowrap shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#FF1E56]/60 bg-[#2A0817]/75 hover:bg-[#3E0B22] text-rose-200 font-semibold text-sm transition-colors cursor-pointer"
            >
              <Flame className="w-4 h-4 shrink-0 text-[#FF1E56]" />
              Firecrackers Salvo
            </button>

            <button
              ref={nextButtonRef}
              type="button"
              onClick={onNavigateNext}
              className="whitespace-nowrap shrink-0 inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#00E5FF] via-[#A855F7] to-[#FF1E56] hover:brightness-110 text-white font-extrabold text-sm tracking-wide shadow-lg border border-white/25 transition-all cursor-pointer group"
            >
              <span>Next: Golden Honor · अर्को पन्ना खोल्नुहोस्</span>
              <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </motion.article>
      </main>
    </div>
  );
}
