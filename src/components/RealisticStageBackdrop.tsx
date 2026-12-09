import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

interface RealisticStageBackdropProps {
  showGojoAccent?: boolean;
}

interface ShootingStreak {
  x: number;
  y: number;
  len: number;
  speed: number;
  angle: number;
  color: string;
  alpha: number;
}

interface BokehOrb {
  x: number;
  y: number;
  radius: number;
  vy: number;
  vx: number;
  color: string;
  phase: number;
}

const STREAK_COLORS = ['#00E5FF', '#A855F7', '#F5C451', '#FF1E56'];
const BOKEH_COLORS = [
  'rgba(245, 196, 81, 0.22)',
  'rgba(0, 229, 255, 0.18)',
  'rgba(168, 85, 247, 0.20)',
  'rgba(255, 30, 86, 0.16)'
];

export function RealisticStageBackdrop({
  showGojoAccent = false
}: RealisticStageBackdropProps) {
  const [bgFailed, setBgFailed] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const orbs: BokehOrb[] = Array.from(
      { length: prefersReducedMotion ? 10 : 32 },
      () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 18 + Math.random() * 52,
        vy: -(0.22 + Math.random() * 0.45),
        vx: (Math.random() - 0.5) * 0.28,
        color: BOKEH_COLORS[Math.floor(Math.random() * BOKEH_COLORS.length)],
        phase: Math.random() * Math.PI * 2
      })
    );

    const createStreak = (): ShootingStreak => ({
      x: Math.random() * width * 1.15,
      y: -40 - Math.random() * height * 0.35,
      len: 75 + Math.random() * 110,
      speed: 5.5 + Math.random() * 6.5,
      angle: Math.PI * 0.68 + (Math.random() - 0.5) * 0.12,
      color: STREAK_COLORS[Math.floor(Math.random() * STREAK_COLORS.length)],
      alpha: 0.45 + Math.random() * 0.45
    });

    const streaks: ShootingStreak[] = Array.from(
      { length: prefersReducedMotion ? 0 : 12 },
      () => {
        const s = createStreak();
        s.y = Math.random() * height;
        return s;
      }
    );

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Soft luminous bokeh depth spheres drifting upward
      for (let i = 0; i < orbs.length; i += 1) {
        const o = orbs[i];
        if (!prefersReducedMotion) {
          o.phase += 0.015;
          o.y += o.vy;
          o.x += o.vx + Math.sin(o.phase) * 0.25;
          if (o.y < -o.radius * 2) {
            o.y = height + o.radius * 2;
            o.x = Math.random() * width;
          }
        }
        const grad = ctx.createRadialGradient(o.x, o.y, 2, o.x, o.y, o.radius);
        grad.addColorStop(0, o.color);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Dynamic anime shooting light streaks
      for (let i = 0; i < streaks.length; i += 1) {
        const s = streaks[i];
        s.x += Math.cos(s.angle) * s.speed;
        s.y += Math.sin(s.angle) * s.speed;

        if (s.y > height + 120 || s.x < -140) {
          streaks[i] = createStreak();
          continue;
        }

        const tailX = s.x - Math.cos(s.angle) * s.len;
        const tailY = s.y - Math.sin(s.angle) * s.len;
        const grad = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
        grad.addColorStop(0, '#FFFFFF');
        grad.addColorStop(0.28, s.color);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.save();
        ctx.globalAlpha = s.alpha;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
        ctx.restore();
      }

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Slow Cinematic Camera Drift on Photorealistic Marble Ballroom */}
      <motion.div
        animate={{ scale: [1, 1.08, 1], x: [0, -18, 0], y: [0, -10, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -inset-6"
      >
        {!bgFailed ? (
          <img
            src="/src/assets/images/realistic_royal_stage_bg_1796822281848.jpg"
            alt="Realistic grand architectural marble hall with golden chandeliers and rose petals"
            referrerPolicy="no-referrer"
            onError={() => setBgFailed(true)}
            className="h-full w-full object-cover object-center opacity-55"
          />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(ellipse_at_top,#1B1633_0%,#04030A_80%)]" />
        )}
      </motion.div>

      {/* Breathing Anime Domain Energy Wash */}
      {showGojoAccent && (
        <motion.img
          animate={{ scale: [1.02, 1.1, 1.02], opacity: [0.18, 0.3, 0.18] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          src="/src/assets/images/gojo_anime_domain_aura_1796821753122.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center mix-blend-screen"
        />
      )}

      {/* Drifting Volumetric Aurora Beams */}
      <motion.div
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
        className="absolute -inset-[40%] opacity-30 bg-[conic-gradient(from_0deg_at_50%_50%,transparent_0deg,rgba(0,229,255,0.22)_60deg,transparent_120deg,rgba(168,85,247,0.22)_200deg,transparent_260deg,rgba(245,196,81,0.18)_320deg,transparent_360deg)]"
      />

      {/* Live Bokeh Orbs & Shooting Anime Light Streaks */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Cinematic contrast scrim */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(4,3,10,0.35)_0%,rgba(4,3,10,0.86)_78%)]" />
    </div>
  );
}
