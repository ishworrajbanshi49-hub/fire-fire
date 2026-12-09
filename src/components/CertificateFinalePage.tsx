import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  CheckCircle2,
  Flame,
  Heart,
  RotateCcw,
  ShieldCheck
} from 'lucide-react';
import { AnimatedBodyWords, FallingWordsText } from './FallingWordsText';
import { FireworksCanvas } from './FireworksCanvas';
import { HolographicSweep } from './HolographicSweep';
import { PetalShowerCanvas } from './PetalShowerCanvas';
import { RealisticStageBackdrop } from './RealisticStageBackdrop';
import { RoyalBackgroundLogo } from './RoyalBackgroundLogo';

interface CertificateFinalePageProps {
  onBack: () => void;
  onReplayAll: () => void;
}

export function CertificateFinalePage({
  onBack,
  onReplayAll
}: CertificateFinalePageProps) {
  const [burstTrigger, setBurstTrigger] = useState(1);
  const [heartBurst, setHeartBurst] = useState(1);
  const [portraitFailed, setPortraitFailed] = useState(false);

  const handleGrandCelebrate = () => {
    setBurstTrigger((prev) => prev + 1);
    setHeartBurst((prev) => prev + 1);
  };

  return (
    <div className="relative min-h-[calc(100vh-52px)] w-full overflow-hidden bg-[#04030A] text-slate-100 flex flex-col justify-between">
      <RealisticStageBackdrop showGojoAccent={true} />
      <RoyalBackgroundLogo subtle />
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

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleGrandCelebrate}
            className="whitespace-nowrap shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#FF1E56] via-[#A855F7] to-[#00E5FF] hover:brightness-110 text-white font-extrabold text-xs tracking-wide shadow-lg border border-white/25 transition-all cursor-pointer"
          >
            <Heart className="w-3.5 h-3.5 fill-white shrink-0" />
            <Flame className="w-3.5 h-3.5 shrink-0" />
            Hearts &amp; Fireworks · दिल र पटका
          </button>

          <button
            type="button"
            onClick={onReplayAll}
            className="whitespace-nowrap shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#F5C451]/60 bg-[#141008]/90 hover:bg-[#231B0B] text-xs font-semibold text-[#F5C451] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" />
            Replay Full Show
          </button>
        </div>
      </header>

      {/* Authentic Museum-Grade Original Executive CEO Certificate */}
      <main className="relative z-30 mx-auto w-full max-w-5xl px-4 sm:px-8 py-6 flex-1 flex items-center justify-center">
        <motion.section
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full rounded-3xl border-[3px] border-[#00E5FF] bg-gradient-to-br from-[#0F0B20]/95 via-[#080915]/96 to-[#180C18]/95 backdrop-blur-xl p-6 sm:p-11 shadow-[0_0_90px_rgba(0,229,255,0.28),0_32px_100px_rgba(0,0,0,0.92)] overflow-hidden"
        >
          <HolographicSweep />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-2xl border border-[#F5C451]/60"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-5 rounded-xl border border-dashed border-[#A855F7]/40"
          />

          {[
            'top-4 left-4 border-t-2 border-l-2 rounded-tl-xl',
            'top-4 right-4 border-t-2 border-r-2 rounded-tr-xl',
            'bottom-4 left-4 border-b-2 border-l-2 rounded-bl-xl',
            'bottom-4 right-4 border-b-2 border-r-2 rounded-br-xl'
          ].map((pos, idx) => (
            <div
              key={idx}
              aria-hidden="true"
              className={`pointer-events-none absolute h-8 w-8 border-[#F5C451] ${pos}`}
            />
          ))}

          {/* Top Official Royal Crest & Certificate Serial Header */}
          <div className="relative z-10 flex flex-col items-center text-center pb-6 border-b border-[#00E5FF]/25">
            <svg viewBox="0 0 120 84" className="w-20 h-14 mb-2" fill="none">
              <path
                d="M60 10 L96 24 V46 C96 64 78 74 60 80 C42 74 24 64 24 46 V24 L60 10 Z"
                stroke="#00E5FF"
                strokeWidth="2.4"
                fill="rgba(168,85,247,0.18)"
              />
              <path
                d="M42 36 L47 22 L56 31 L60 19 L64 31 L73 22 L78 36 Z"
                stroke="#F5C451"
                strokeWidth="1.8"
                fill="rgba(245,196,81,0.32)"
              />
              <text
                x="60"
                y="56"
                textAnchor="middle"
                fill="#F5C451"
                fontFamily="Playfair Display, Georgia, serif"
                fontSize="13"
                fontWeight="700"
                letterSpacing="2"
              >
                ISHWOR
              </text>
            </svg>

            <p className="text-[11px] uppercase tracking-[0.3em] text-[#00E5FF] font-extrabold">
              GOD-TIER ORIGINAL EXECUTIVE CERTIFICATE · TRUSTED AUTHORITY
            </p>
            <p className="mt-1 text-xs text-slate-300 tabular-nums">
              Certificate No: CERT-ISHWOR-TRUSTED-2026 · Issued: December 9, 2026
            </p>
          </div>

          <div className="relative z-10 mt-7 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 space-y-5">
              <FallingWordsText
                active={true}
                baseDelay={0.18}
                letterDelay={0.038}
                className="font-serif text-[clamp(1.9rem,4vw,3.2rem)] font-black leading-[1.15] text-white"
                lines={[
                  { text: 'Chief Executive Officer' },
                  { text: 'ISHWOR · GOD TIER', accent: true }
                ]}
              />

              <AnimatedBodyWords
                baseDelay={0.65}
                wordDelay={0.025}
                className="text-base sm:text-lg text-slate-100 leading-relaxed font-semibold"
                text="This original executive certificate hereby confers upon ISHWOR the highest office of Chief Executive Officer (CEO), recognizing unmatched trustworthiness, visionary management, and God-Tier company profit growth."
              />

              <AnimatedBodyWords
                baseDelay={1.15}
                wordDelay={0.028}
                className="text-sm sm:text-base text-[#FDE68A] leading-relaxed font-semibold"
                text="यो आधिकारिक प्रमाणपत्रमार्फत कार्यालय तथा कम्पनीलाई ऐतिहासिक नाफा र प्रगतिको शिखरमा पुर्‍याउनुभएकोमा ISHWOR लाई Chief Executive Officer (CEO) पदमा नियुक्त गरिएको प्रमाणित गरिन्छ।"
              />

              {/* Genuine Multi-Stroke Handmade Fountain-Pen Calligraphy Signatures */}
              <div className="pt-5 border-t border-[#00E5FF]/20 flex flex-wrap items-end justify-between gap-6">
                <div className="flex flex-wrap gap-8">
                  {/* Handmade Signature 1: Royal Blue Fountain Pen */}
                  <div className="space-y-1">
                    <svg
                      viewBox="0 0 210 78"
                      className="w-44 h-16 drop-shadow-[0_2px_10px_rgba(56,189,248,0.45)]"
                      fill="none"
                    >
                      {/* Primary thick pressure ink stroke */}
                      <motion.path
                        initial={{ pathLength: 0, opacity: 0.3 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 1.35, delay: 0.4, ease: 'easeOut' }}
                        d="M16 56 C12 36, 26 10, 44 12 C58 14, 46 34, 24 38 C38 38, 46 50, 52 54 C58 58, 66 26, 76 20 C72 34, 66 48, 70 52 C74 56, 86 36, 94 42 C100 46, 96 54, 104 50 C114 44, 122 26, 130 34 C136 40, 128 52, 138 48 C148 44, 158 22, 168 28 C176 32, 166 48, 178 44 C186 42, 194 34, 200 32"
                        stroke="#38BDF8"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      {/* Cross-bar / Pen lift flourish */}
                      <motion.path
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.5, delay: 1.4, ease: 'easeOut' }}
                        d="M66 36 C96 28, 132 24, 164 26"
                        stroke="#BAE6FD"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                      />
                      {/* Handwritten baseline loop & underline */}
                      <motion.path
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.6, delay: 1.65, ease: 'easeOut' }}
                        d="M14 66 Q102 54 196 62"
                        stroke="#F5C451"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                      <motion.circle
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 1.85 }}
                        cx="202"
                        cy="39"
                        r="1.8"
                        fill="#38BDF8"
                      />
                    </svg>
                    <div className="w-48 border-t border-slate-600 pt-1.5">
                      <p className="text-xs font-extrabold text-white tracking-wide">
                        R. K. Shrestha
                      </p>
                      <p className="text-[11px] font-semibold text-[#00E5FF]">
                        Chairman · Original Hand Signature
                      </p>
                    </div>
                  </div>

                  {/* Handmade Signature 2: Imperial Gold Calligraphy Pen */}
                  <div className="space-y-1">
                    <svg
                      viewBox="0 0 210 78"
                      className="w-44 h-16 drop-shadow-[0_2px_10px_rgba(245,196,81,0.45)]"
                      fill="none"
                    >
                      <motion.path
                        initial={{ pathLength: 0, opacity: 0.3 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 1.35, delay: 0.6, ease: 'easeOut' }}
                        d="M24 52 C10 42, 24 12, 48 14 C64 16, 48 32, 34 38 C22 44, 30 58, 48 54 C64 50, 74 22, 84 18 C78 36, 74 52, 82 52 C92 52, 102 32, 112 38 C118 42, 114 54, 126 46 C138 38, 146 18, 156 26 C164 32, 156 50, 168 44 C178 38, 186 24, 196 28"
                        stroke="#F5C451"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <motion.path
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.5, delay: 1.6, ease: 'easeOut' }}
                        d="M84 30 C112 24, 142 22, 178 22"
                        stroke="#FEF08A"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                      />
                      <motion.path
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.6, delay: 1.85, ease: 'easeOut' }}
                        d="M18 62 Q108 68 198 54"
                        stroke="#00E5FF"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="w-48 border-t border-slate-600 pt-1.5">
                      <p className="text-xs font-extrabold text-white tracking-wide">
                        S. Adhikari
                      </p>
                      <p className="text-[11px] font-semibold text-[#F5C451]">
                        Executive Director · Verified Ink Seal
                      </p>
                    </div>
                  </div>
                </div>

                <motion.div
                  initial={{ scale: 2.2, opacity: 0, rotate: -26 }}
                  animate={{ scale: 1, opacity: 1, rotate: -7 }}
                  transition={{
                    type: 'spring',
                    stiffness: 230,
                    damping: 15,
                    delay: 0.75
                  }}
                  className="inline-flex items-center gap-2.5 rounded-2xl border-2 border-[#00E5FF] bg-gradient-to-br from-[#190B2E] to-[#0B172A] px-4 py-2.5 shadow-[0_0_32px_rgba(0,229,255,0.45)]"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#F5C451] shrink-0" />
                  <div className="text-left">
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#00E5FF] font-extrabold">
                      VERIFIED TRUSTED
                    </p>
                    <p className="font-serif text-sm font-bold text-white">
                      CEO · ISHWOR
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>

            <div className="md:col-span-4 flex flex-col items-center">
              <div className="mb-2.5 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#00E5FF] font-extrabold">
                <ShieldCheck className="w-4 h-4" />
                <span>Official Portrait</span>
              </div>

              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                className="relative w-full max-w-[235px] aspect-[3/4] rounded-2xl overflow-hidden border-2 border-[#00E5FF] shadow-[0_0_55px_rgba(0,229,255,0.35)] bg-[#141925]"
              >
                {!portraitFailed ? (
                  <img
                    src="/assets/aistudio/IMG_0061_87e8c8ee.jpeg"
                    alt="Official CEO Certificate Portrait of ISHWOR"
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
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#04030A] to-transparent"
                />
                <p className="absolute bottom-3 left-3 right-3 text-center font-serif text-lg font-bold tracking-wider text-[#00E5FF]">
                  ISHWOR · CEO
                </p>
              </motion.div>
            </div>
          </div>
        </motion.section>
      </main>
    </div>
  );
}
