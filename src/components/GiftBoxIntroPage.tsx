import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Gift, Sparkles } from 'lucide-react';
import { FallingWordsText } from './FallingWordsText';
import { PetalShowerCanvas } from './PetalShowerCanvas';

interface GiftBoxIntroPageProps {
  onGiftOpened: () => void;
}

// 48 full-screen blooming Rose Flowers scattered across ALL corners of the black screen!
const SCATTERED_ROSES = Array.from({ length: 48 }, (_, i) => {
  const angle = (i / 48) * Math.PI * 2 + (i % 3) * 0.14;
  const distFactor = 0.22 + (i % 4) * 0.15;
  return {
    id: i,
    txVw: Math.cos(angle) * (46 * distFactor + 18),
    tyVh: Math.sin(angle) * (46 * distFactor + 16),
    rotate: (i % 2 === 0 ? 1 : -1) * (120 + i * 19),
    scale: 0.78 + (i % 4) * 0.28,
    delay: (i % 8) * 0.025,
    tone: i % 3
  };
});

const ORBITING_SPARKS = [
  { id: 1, x: -205, y: -120, delay: 0 },
  { id: 2, x: 210, y: -110, delay: 0.4 },
  { id: 3, x: -220, y: 105, delay: 0.8 },
  { id: 4, x: 215, y: 110, delay: 1.2 }
];

interface DhamakaSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  decay: number;
}

const DHAMAKA_COLORS = ['#F5C451', '#FF1E56', '#00E5FF', '#FB7185', '#FFFFFF', '#FDE047'];

