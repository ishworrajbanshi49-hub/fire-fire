import { useEffect, useState, type RefObject } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MousePointer2 } from 'lucide-react';

interface AutoClickDirectorProps {
  enabled: boolean;
  activePage: number;
  totalPages: number;
  intervalSec: number;
  targetRef: RefObject<HTMLElement | null>;
  onAutoAdvance: () => void;
}

export function AutoClickDirector({
  enabled,
  activePage,
  totalPages,
  intervalSec,
  targetRef,
  onAutoAdvance
}: AutoClickDirectorProps) {
  const [phase, setPhase] = useState<'idle' | 'gliding' | 'clicking'>('idle');
  const [coords, setCoords] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    setPhase('idle');
    setCoords(null);

    if (!enabled || activePage >= totalPages) {
      return;
    }

    const totalMs = intervalSec * 1000;
    const glideAtMs = Math.max(800, totalMs - 1150);
    const clickAtMs = Math.max(1200, totalMs - 420);

    const glideTimer = window.setTimeout(() => {
      const el = targetRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          setCoords({
            x: rect.left + rect.width * 0.5,
            y: rect.top + rect.height * 0.5
          });
          setPhase('gliding');
        }
      }
    }, glideAtMs);

    const clickTimer = window.setTimeout(() => {
      const el = targetRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          setCoords({
            x: rect.left + rect.width * 0.5,
            y: rect.top + rect.height * 0.5
          });
        }
      }
      setPhase('clicking');
    }, clickAtMs);

    const advanceTimer = window.setTimeout(() => {
      onAutoAdvance();
    }, totalMs);

    return () => {
      window.clearTimeout(glideTimer);
      window.clearTimeout(clickTimer);
      window.clearTimeout(advanceTimer);
    };
  }, [enabled, activePage, totalPages, intervalSec, targetRef, onAutoAdvance]);

  return (
    <AnimatePresence>
      {phase !== 'idle' && coords && (
        <motion.div
          key={`cursor-${activePage}`}
          aria-hidden="true"
          initial={{
            x: coords.x + 95,
            y: coords.y + 85,
            opacity: 0,
            scale: 1.15
          }}
          animate={
            phase === 'clicking'
              ? {
                  x: coords.x,
                  y: coords.y,
                  opacity: 1,
                  scale: [1, 0.82, 1]
                }
              : {
                  x: coords.x,
                  y: coords.y,
                  opacity: 1,
                  scale: 1
                }
          }
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{
            duration: phase === 'clicking' ? 0.28 : 0.62,
            ease: [0.22, 1, 0.36, 1]
          }}
          className="pointer-events-none fixed top-0 left-0 z-50"
        >
          {/* Click ripple effect right at the target */}
          {phase === 'clicking' && (
            <>
              <motion.span
                initial={{ scale: 0.3, opacity: 0.95 }}
                animate={{ scale: 2.5, opacity: 0 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="absolute -left-5 -top-5 h-10 w-10 rounded-full border-2 border-[#FDE047] bg-rose-500/35"
              />
              <motion.span
                initial={{ scale: 0.2, opacity: 1 }}
                animate={{ scale: 1.7, opacity: 0 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="absolute -left-3 -top-3 h-6 w-6 rounded-full bg-white/75"
              />
            </>
          )}

          {/* Crisp glowing pointer arrow + Auto-Click badge */}
          <div className="relative flex items-start">
            <MousePointer2 className="h-8 w-8 fill-white text-[#07080D] drop-shadow-[0_6px_16px_rgba(245,196,81,0.9)]" />
            <span className="ml-1 mt-5 whitespace-nowrap rounded-lg border border-[#F5C451] bg-[#0B0D14]/95 px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase text-[#F5C451] shadow-lg">
              {phase === 'clicking' ? 'Clicked!' : 'Auto Click'}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
