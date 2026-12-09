import { motion } from 'motion/react';

export function HolographicSweep() {
  return (
    <motion.div
      aria-hidden="true"
      animate={{ x: ['-120%', '220%'] }}
      transition={{
        duration: 3.8,
        repeat: Infinity,
        repeatDelay: 2.2,
        ease: 'easeInOut'
      }}
      className="pointer-events-none absolute inset-y-0 left-0 w-36 -skew-x-12 bg-gradient-to-r from-transparent via-[#00E5FF]/12 to-transparent"
    />
  );
}
