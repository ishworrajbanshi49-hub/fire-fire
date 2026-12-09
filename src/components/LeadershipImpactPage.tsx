import { useState, type RefObject } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Heart,
  ShieldCheck,
  TrendingUp,
  Zap
} from 'lucide-react';
import { AnimatedBodyWords, FallingWordsText } from './FallingWordsText';
import { HolographicSweep } from './HolographicSweep';
import { PetalShowerCanvas } from './PetalShowerCanvas';
import { RealisticStageBackdrop } from './RealisticStageBackdrop';
import { RoyalBackgroundLogo } from './RoyalBackgroundLogo';

interface LeadershipImpactPageProps {
  onBack: () => void;
  onNavigateNext: () => void;
  nextButtonRef?: RefObject<HTMLButtonElement | null>;
}

const IMPACT_MILESTONES = [
  {
    icon: ShieldCheck,
    label: 'God-Tier Trust',
    value: '100% Trusted',
    detail: 'कम्पनीको सबैभन्दा भरपर्दो र विश्वासिलो नेतृत्व — ISHWOR।',
    accent: 'text-[#00E5FF]',
    border: 'border-[#00E5FF]/40'
  },
  {
    icon: TrendingUp,
    label: 'Office Profit',
    value: 'Record Growth',
    detail: 'मेरो कार्यालय र कम्पनीमा ऐतिहासिक प्रफिट (Profit) र फाइदा।',
    accent: 'text-[#F5C451]',
    border: 'border-[#F5C451]/45'
  },
  {
    icon: Building2,
    label: 'God Creative Vision',
    value: 'Unstoppable',
    detail: 'कुशल व्यवस्थापन र टिमको प्रेरणादायी विकास।',
    accent: 'text-[#A855F7]',
    border: 'border-[#A855F7]/45'
  }
];

export function LeadershipImpactPage({
  onBack,
  onNavigateNext,
  nextButtonRef
}: LeadershipImpactPageProps) {
  const [heartBurst, setHeartBurst] = useState(0);

  return (
    <div className="relative min-h-[calc(100vh-52px)] w-full overflow-hidden bg-[#04030A] text-slate-100 flex flex-col justify-between">
      <RealisticStageBackdrop showGojoAccent={true} />
      <RoyalBackgroundLogo />
      <PetalShowerCanvas heartBurstTrigger={heartBurst} />

      <header className="relative z-20 mx-auto w-full max-w-6xl px-6 sm:px-10 pt-7 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="whitespace-nowrap shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#00E5FF]/40 bg-[#0A1324]/85 hover:bg-[#111F3A] text-xs font-semibold text-[#00E5FF] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Previous
        </button>

        <button
          type="button"
          onClick={() => setHeartBurst((prev) => prev + 1)}
          className="whitespace-nowrap shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#FF1E56]/55 bg-[#2A0817]/75 hover:bg-[#3E0B22] text-xs font-semibold text-rose-200 transition-colors cursor-pointer"
        >
          <Heart className="w-3.5 h-3.5 fill-[#FF1E56] text-rose-300" />
          Send Hearts · दिल पठाउनुहोस्
        </button>
      </header>

      <main className="relative z-20 mx-auto w-full max-w-6xl px-6 sm:px-10 py-6 flex-1 flex items-center">
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden w-full bg-[#090814]/88 backdrop-blur-xl border border-[#00E5FF]/45 rounded-3xl p-8 sm:p-12 shadow-[0_0_75px_rgba(0,229,255,0.2)] space-y-8"
        >
          <HolographicSweep />
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[#00E5FF] font-extrabold">
              <Zap className="w-4 h-4 shrink-0" />
              <span>GOD-TIER PROFIT &amp; TRUST</span>
            </div>

            <FallingWordsText
              active={true}
              baseDelay={0.18}
              letterDelay={0.036}
              lines={[
                { text: 'God-Tier Power,' },
                { text: 'ISHWOR Leadership', accent: true }
              ]}
            />

            <AnimatedBodyWords
              baseDelay={0.8}
              wordDelay={0.03}
              className="text-lg text-slate-100 max-w-3xl leading-relaxed font-semibold"
              text="तपाईंको मार्गदर्शनले गर्दा कार्यालय र कम्पनीले नयाँ कीर्तिमान कायम गरेको छ — हरेक विभागमा विश्वास, फाइदा र प्रगति देखिएको छ।"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {IMPACT_MILESTONES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 24, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.55 + idx * 0.15,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  whileHover={{ y: -5 }}
                  className={`rounded-2xl border ${item.border} bg-[#0B0A18]/90 p-6 space-y-3 shadow-lg`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-[0.18em] text-slate-300 font-semibold">
                      {item.label}
                    </span>
                    <Icon className={`w-5 h-5 ${item.accent}`} />
                  </div>
                  <p className={`font-serif text-2xl font-bold tabular-nums ${item.accent}`}>
                    {item.value}
                  </p>
                  <p className="text-sm text-slate-300 leading-relaxed">{item.detail}</p>
                </motion.div>
              );
            })}
          </div>

          <div className="pt-4 border-t border-purple-500/25 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-slate-200">
              <span className="font-bold text-[#00E5FF]">ISHWOR</span> · Next: CEO Promotion &amp; Anime Fireworks
            </p>

            <button
              ref={nextButtonRef}
              type="button"
              onClick={onNavigateNext}
              className="whitespace-nowrap shrink-0 inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#00E5FF] via-[#A855F7] to-[#FF1E56] hover:brightness-110 text-white font-extrabold text-sm tracking-wide shadow-lg border border-white/25 transition-all cursor-pointer group"
            >
              <span>Launch CEO Promotion · अर्को पन्ना खोल्नुहोस्</span>
              <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </motion.section>
      </main>
    </div>
  );
}
