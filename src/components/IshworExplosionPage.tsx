import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

interface IshworExplosionPageProps {
  onExploded: () => void;
}

const FIRST_NAME_LETTERS = [
  { char: 'I', color: 'from-[#00E5FF] to-[#38BDF8]' },
  { char: 'S', color: 'from-[#A855F7] to-[#00E5FF]' },
  { char: 'H', color: 'from-[#F5C451] to-[#FDE047]' },
  { char: 'W', color: 'from-[#FF1E56] to-[#F5C451]' },
  { char: 'O', color: 'from-[#00E5FF] to-[#A855F7]' },
  { char: 'R', color: 'from-[#F5C451] to-[#FF1E56]' }
];

const LAST_NAME_LETTERS = [
  { char: 'R', color: 'from-[#F5C451] to-[#FFFFFF]' },
  { char: 'A', color: 'from-[#00E5FF] to-[#F5C451]' },
  { char: 'J', color: 'from-[#FF1E56] to-[#A855F7]' },
  { char: 'B', color: 'from-[#FDE047] to-[#00E5FF]' },
  { char: 'A', color: 'from-[#A855F7] to-[#FF1E56]' },
  { char: 'N', color: 'from-[#00E5FF] to-[#FFFFFF]' },
  { char: 'S', color: 'from-[#F5C451] to-[#FF1E56]' },
  { char: 'H', color: 'from-[#FF1E56] to-[#FDE047]' },
  { char: 'I', color: 'from-[#00E5FF] to-[#A855F7]' }
];

interface RocketSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  decay: number;
}

interface StarStreak {
  x: number;
  y: number;
  len: number;
  speed: number;
  alpha: number;
}

const EXHAUST_COLORS = ['#FFFFFF', '#FDE047', '#F59E0B', '#FF1E56', '#00E5FF', '#A855F7'];

