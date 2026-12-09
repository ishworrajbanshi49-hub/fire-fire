import { useEffect, useRef } from 'react';

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  trail: { x: number; y: number }[];
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
  crackle: boolean;
}

interface FireworksCanvasProps {
  burstTrigger: number;
}

const FIREWORK_COLORS = [
  '#00E5FF',
  '#A855F7',
  '#FF1E56',
  '#F5C451',
  '#38BDF8',
  '#FDE047',
  '#FB7185',
  '#FFFFFF'
];

export function FireworksCanvas({ burstTrigger }: FireworksCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const launchSalvoRef = useRef<((count: number) => void) | null>(null);

  useEffect(() => {
    if (burstTrigger > 0 && launchSalvoRef.current) {
      launchSalvoRef.current(7);
    }
  }, [burstTrigger]);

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

    const rockets: Rocket[] = [];
    const sparks: Spark[] = [];

    const explode = (x: number, y: number, primaryColor: string) => {
      const sparkCount = prefersReducedMotion ? 26 : 86;
      const secondaryColor =
        FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
      for (let i = 0; i < sparkCount; i += 1) {
        const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.24;
        const speed = 1.8 + Math.random() * 6.5;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.011 + Math.random() * 0.015,
          color: i % 3 === 0 ? secondaryColor : primaryColor,
          size: 1.6 + Math.random() * 2.6,
          crackle: Math.random() < 0.38
        });
      }
    };

    const spawnRocket = () => {
      const startX = width * (0.12 + Math.random() * 0.76);
      const targetY = height * (0.14 + Math.random() * 0.42);
      const color =
        FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
      rockets.push({
        x: startX,
        y: height + 10,
        vx: (Math.random() - 0.5) * 2.2,
        vy: -(8.8 + Math.random() * 4.5),
        targetY,
        color,
        trail: []
      });
    };

    const launchSalvo = (count: number) => {
      for (let i = 0; i < count; i += 1) {
        setTimeout(() => {
          spawnRocket();
        }, i * 130);
      }
    };

    launchSalvoRef.current = launchSalvo;
    launchSalvo(prefersReducedMotion ? 2 : 8);

    const intervalId = window.setInterval(() => {
      if (!prefersReducedMotion) {
        spawnRocket();
        if (Math.random() < 0.6) {
          spawnRocket();
        }
      }
    }, 640);

    const render = () => {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 8) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.12;

        ctx.beginPath();
        for (let t = 0; t < r.trail.length; t += 1) {
          const pt = r.trail[t];
          if (t === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = r.color;
        ctx.lineWidth = 2.4;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.7, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();

        if (r.y <= r.targetY || r.vy >= -0.8) {
          explode(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      }

      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.982;
        s.vy = s.vy * 0.982 + 0.075;
        s.alpha -= s.decay;

        if (s.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        const flicker = s.crackle && Math.random() < 0.28 ? 0.3 : 1;
        ctx.globalAlpha = Math.max(0, s.alpha * flicker);
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      clearInterval(intervalId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-20 pointer-events-none"
    />
  );
}
