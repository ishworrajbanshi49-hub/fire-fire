import { motion } from 'motion/react';

interface RoyalBackgroundLogoProps {
  subtle?: boolean;
}

export function RoyalBackgroundLogo({ subtle = false }: RoyalBackgroundLogoProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden ${
        subtle ? 'opacity-[0.09]' : 'opacity-[0.16]'
      }`}
    >
      <div className="relative w-[min(86vw,680px)] h-[min(86vw,680px)] flex items-center justify-center">
        {/* Outer Electric Cyan + Hollow Purple Rotating Domain Ring */}
        <motion.svg
          viewBox="0 0 400 400"
          animate={{ rotate: 360 }}
          transition={{ duration: 52, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 w-full h-full"
          fill="none"
        >
          <defs>
            <linearGradient id="godTierRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00E5FF" />
              <stop offset="50%" stopColor="#A855F7" />
              <stop offset="100%" stopColor="#F5C451" />
            </linearGradient>
          </defs>
          <circle
            cx="200"
            cy="200"
            r="190"
            stroke="url(#godTierRingGrad)"
            strokeWidth="1.8"
            strokeDasharray="8 6"
          />
          <circle
            cx="200"
            cy="200"
            r="174"
            stroke="#00E5FF"
            strokeWidth="1.3"
            strokeOpacity="0.65"
          />
          <circle
            cx="200"
            cy="200"
            r="156"
            stroke="#A855F7"
            strokeWidth="1.2"
            strokeDasharray="3 7"
          />
          {Array.from({ length: 36 }).map((_, i) => {
            const angle = (i * 360) / 36;
            return (
              <line
                key={i}
                x1="200"
                y1="14"
                x2="200"
                y2={i % 3 === 0 ? '32' : '24'}
                stroke={i % 2 === 0 ? '#00E5FF' : '#F5C451'}
                strokeWidth={i % 3 === 0 ? '2' : '1.2'}
                transform={`rotate(${angle} 200 200)`}
              />
            );
          })}
        </motion.svg>

        {/* Counter-rotating Inner Geometric Star Ring */}
        <motion.svg
          viewBox="0 0 320 320"
          animate={{ rotate: -360 }}
          transition={{ duration: 68, repeat: Infinity, ease: 'linear' }}
          className="absolute w-[78%] h-[78%]"
          fill="none"
        >
          <polygon
            points="160,18 282,230 38,230"
            stroke="#A855F7"
            strokeWidth="1.1"
            strokeOpacity="0.55"
          />
          <polygon
            points="160,302 282,90 38,90"
            stroke="#00E5FF"
            strokeWidth="1.1"
            strokeOpacity="0.55"
          />
        </motion.svg>

        {/* Center Royal God-Tier Crest & ISHWOR Monogram */}
        <svg viewBox="0 0 320 320" className="relative w-[72%] h-[72%]" fill="none">
          <defs>
            <linearGradient id="shieldStroke" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00E5FF" />
              <stop offset="50%" stopColor="#F5C451" />
              <stop offset="100%" stopColor="#FF1E56" />
            </linearGradient>
          </defs>
          <path
            d="M160 36 L246 72 V154 C246 218 206 262 160 286 C114 262 74 218 74 154 V72 L160 36 Z"
            stroke="url(#shieldStroke)"
            strokeWidth="2.6"
            fill="rgba(168,85,247,0.06)"
          />
          <path
            d="M126 112 L134 86 L152 102 L160 80 L168 102 L186 86 L194 112 Z"
            stroke="#F5C451"
            strokeWidth="2.2"
            fill="rgba(245,196,81,0.2)"
          />
          <text
            x="160"
            y="166"
            textAnchor="middle"
            fill="#F5C451"
            fontFamily="Playfair Display, Georgia, serif"
            fontSize="40"
            fontWeight="700"
            letterSpacing="6"
          >
            ISHWOR
          </text>
          <text
            x="160"
            y="196"
            textAnchor="middle"
            fill="#00E5FF"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontSize="11"
            fontWeight="700"
            letterSpacing="4"
          >
            GOD-TIER · CREATIVE
          </text>
          <line x1="108" y1="212" x2="212" y2="212" stroke="#A855F7" strokeWidth="1.5" />
          <text
            x="160"
            y="232"
            textAnchor="middle"
            fill="#F8FAFC"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontSize="10"
            letterSpacing="3"
          >
            CEO · 2026 · DOMAIN
          </text>
        </svg>
      </div>
    </div>
  );
}