export function IshworExplosionPage({ onExploded }: IshworExplosionPageProps) {
  const [phase, setPhase] = useState<'enter' | 'ignite' | 'rocket'>('enter');
  const [countdown, setCountdown] = useState(5);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const launchTriggerRef = useRef<(() => void) | null>(null);
  const phaseRef = useRef<'enter' | 'ignite' | 'rocket'>('enter');

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    const canvas = canvasRef.current;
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

    const sparks: RocketSpark[] = [];
    const streaks: StarStreak[] = Array.from({ length: 44 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      len: 14 + Math.random() * 34,
      speed: 2 + Math.random() * 4,
      alpha: 0.25 + Math.random() * 0.45
    }));

    let shockRadius = 0;
    let shockAlpha = 0;

    launchTriggerRef.current = () => {
      shockRadius = 18;
      shockAlpha = 1;
      const cx = width * 0.5;
      const cy = height * 0.56;

      for (let i = 0; i < 200; i += 1) {
        const spreadAngle = Math.PI * 0.5 + (Math.random() - 0.5) * 1.4;
        const speed = 5 + Math.random() * 18;
        sparks.push({
          x: cx + (Math.random() - 0.5) * width * 0.48,
          y: cy + (Math.random() - 0.5) * 36,
          vx: Math.cos(spreadAngle) * speed + (Math.random() - 0.5) * 4,
          vy: Math.sin(spreadAngle) * speed,
          size: 2.6 + Math.random() * 5.2,
          color: EXHAUST_COLORS[Math.floor(Math.random() * EXHAUST_COLORS.length)],
          alpha: 1,
          decay: 0.014 + Math.random() * 0.015
        });
      }
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const speedBoost =
        phaseRef.current === 'rocket' ? 8.5 : phaseRef.current === 'ignite' ? 2.8 : 1;

      for (let i = 0; i < streaks.length; i += 1) {
        const st = streaks[i];
        st.y += st.speed * speedBoost;
        if (st.y > height + 50) {
          st.y = -40;
          st.x = Math.random() * width;
        }
        ctx.save();
        ctx.globalAlpha = st.alpha;
        ctx.strokeStyle = phaseRef.current === 'rocket' ? '#00E5FF' : '#F5C451';
        ctx.lineWidth = phaseRef.current === 'rocket' ? 2.2 : 1.2;
        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(st.x, st.y - st.len * speedBoost * 0.6);
        ctx.stroke();
        ctx.restore();
      }

      if (phaseRef.current === 'ignite') {
        for (let i = 0; i < 6; i += 1) {
          sparks.push({
            x: width * 0.5 + (Math.random() - 0.5) * width * 0.45,
            y: height * 0.58,
            vx: (Math.random() - 0.5) * 4,
            vy: 3 + Math.random() * 8,
            size: 2 + Math.random() * 3.5,
            color: EXHAUST_COLORS[Math.floor(Math.random() * EXHAUST_COLORS.length)],
            alpha: 0.9,
            decay: 0.03
          });
        }
      }

      if (shockAlpha > 0.01) {
        shockRadius += 26;
        shockAlpha *= 0.91;
        ctx.save();
        ctx.beginPath();
        ctx.arc(width * 0.5, height * 0.56, shockRadius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(245, 196, 81, ${shockAlpha})`;
        ctx.lineWidth = 6;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(width * 0.5, height * 0.56, shockRadius * 0.68, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0, 229, 255, ${shockAlpha})`;
        ctx.lineWidth = 4;
        ctx.stroke();
        ctx.restore();
      }

      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.98;
        s.vy += 0.18;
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

  useEffect(() => {
    const tick = window.setInterval(() => {
      setCountdown((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);

    const igniteTimer = window.setTimeout(() => {
      setPhase('ignite');
    }, 3600);

    const rocketTimer = window.setTimeout(() => {
      setPhase('rocket');
      launchTriggerRef.current?.();
    }, 5000);

    const nextTimer = window.setTimeout(() => {
      onExploded();
    }, 5950);

    return () => {
      window.clearInterval(tick);
      window.clearTimeout(igniteTimer);
      window.clearTimeout(rocketTimer);
      window.clearTimeout(nextTimer);
    };
  }, [onExploded]);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black text-white flex flex-col items-center justify-center px-3 sm:px-6 select-none">
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10"
      />

      {phase === 'rocket' && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0.85 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="pointer-events-none fixed inset-0 z-30 bg-gradient-to-t from-[#F5C451] via-white/70 to-[#00E5FF]"
        />
      )}

      {/* MONUMENTAL "ISHWOR RAJBANSHI" THAT ROCKETS SKYWARD AT 5s */}
      <motion.div
        animate={
          phase === 'rocket'
            ? {
                y: [0, 36, -1500],
                scaleY: [1, 0.86, 1.85],
                scaleX: [1, 1.08, 0.82],
                opacity: [1, 1, 0]
              }
            : phase === 'ignite'
              ? {
                  x: [-5, 5, -6, 6, -3, 3, 0],
                  y: [3, -3, 4, -2, 3, -2, 0]
                }
              : undefined
        }
        transition={
          phase === 'rocket'
            ? { duration: 0.88, ease: [0.45, 0, 0.9, 0.25] }
            : phase === 'ignite'
              ? { duration: 0.25, repeat: Infinity, ease: 'linear' }
              : undefined
        }
        className="relative z-20 flex flex-col items-center"
      >
        {/* Row 1: I S H W O R */}
        <div className="flex items-center justify-center flex-wrap gap-2 sm:gap-5 md:gap-7 max-w-[96vw]">
          {FIRST_NAME_LETTERS.map((item, idx) => (
            <motion.span
              key={`fn-${item.char}-${idx}`}
              initial={{ y: -220, scale: 2, opacity: 0, rotate: idx % 2 === 0 ? -16 : 16 }}
              animate={{
                y: [0, -10, 0],
                scale: 1,
                opacity: 1,
                rotate: 0
              }}
              transition={{
                y: {
                  duration: 2,
                  delay: 0.85 + idx * 0.08,
                  repeat: Infinity,
                  ease: 'easeInOut'
                },
                scale: { type: 'spring', stiffness: 230, damping: 14, delay: idx * 0.1 },
                opacity: { duration: 0.3, delay: idx * 0.1 },
                rotate: { type: 'spring', stiffness: 210, damping: 14, delay: idx * 0.1 }
              }}
              className={`font-serif font-black leading-none text-[clamp(3.6rem,13vw,11rem)] bg-gradient-to-b ${item.color} bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(0,229,255,0.65)]`}
            >
              {item.char}
            </motion.span>
          ))}
        </div>

        {/* Row 2: R A J B A N S H I */}
        <div className="mt-2 flex items-center justify-center flex-wrap gap-1.5 sm:gap-3.5 md:gap-5 max-w-[96vw]">
          {LAST_NAME_LETTERS.map((item, idx) => (
            <motion.span
              key={`ln-${item.char}-${idx}`}
              initial={{ y: 160, scale: 1.7, opacity: 0 }}
              animate={{
                y: [0, -6, 0],
                scale: 1,
                opacity: 1
              }}
              transition={{
                y: {
                  duration: 2.1,
                  delay: 1.0 + idx * 0.06,
                  repeat: Infinity,
                  ease: 'easeInOut'
                },
                scale: { type: 'spring', stiffness: 220, damping: 15, delay: 0.25 + idx * 0.08 },
                opacity: { duration: 0.3, delay: 0.25 + idx * 0.08 }
              }}
              className={`font-serif font-black leading-none text-[clamp(2rem,6vw,5.2rem)] bg-gradient-to-b ${item.color} bg-clip-text text-transparent drop-shadow-[0_0_28px_rgba(245,196,81,0.6)]`}
            >
              {item.char}
            </motion.span>
          ))}
        </div>

        {(phase === 'ignite' || phase === 'rocket') && (
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0.2, opacity: 0 }}
            animate={
              phase === 'rocket'
                ? { scaleY: [1.4, 3.8], opacity: [1, 0.85] }
                : { scaleY: [0.6, 1.15, 0.7], opacity: [0.7, 1, 0.7] }
            }
            transition={
              phase === 'rocket'
                ? { duration: 0.45, ease: 'easeOut' }
                : { duration: 0.22, repeat: Infinity }
            }
            style={{ transformOrigin: 'top center' }}
            className="mt-3 w-[72%] h-32 rounded-b-full bg-gradient-to-b from-white via-[#F5C451] to-[#FF1E56]/0 blur-lg"
          />
        )}
      </motion.div>

      <motion.div
        animate={phase === 'rocket' ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="relative z-20 mt-10 text-center"
      >
        <p className="text-sm sm:text-base font-extrabold uppercase tracking-[0.28em] text-[#F5C451] tabular-nums">
          {phase === 'rocket'
            ? 'ROCKET LAUNCH!! OPENING NEXT PAGE...'
            : `ROCKET LAUNCH IN ${countdown}s`}
        </p>
      </motion.div>
    </div>
  );
}
