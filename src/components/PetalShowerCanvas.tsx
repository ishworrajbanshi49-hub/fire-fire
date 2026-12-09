import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  angle: number;
  spin: number;
  swayPhase: number;
  pulsePhase: number;
  color: string;
  highlight: string;
  kind: 'petal' | 'rose' | 'heart-fall' | 'heart-rise' | 'cyan-spark' | 'violet-orb';
  opacity: number;
}

interface PetalShowerCanvasProps {
  heartBurstTrigger?: number;
  mode?: 'celebration' | 'roses-only';
}

const PETAL_COLORS = ['#FF1E56', '#FB7185', '#A855F7', '#00E5FF', '#F5C451'];
const ROSE_PETAL_COLORS = ['#E11D48', '#BE123C', '#FF1E56', '#FB7185', '#FDA4AF', '#9F1239'];
const HEART_PALETTE = [
  { fill: '#FF1E56', hi: '#FDA4AF' },
  { fill: '#E11D48', hi: '#FECDD3' },
  { fill: '#A855F7', hi: '#E9D5FF' },
  { fill: '#F5C451', hi: '#FEF3C7' }
];
const ROSE_PALETTE = [
  { fill: '#E11D48', hi: '#FDA4AF' },
  { fill: '#BE123C', hi: '#FB7185' },
  { fill: '#FF1E56', hi: '#FECDD3' },
  { fill: '#9F1239', hi: '#F43F5E' }
];