function RoseFlowerSVG({ tone }: { tone: number }) {
  const outer = tone === 0 ? '#E11D48' : tone === 1 ? '#BE123C' : '#FF1E56';
  const mid = tone === 0 ? '#FB7185' : tone === 1 ? '#F43F5E' : '#FDA4AF';
  const core = '#881337';

  return (
    <svg
      viewBox="0 0 64 64"
      className="w-12 h-12 sm:w-14 sm:h-14 drop-shadow-[0_6px_16px_rgba(225,29,72,0.65)]"
    >
      {/* Emerald leaves */}
      <ellipse cx="16" cy="44" rx="10" ry="5" transform="rotate(-32 16 44)" fill="#15803D" />
      <ellipse cx="48" cy="44" rx="10" ry="5" transform="rotate(32 48 44)" fill="#166534" />
      {/* Outer crimson rose petals */}
      {[0, 72, 144, 216, 288].map((deg) => (
        <ellipse
          key={deg}
          cx="32"
          cy="19"
          rx="12"
          ry="15"
          fill={outer}
          transform={`rotate(${deg} 32 32)`}
        />
      ))}
      {/* Inner lighter rose petals */}
      {[36, 108, 180, 252, 324].map((deg) => (
        <ellipse
          key={deg}
          cx="32"
          cy="24"
          rx="8.5"
          ry="11"
          fill={mid}
          transform={`rotate(${deg} 32 32)`}
        />
      ))}
      {/* Deep velvet center swirl */}
      <circle cx="32" cy="32" r="8" fill={core} />
      <path
        d="M28 32 C28 28, 36 28, 36 32 C36 35, 30 35, 31 31"
        stroke="#FFE4E6"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function GiftBoxIntroPage({ onGiftOpened }: GiftBoxIntroPageProps) {
  const [opened, setOpened] = useState(false);
  const [roseBurstTrigger, setRoseBurstTrigger] = useState(0);
  const [boxImgFailed, setBoxImgFailed] = useState(false);

  const dhamakaCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const triggerDhamakaRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const canvas = dhamakaCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const sparks: DhamakaSpark[] = [];
    let shockRadius = 0;
    let shockAlpha = 0;

    triggerDhamakaRef.current = () => {
      shockRadius = 18;
      shockAlpha = 1;
      const cx = width * 0.5;
      const cy = height * 0.48;

      for (let i = 0; i < 200; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 4 + Math.random() * 17;
        sparks.push({
          x: cx + (Math.random() - 0.5) * 44,
          y: cy + (Math.random() - 0.5) * 44,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2,
          size: 2.4 + Math.random() * 4.8,
          color: DHAMAKA_COLORS[Math.floor(Math.random() * DHAMAKA_COLORS.length)],
          alpha: 1,
          decay: 0.011 + Math.random() * 0.012
        });
      }
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (shockAlpha > 0.01) {
        shockRadius += 28;
        shockAlpha *= 0.91;

        ctx.save();
        ctx.beginPath();
        ctx.arc(width * 0.5, height * 0.48, shockRadius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 30, 86, ${shockAlpha})`;
        ctx.lineWidth = 7;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(width * 0.5, height * 0.48, shockRadius * 0.72, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(245, 196, 81, ${shockAlpha})`;
        ctx.lineWidth = 5;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(width * 0.5, height * 0.48, shockRadius * 0.48, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0, 229, 255, ${shockAlpha})`;
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.restore();
      }

      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.975;
        s.vy = s.vy * 0.975 + 0.14;
        s.alpha -= s.decay;
        if (s.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = s.color;
        ctx.shadowBlur = 14;
        ctx.shadowColor = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleOpenGift = () => {
    if (opened) return;
    setOpened(true);
    setRoseBurstTrigger((prev) => prev + 1);
    triggerDhamakaRef.current?.();
    window.setTimeout(() => {
      onGiftOpened();
    }, 1800);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black text-slate-100 flex flex-col items-center justify-center px-5 py-8 select-none">
      {/* Pure Roses & Petals ONLY across Pure Black Area (NO hearts!) */}
      <PetalShowerCanvas mode="roses-only" heartBurstTrigger={roseBurstTrigger} />

      <canvas
        ref={dhamakaCanvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30"
      />

      {/* Full-Viewport Rose Scatter Across Every Corner of the Black Background */}
      {opened && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 flex items-center justify-center overflow-hidden"
        >
          {SCATTERED_ROSES.map((rose) => (
            <motion.div
              key={rose.id}
              initial={{ x: 0, y: 0, scale: 0.15, opacity: 0, rotate: 0 }}
              animate={{
                x: `${rose.txVw}vw`,
                y: `${rose.tyVh}vh`,
                scale: rose.scale,
                opacity: [0, 1, 1, 0.95],
                rotate: rose.rotate
              }}
              transition={{
                duration: 1.55,
                delay: rose.delay,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="absolute"
            >
              <RoseFlowerSVG tone={rose.tone} />
            </motion.div>
          ))}
        </div>
      )}

      {/* Opening Flash */}
      {opened && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0.85, scale: 0.25 }}
          animate={{ opacity: 0, scale: 3.1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="pointer-events-none fixed inset-0 z-30 m-auto w-96 h-96 rounded-full bg-gradient-to-tr from-[#FF1E56] via-[#F5C451] to-[#00E5FF] blur-3xl"
        />
      )}

      <div className="relative z-20 mx-auto max-w-5xl w-full flex flex-col items-center text-center">
        {/* TOP HEADING: SURPRISE GIFT */}
        <div className="mb-5">
          <FallingWordsText
            active={true}
            baseDelay={0.08}
            letterDelay={0.04}
            className="font-serif text-[clamp(2.5rem,6.5vw,4.8rem)] font-black tracking-[0.14em] leading-none drop-shadow-[0_0_28px_rgba(245,196,81,0.55)]"
            lines={[{ text: 'SURPRISE GIFT', accent: true }]}
          />
        </div>

        {/* CENTER NEW LUXURY GIFT BOX + DRAMATIC SIDE "Click this gift" CALLOUT */}
        <div className="relative flex flex-col lg:flex-row items-center justify-center gap-6 py-2">
          <div className="relative flex items-center justify-center">
            {/* Glowing Rings Over Pure Black */}
            <motion.div
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
              className="pointer-events-none absolute w-[min(92vw,470px)] h-[min(92vw,470px)] rounded-full border-2 border-dashed border-[#00E5FF]/55 shadow-[0_0_85px_rgba(0,229,255,0.22)]"
            />
            <motion.div
              aria-hidden="true"
              animate={{ rotate: -360 }}
              transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
              className="pointer-events-none absolute w-[min(84vw,420px)] h-[min(84vw,420px)] rounded-full border border-[#F5C451]/60"
            />

            {/* Orbiting Sparkles */}
            {ORBITING_SPARKS.map((sp) => (
              <motion.div
                key={sp.id}
                aria-hidden="true"
                animate={{
                  y: [sp.y - 8, sp.y + 8, sp.y - 8],
                  scale: [0.9, 1.3, 0.9],
                  opacity: [0.65, 1, 0.65]
                }}
                transition={{
                  duration: 2.3,
                  delay: sp.delay,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
                style={{ x: sp.x }}
                className="pointer-events-none absolute hidden sm:flex text-[#00E5FF] z-20"
              >
                <Sparkles className="w-6 h-6 drop-shadow-[0_0_14px_rgba(0,229,255,0.95)]" />
              </motion.div>
            ))}

            {/* Brand-New Obsidian-Sapphire & Emerald-Gold Gift Box (Opens Immediately on Touch/Click!) */}
            <motion.button
              type="button"
              onClick={handleOpenGift}
              onPointerDown={handleOpenGift}
              aria-label="Click this gift box for Ishwor Rajbanshi"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={
                opened
                  ? {
                      scale: [1, 1.15, 0.96, 1.12],
                      rotate: [0, -3, 3, -2, 0],
                      opacity: [1, 1, 0.2]
                    }
                  : { scale: 1, opacity: 1, y: [0, -10, 0] }
              }
              transition={
                opened
                  ? { duration: 1.05, ease: [0.16, 1, 0.3, 1] }
                  : {
                      y: { duration: 2.6, repeat: Infinity, ease: 'easeInOut' },
                      scale: { duration: 0.6 },
                      opacity: { duration: 0.6 }
                    }
              }
              whileHover={opened ? undefined : { scale: 1.04 }}
              whileTap={opened ? undefined : { scale: 0.95 }}
              className="relative w-[min(86vw,415px)] aspect-square rounded-[2.2rem] overflow-hidden border-[3px] border-[#00E5FF]/80 bg-black shadow-[0_0_95px_rgba(0,229,255,0.34),0_0_55px_rgba(245,196,81,0.34)] cursor-pointer focus:outline-none group"
            >
              {/* Top Lid Split at Physical Seam */}
              <motion.div
                animate={
                  opened
                    ? { y: -185, rotate: -14, opacity: 0 }
                    : { y: 0, rotate: 0, opacity: 1 }
                }
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: 'inset(0 0 52% 0)' }}
              >
                {!boxImgFailed ? (
                  <img
                    src="/src/assets/images/obsidian_royal_gift_box_1796822839240.jpg"
                    alt="Obsidian sapphire silk luxury gift box with gold filigree and emerald clasp"
                    referrerPolicy="no-referrer"
                    onError={() => setBoxImgFailed(true)}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-black flex items-center justify-center">
                    <Gift className="w-24 h-24 text-[#F5C451]" />
                  </div>
                )}
              </motion.div>

              {/* Bottom Box Half Split */}
              <motion.div
                animate={
                  opened
                    ? { y: 120, scale: 1.08, opacity: 0 }
                    : { y: 0, scale: 1, opacity: 1 }
                }
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: 'inset(48% 0 0 0)' }}
              >
                {!boxImgFailed ? (
                  <img
                    src="/src/assets/images/obsidian_royal_gift_box_1796822839240.jpg"
                    alt=""
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-black" />
                )}
              </motion.div>

              {/* Inner Rose-Gold Core Burst */}
              {opened && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.2 }}
                  animate={{ opacity: 1, scale: 2.3 }}
                  transition={{ duration: 0.45 }}
                  className="pointer-events-none absolute inset-0 m-auto w-36 h-36 rounded-full bg-gradient-to-r from-[#FF1E56] via-[#F5C451] to-[#00E5FF] blur-xl"
                />
              )}

              {/* Holographic Light Sweep */}
              <motion.div
                aria-hidden="true"
                animate={{ x: ['-130%', '160%'] }}
                transition={{ duration: 3, repeat: Infinity, repeatDelay: 1.6, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-y-0 w-28 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/30 to-transparent"
              />
            </motion.button>
          </div>

          {/* SIDE DRAMATIC TYPOGRAPHY: "Click this gift" */}
          <motion.button
            type="button"
            onClick={handleOpenGift}
            onPointerDown={handleOpenGift}
            disabled={opened}
            animate={
              opened
                ? { opacity: 0, x: 24 }
                : { x: [0, -10, 0], scale: [1, 1.05, 1] }
            }
            transition={
              opened
                ? { duration: 0.3 }
                : { duration: 1.6, repeat: Infinity, ease: 'easeInOut' }
            }
            className="lg:absolute lg:left-[calc(100%+1.25rem)] lg:top-1/2 lg:-translate-y-1/2 flex items-center gap-2.5 cursor-pointer focus:outline-none group"
          >
            <ArrowLeft className="hidden lg:block w-8 h-8 text-[#00E5FF] drop-shadow-[0_0_16px_rgba(0,229,255,0.95)]" />
            <span className="font-serif italic text-2xl sm:text-3xl lg:text-4xl font-black tracking-wide bg-gradient-to-r from-[#00E5FF] via-[#F5C451] to-[#FF1E56] bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(255,30,86,0.75)] whitespace-nowrap">
              Click this gift
            </span>
          </motion.button>
        </div>

        {/* BOTTOM RECIPIENT NAME: Exact Spelling "Ishwor Rajbanshi" */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={
            opened
              ? { scale: 1.12, opacity: 0, y: -10 }
              : { opacity: 1, y: 0 }
          }
          transition={{ duration: 0.55 }}
          className="mt-6 space-y-3"
        >
          <p className="font-serif text-3xl sm:text-4xl md:text-5xl font-black tracking-[0.08em] bg-gradient-to-r from-[#F5C451] via-[#FFFFFF] to-[#00E5FF] bg-clip-text text-transparent drop-shadow-[0_0_26px_rgba(245,196,81,0.65)]">
            Ishwor Rajbanshi
          </p>

          <p className="text-xs sm:text-sm uppercase tracking-[0.28em] font-bold text-[#FF1E56]">
            {opened
              ? 'गुलाबको फूल र सरप्राइज खुल्दैछ...'
              : 'Touch the Gift Box to Bloom Roses'}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
