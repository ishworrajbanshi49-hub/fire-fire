import { motion } from 'motion/react';

interface FallingWordsTextProps {
  lines: {
    text: string;
    accent?: boolean;
  }[];
  active: boolean;
  baseDelay?: number;
  letterDelay?: number;
  className?: string;
}

export function FallingWordsText({
  lines,
  active,
  baseDelay = 0.2,
  letterDelay = 0.038,
  className = 'font-serif text-[clamp(2.2rem,4.9vw,4.15rem)] font-black leading-[1.12] tracking-wide'
}: FallingWordsTextProps) {
  let runningLetterIndex = 0;

  return (
    <h1 className={className}>
      {lines.map((line, lineIdx) => {
        const words = line.text.split(' ');
        return (
          <span key={`${lineIdx}-${line.text}`} className="block">
            {words.map((word, wordIdx) => {
              const letters = Array.from(word);
              return (
                <span
                  key={`${lineIdx}-${wordIdx}-${word}`}
                  className="inline-block whitespace-nowrap mr-[0.28em]"
                >
                  {letters.map((char, charIdx) => {
                    const idx = runningLetterIndex;
                    runningLetterIndex += 1;
                    return (
                      <motion.span
                        key={`${lineIdx}-${wordIdx}-${charIdx}`}
                        initial={{ y: -62, opacity: 0, scale: 1.24 }}
                        animate={
                          active
                            ? { y: 0, opacity: 1, scale: 1 }
                            : { y: -62, opacity: 0, scale: 1.24 }
                        }
                        transition={{
                          type: 'spring',
                          stiffness: 290,
                          damping: 17,
                          delay: baseDelay + idx * letterDelay
                        }}
                        className={`inline-block ${
                          line.accent
                            ? 'bg-gradient-to-b from-[#FFFBEB] via-[#F5C451] to-[#FF6B00] bg-clip-text text-transparent drop-shadow-[0_4px_20px_rgba(245,196,81,0.55)]'
                            : 'text-white drop-shadow-[0_4px_18px_rgba(0,229,255,0.35)]'
                        }`}
                      >
                        {char}
                      </motion.span>
                    );
                  })}
                </span>
              );
            })}
          </span>
        );
      })}
    </h1>
  );
}

interface AnimatedBodyWordsProps {
  text: string;
  baseDelay?: number;
  wordDelay?: number;
  className?: string;
}

export function AnimatedBodyWords({
  text,
  baseDelay = 0.55,
  wordDelay = 0.032,
  className = 'text-base sm:text-lg text-slate-200 leading-relaxed font-medium'
}: AnimatedBodyWordsProps) {
  const words = text.split(' ');
  return (
    <p className={className}>
      {words.map((word, idx) => (
        <motion.span
          key={`${idx}-${word}`}
          initial={{ opacity: 0, y: 14, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: 0.36,
            delay: baseDelay + idx * wordDelay,
            ease: [0.22, 1, 0.36, 1]
          }}
          className="inline-block mr-[0.3em]"
        >
          {word}
        </motion.span>
      ))}
    </p>
  );
}