export function PetalShowerCanvas({
  heartBurstTrigger = 0,
  mode = 'celebration'
}: PetalShowerCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const spawnBurstRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (heartBurstTrigger > 0 && spawnBurstRef.current) {
      spawnBurstRef.current();
    }
  }, [heartBurstTrigger]);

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

    const createParticle = (
      spawnEdge: boolean,
      forcedKind?: Particle['kind']
    ): Particle => {
      const rand = Math.random();
      let kind: Particle['kind'];

      if (forcedKind) {
        kind = forcedKind;
      } else if (mode === 'roses-only') {
        kind = rand < 0.44 ? 'rose' : 'petal';
      } else {
        kind =
          rand < 0.28
            ? 'heart-rise'
            : rand < 0.5
              ? 'heart-fall'
              : rand < 0.72
                ? 'petal'
                : rand < 0.87
                  ? 'cyan-spark'
                  : 'violet-orb';
      }

      const isRising =
        kind === 'heart-rise' || kind === 'cyan-spark' || kind === 'violet-orb';
      const heartColor =
        HEART_PALETTE[Math.floor(Math.random() * HEART_PALETTE.length)];
      const roseColor =
        ROSE_PALETTE[Math.floor(Math.random() * ROSE_PALETTE.length)];

      return {
        x: Math.random() * width,
        y: spawnEdge
          ? isRising
            ? height + 28 + Math.random() * 60
            : -28 - Math.random() * 70
          : Math.random() * height,
        size:
          kind === 'rose'
            ? 10 + Math.random() * 12
            : kind === 'cyan-spark' || kind === 'violet-orb'
              ? 3.2 + Math.random() * 4.2
              : kind === 'heart-rise' || kind === 'heart-fall'
                ? 9 + Math.random() * 11
                : 8 + Math.random() * 10,
        speedY: isRising
          ? -(1.0 + Math.random() * 1.75)
          : kind === 'rose'
            ? 0.85 + Math.random() * 1.35
            : 1.0 + Math.random() * 1.6,
        speedX: (Math.random() - 0.5) * 0.9,
        angle: Math.random() * Math.PI * 2,
        spin:
          kind === 'heart-rise' || kind === 'heart-fall'
            ? (Math.random() - 0.5) * 0.016
            : (Math.random() - 0.5) * 0.04,
        swayPhase: Math.random() * Math.PI * 2,
        pulsePhase: Math.random() * Math.PI * 2,
        color:
          kind === 'rose'
            ? roseColor.fill
            : kind === 'cyan-spark'
              ? '#00E5FF'
              : kind === 'violet-orb'
                ? '#A855F7'
                : kind === 'petal'
                  ? mode === 'roses-only'
                    ? ROSE_PETAL_COLORS[Math.floor(Math.random() * ROSE_PETAL_COLORS.length)]
                    : PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)]
                  : heartColor.fill,
        highlight: kind === 'rose' ? roseColor.hi : heartColor.hi,
        kind,
        opacity: 0.78 + Math.random() * 0.22
      };
    };

    const count = prefersReducedMotion ? 22 : mode === 'roses-only' ? 70 : 88;
    const particles: Particle[] = Array.from({ length: count }, () =>
      createParticle(false)
    );
    const burstParticles: Particle[] = [];

    spawnBurstRef.current = () => {
      if (prefersReducedMotion) return;

      if (mode === 'roses-only') {
        // Erupt 150 lush roses & petals filling every corner of the black background!
        for (let i = 0; i < 150; i += 1) {
          const isRose = i % 2 === 0;
          const p = createParticle(false, isRose ? 'rose' : 'petal');
          const angle = Math.random() * Math.PI * 2;
          const speed = 3 + Math.random() * 14;
          p.x = width * 0.5 + (Math.random() - 0.5) * 90;
          p.y = height * 0.48 + (Math.random() - 0.5) * 70;
          p.speedX = Math.cos(angle) * speed;
          p.speedY = Math.sin(angle) * speed - 1.5;
          p.size = isRose ? 13 + Math.random() * 14 : 10 + Math.random() * 11;
          p.opacity = 1;
          burstParticles.push(p);
        }
        return;
      }

      for (let i = 0; i < 30; i += 1) {
        const p = createParticle(
          false,
          i % 3 === 0 ? 'cyan-spark' : i % 3 === 1 ? 'petal' : 'heart-rise'
        );
        p.x = width * (0.28 + Math.random() * 0.44);
        p.y = height * (0.45 + Math.random() * 0.35);
        p.speedY = -(2.0 + Math.random() * 2.8);
        p.speedX = (Math.random() - 0.5) * 3.8;
        p.size = i % 3 === 0 ? 5.5 : 12 + Math.random() * 11;
        burstParticles.push(p);
      }
    };

    const drawPlumpHeart = (s: number, fill: string, hi: string) => {
      ctx.beginPath();
      ctx.moveTo(0, s * 0.32);
      ctx.bezierCurveTo(s * 0.05, -s * 0.15, s * 0.85, -s * 0.38, s * 0.88, s * 0.18);
      ctx.bezierCurveTo(s * 0.9, s * 0.62, s * 0.3, s * 0.88, 0, s * 1.12);
      ctx.bezierCurveTo(-s * 0.3, s * 0.88, -s * 0.9, s * 0.62, -s * 0.88, s * 0.18);
      ctx.bezierCurveTo(-s * 0.85, -s * 0.38, -s * 0.05, -s * 0.15, 0, s * 0.32);
      ctx.fillStyle = fill;
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(-s * 0.36, s * 0.08, s * 0.17, s * 0.09, -0.45, 0, Math.PI * 2);
      ctx.fillStyle = hi;
      ctx.globalAlpha *= 0.65;
      ctx.fill();
    };

    const drawLayeredRose = (s: number, fill: string, hi: string) => {
      // Green leaves behind rose
      ctx.save();
      ctx.fillStyle = '#15803D';
      for (const deg of [-0.6, 2.5]) {
        ctx.save();
        ctx.rotate(deg);
        ctx.beginPath();
        ctx.ellipse(s * 0.9, 0, s * 0.5, s * 0.24, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();

      // Outer 5 velvet rose petals
      ctx.fillStyle = fill;
      for (let i = 0; i < 5; i += 1) {
        const theta = (i * Math.PI * 2) / 5;
        ctx.save();
        ctx.rotate(theta);
        ctx.beginPath();
        ctx.ellipse(0, -s * 0.55, s * 0.48, s * 0.62, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Inner bright swirled rose petals
      ctx.fillStyle = hi;
      for (let i = 0; i < 5; i += 1) {
        const theta = (i * Math.PI * 2) / 5 + 0.32;
        ctx.save();
        ctx.rotate(theta);
        ctx.beginPath();
        ctx.ellipse(0, -s * 0.3, s * 0.3, s * 0.4, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Deep velvet rose core
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.26, 0, Math.PI * 2);
      ctx.fillStyle = '#881337';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(-s * 0.06, -s * 0.06, s * 0.1, 0, Math.PI * 2);
      ctx.fillStyle = '#FFE4E6';
      ctx.fill();
    };

    const drawRosePetal = (s: number, fill: string) => {
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.72);
      ctx.bezierCurveTo(s * 0.92, -s * 0.42, s * 0.76, s * 0.7, 0, s * 0.86);
      ctx.bezierCurveTo(-s * 0.76, s * 0.7, -s * 0.92, -s * 0.42, 0, -s * 0.72);
      ctx.fillStyle = fill;
      ctx.fill();
    };

    const drawEnergyOrb = (s: number, fill: string) => {
      ctx.shadowBlur = 14;
      ctx.shadowColor = fill;
      ctx.beginPath();
      ctx.arc(0, 0, s, 0, Math.PI * 2);
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.45, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.shadowBlur = 0;
    };

    const drawItem = (p: Particle) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);

      if (p.kind === 'rose') {
        ctx.globalAlpha = p.opacity;
        drawLayeredRose(p.size, p.color, p.highlight);
      } else if (p.kind === 'cyan-spark' || p.kind === 'violet-orb') {
        const pulse = 1 + Math.sin(p.pulsePhase) * 0.22;
        ctx.scale(pulse, pulse);
        ctx.globalAlpha = p.opacity;
        drawEnergyOrb(p.size, p.color);
      } else if (p.kind === 'heart-rise' || p.kind === 'heart-fall') {
        const beat = 1 + Math.sin(p.pulsePhase) * 0.12;
        ctx.scale(beat, beat);
        ctx.globalAlpha = p.opacity;
        drawPlumpHeart(p.size, p.color, p.highlight);
      } else {
        ctx.scale(1, 0.74 + Math.sin(p.swayPhase) * 0.25);
        ctx.globalAlpha = p.opacity;
        drawRosePetal(p.size, p.color);
      }
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.swayPhase += 0.03;
          p.pulsePhase += 0.09;
          p.x += p.speedX + Math.sin(p.swayPhase) * 0.78;
          p.y += p.speedY;
          p.angle += p.spin;
        }

        const isRising =
          p.kind === 'heart-rise' ||
          p.kind === 'cyan-spark' ||
          p.kind === 'violet-orb';

        if (isRising && p.y < -36) {
          particles[i] = createParticle(true, p.kind);
        } else if (!isRising && p.y > height + 36) {
          particles[i] = createParticle(true, p.kind);
        }

        if (p.x > width + 36) p.x = -24;
        if (p.x < -36) p.x = width + 24;

        drawItem(p);
      }

      for (let i = burstParticles.length - 1; i >= 0; i -= 1) {
        const b = burstParticles[i];
        b.swayPhase += 0.05;
        b.pulsePhase += 0.12;
        b.x += b.speedX;
        b.y += b.speedY;
        b.angle += b.spin * 1.4;
        if (mode === 'roses-only') {
          b.speedX *= 0.985;
          b.speedY = b.speedY * 0.985 + 0.08;
          b.opacity -= 0.0045;
        } else {
          b.opacity -= 0.008;
        }
        if (b.opacity <= 0 || b.y < -60 || b.y > height + 60) {
          burstParticles.splice(i, 1);
          continue;
        }
        drawItem(b);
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
  }, [mode]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-10 pointer-events-none"
    />
  );
}
