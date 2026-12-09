import { useEffect, useState, type RefObject } from 'react';
import { motion } from 'motion/react';
import { Heart, MailOpen, RotateCcw, Zap } from 'lucide-react';
import { AnimatedBodyWords, FallingWordsText } from './FallingWordsText';
import { HolographicSweep } from './HolographicSweep';
import { PetalShowerCanvas } from './PetalShowerCanvas';
import { RealisticStageBackdrop } from './RealisticStageBackdrop';
import { RoyalBackgroundLogo } from './RoyalBackgroundLogo';

interface CurtainStagePageProps {
  onNavigateNext: () => void;
  nextButtonRef?: RefObject<HTMLButtonElement | null>;
}

const FLOATING_HEARTS = [
  { id: 1, left: '8%', delay: 0, duration: 5.2, size: 18 },
  { id: 2, left: '21%', delay: 1.2, duration: 5.8, size: 15 },
  { id: 3, left: '78%', delay: 0.6, duration: 5.4, size: 20 },
  { id: 4, left: '90%', delay: 1.8, duration: 4.8, size: 16 },
  { id: 5, left: '52%', delay: 0.9, duration: 6.1, size: 16 }
];

export function CurtainStagePage({
  onNavigateNext,
  nextButtonRef
}: CurtainStagePageProps) {
  const [curtainsOpen, setCurtainsOpen] = useState(false);
  const [replayCount, setReplayCount] = useState(0);
  const [heartBurst, setHeartBurst] = useState(0);
  const [dollImageFailed, setDollImageFailed] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [openingMail, setOpeningMail] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setCurtainsOpen(true);
    }, 240);
    return () => window.clearTimeout(timer);
  }, [replayCount]);

  const handleReplayCurtains = () => {
    setCurtainsOpen(false);
    window.setTimeout(() => {
      setReplayCount((prev) => prev + 1);
    }, 420);
  };

  const handleClickRedMail = () => {
    if (openingMail) return;
    setOpeningMail(true);
    setHeartBurst((prev) => prev + 1);
    window.setTimeout(() => {
      onNavigateNext();
    }, 360);
  };

  return (
    <div className="relative min-h-[calc(100vh-52px)] w-full overflow-hidden bg-[#04030A] text-slate-100 flex flex-col justify-between">
      <RealisticStageBackdrop showGojoAccent={true} />
      <RoyalBackgroundLogo />
      <PetalShowerCanvas heartBurstTrigger={heartBurst} />

      {/* Cute floating vector hearts rising smoothly */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
        {FLOATING_HEARTS.map((h) => (
          <motion.div
            key={h.id}
            initial={{ y: '105vh', opacity: 0, scale: 0.7 }}
            animate={{
              y: ['105vh', '-12vh'],
              opacity: [0, 0.85, 0.85, 0],
              x: [0, 18, -16, 10],
              scale: [0.8, 1.15, 0.95, 1.05]
            }}
            transition={{
              duration: h.duration,
              delay: h.delay,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            style={{ left: h.left }}
            className="absolute bottom-0 text-rose-500/80"
          >
            <Heart
              style={{ width: h.size, height: h.size }}
              className="fill-[#FF1E56] text-rose-300 drop-shadow-[0_0_12px_rgba(255,30,86,0.7)]"
            />
          </motion.div>
        ))}
      </div>

      {/* Theatrical top curtain rod & valance */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 right-0 z-40 h-5 bg-gradient-to-b from-[#240318] via-[#6b0c34] to-transparent border-b border-[#00E5FF]/45 shadow-lg"
      />

      {/* Left Window Curtain */}
      <div
        aria-hidden="true"
        className="curtain-pleats-left pointer-events-none fixed inset-y-0 left-0 w-1/2 z-30 border-r-4 border-[#F5C451]/85 transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          transform: curtainsOpen ? 'translateX(-92%)' : 'translateX(0%)'
        }}
      >
        <div className="absolute inset-y-0 right-1.5 w-1 bg-gradient-to-b from-[#00E5FF]/70 via-[#F5C451]/85 to-[#A855F7]/60" />
      </div>

      {/* Right Window Curtain */}
      <div
        aria-hidden="true"
        className="curtain-pleats-right pointer-events-none fixed inset-y-0 right-0 w-1/2 z-30 border-l-4 border-[#F5C451]/85 transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          transform: curtainsOpen ? 'translateX(92%)' : 'translateX(0%)'
        }}
      >
        <div className="absolute inset-y-0 left-1.5 w-1 bg-gradient-to-b from-[#00E5FF]/70 via-[#F5C451]/85 to-[#A855F7]/60" />
      </div>

      {/* Top quiet utility bar */}
      <header className="relative z-20 mx-auto w-full max-w-6xl px-6 sm:px-10 pt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.22em] text-[#00E5FF] font-extrabold">
          <Zap className="w-4 h-4 shrink-0 text-[#00E5FF]" />
          <span>GOD-TIER ANIME CURTAIN</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setHeartBurst((prev) => prev + 1)}
            className="whitespace-nowrap shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#FF1E56]/50 bg-[#2A0817]/70 hover:bg-[#3E0B22] text-xs font-semibold text-rose-200 transition-colors cursor-pointer"
          >
            <Heart className="w-3.5 h-3.5 fill-[#FF1E56] text-rose-300" />
            Send Hearts
          </button>

          <button
            type="button"
            onClick={handleReplayCurtains}
            className="whitespace-nowrap shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#00E5FF]/40 bg-[#0A1324]/85 hover:bg-[#111F3A] text-xs font-semibold text-[#00E5FF] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Replay Curtain
          </button>
        </div>
      </header>

      {/* Main Stage Centerpiece + Side-gliding Doll with Red Mail Seal */}
      <main className="relative z-20 mx-auto w-full max-w-6xl px-6 sm:px-10 py-6 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Centerpiece Tribute */}
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            animate={curtainsOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden lg:col-span-7 bg-[#090814]/88 backdrop-blur-xl border border-[#00E5FF]/40 rounded-3xl p-7 sm:p-10 shadow-[0_0_65px_rgba(0,229,255,0.18),0_25px_75px_rgba(0,0,0,0.8)]"
          >
            <HolographicSweep />
            <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-6 pb-5 border-b border-purple-500/25">
              <motion.div
                initial={{ scale: 0.82, opacity: 0 }}
                animate={curtainsOpen ? { scale: 1, opacity: 1 } : { scale: 0.82, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 18, delay: 0.45 }}
                className="relative w-20 h-24 sm:w-24 sm:h-28 shrink-0 rounded-2xl overflow-hidden border-2 border-[#00E5FF] shadow-[0_0_28px_rgba(0,229,255,0.35)] bg-[#141925]"
              >
                {!portraitFailed ? (
                  <img
                    src="/assets/aistudio/IMG_0061_87e8c8ee.jpeg"
                    alt="Ishwor Rajbanshi smiling portrait"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="h-full w-full flex items-center justify-center bg-[#181E2E] font-serif text-2xl font-bold text-[#00E5FF]">
                    IR
                  </div>
                )}
              </motion.div>

              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-[#00E5FF] font-extrabold">
                  GOD-TIER · GOD CREATIVE
                </p>
                <p className="mt-1 text-base font-bold text-[#F5C451]">
                  Ishwor Rajbanshi
                </p>
                <p className="mt-1 text-sm text-slate-300 leading-relaxed">
                  हरेक अक्षर र दिल (Heart) तपाईंको सम्मानमा माथिबाट झर्दैछ।
                </p>
              </div>
            </div>

            <FallingWordsText
              key={`falling-${replayCount}`}
              active={curtainsOpen}
              baseDelay={0.4}
              letterDelay={0.038}
              lines={[
                { text: 'Thank you so much,' },
                { text: 'Ishwor Rajbanshi.', accent: true }
              ]}
            />

            <AnimatedBodyWords
              baseDelay={1.35}
              wordDelay={0.032}
              className="mt-5 text-base text-slate-100 leading-relaxed max-w-xl font-semibold"
              text="साइडबाट आइरहेकी गुडियाको हातको रातो मेल सिलमा क्लिक गर्ने बित्तिकै (वा ५ सेकेन्डमा स्वतः क्लिक भई) अर्को पन्ना खुल्नेछ।"
            />
          </motion.section>

          {/* Side-gliding Celebratory Girl Doll with Interactive RED Mail Seal */}
          <motion.aside
            initial={{ x: -340, opacity: 0 }}
            animate={curtainsOpen ? { x: 0, opacity: 1 } : { x: -340, opacity: 0 }}
            transition={{ duration: 0.95, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              className="relative bg-gradient-to-b from-[#17122B] to-[#0A0814] border-2 border-[#A855F7]/70 rounded-3xl p-5 shadow-[0_0_55px_rgba(168,85,247,0.3)]"
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#12151F] border border-[#00E5FF]/40">
                {!dollImageFailed ? (
                  <img
                    src="/src/assets/images/celebration_doll_envoy_1796820680148.jpg"
                    alt="Celebratory girl doll holding a golden envelope with a red mail seal"
                    referrerPolicy="no-referrer"
                    onError={() => setDollImageFailed(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="h-full w-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#2b0912] via-[#131722] to-[#090b10]">
                    <MailOpen className="w-16 h-16 text-rose-500 mb-3" />
                    <p className="font-serif text-lg text-[#F5C451]">Special Mail Envoy</p>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#080714]/90 to-transparent"
                />

                {/* EXACT Interactive RED Mail Seal Hotspot */}
                <motion.button
                  ref={nextButtonRef}
                  type="button"
                  onClick={handleClickRedMail}
                  aria-label="Click the red mail seal on the envelope to open Page 2"
                  animate={
                    openingMail
                      ? { scale: [1, 1.45, 0.9], opacity: [1, 1, 0] }
                      : { scale: [1, 1.12, 1] }
                  }
                  transition={{
                    duration: openingMail ? 0.35 : 1.7,
                    repeat: openingMail ? 0 : Infinity,
                    ease: 'easeInOut'
                  }}
                  className="absolute left-[25%] top-[43%] -translate-x-1/2 -translate-y-1/2 z-20 group cursor-pointer focus:outline-none"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -inset-3 rounded-full bg-[#FF1E56]/40 blur-md group-hover:bg-[#FF1E56]/65 transition-colors"
                  />
                  <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#FF1E56] via-red-600 to-rose-700 border-2 border-[#00E5FF] shadow-[0_0_24px_rgba(255,30,86,0.9)]">
                    <Heart className="w-5 h-5 fill-white text-white" />
                  </span>
                </motion.button>

                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute left-[25%] top-[55%] -translate-x-1/2 z-20 whitespace-nowrap rounded-lg bg-[#FF1E56] border border-[#00E5FF] px-2.5 py-1 text-[11px] font-bold text-white shadow-lg"
                >
                  ▲ रातो मेलमा क्लिक गर्नुहोस्
                </motion.div>
              </div>

              <div className="mt-4">
                <button
                  type="button"
                  onClick={handleClickRedMail}
                  className="w-full whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-gradient-to-r from-[#FF1E56] via-[#A855F7] to-[#00E5FF] hover:brightness-110 text-white font-bold text-sm tracking-wide border border-white/25 shadow-[0_12px_30px_rgba(255,30,86,0.45)] transition-all cursor-pointer"
                >
                  <MailOpen className="w-4 h-4 shrink-0" />
                  <span>Open Red Mail · रातो मेल खोल्नुहोस्</span>
                </button>
              </div>
            </motion.div>
          </motion.aside>
        </div>
      </main>
    </div>
  );
}
