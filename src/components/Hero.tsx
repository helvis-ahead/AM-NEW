import React from 'react';
import { translations } from '../translations';
import { Language } from '../types';
import { 
  ArrowRight, 
  TrendingUp, 
  Search,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  BarChart3
} from 'lucide-react';

interface HeroProps {
  lang: Language;
  onOpenAuditModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, onOpenAuditModal }) => {
  const t = translations.hero;

  const scrollToCalculator = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('roas-calculator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero-section" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-[#0B0813]">
      {/* Background ambient dark purple glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[380px] bg-purple-800/15 blur-[140px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/2 right-10 w-[350px] h-[250px] bg-purple-900/15 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Badges & Live Status */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
          <div
            id="google-partner-badge"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-purple-950/80 border border-purple-800/50 text-purple-300 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm"
          >
            <span className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></span>
            <span>{t.partnerBadge[lang]}</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/70 border border-emerald-800/50 text-xs font-bold text-emerald-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span>{t.liveBadge[lang]}</span>
          </div>
        </div>

        {/* Main Title & Subtitle */}
        <div className="text-center max-w-4xl mx-auto mb-8">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12] mb-6">
            <span>{t.headlinePart1[lang]} </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-violet-300 to-purple-200">
              {t.headlineHighlight[lang]}
            </span>
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-purple-200/80 font-normal leading-relaxed max-w-3xl mx-auto">
            {t.subheadline[lang]}
          </p>
        </div>

        {/* Primary CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
          <button
            id="hero-claim-audit-btn"
            onClick={onOpenAuditModal}
            className="w-full sm:w-auto flex items-center justify-center gap-3 purple-gradient-btn text-white font-semibold text-sm px-8 py-4 rounded-full shadow-xl shadow-purple-950/70 active:scale-[0.98] transition-all cursor-pointer group border border-purple-400/30"
          >
            <span>{t.ctaAudit[lang]}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            id="hero-roas-calc-btn"
            onClick={scrollToCalculator}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#170E2B] hover:bg-[#1E1338] text-purple-200 font-semibold text-sm px-8 py-4 rounded-full border border-purple-800/40 shadow-sm active:scale-[0.98] transition-all cursor-pointer"
          >
            <TrendingUp className="w-4 h-4 text-purple-400" />
            <span>{t.ctaCalculator[lang]}</span>
          </button>
        </div>

        {/* Clean, Neat Live Performance Card */}
        <div className="max-w-4xl mx-auto bg-[#130D24] rounded-3xl border border-purple-900/50 p-6 sm:p-8 shadow-2xl shadow-purple-950/80 mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-purple-900/30">
            <div>
              <span className="text-xs font-mono text-purple-400 uppercase tracking-widest font-bold">
                Live Performance Engine • Ahead Media
              </span>
              <div className="text-lg sm:text-xl font-bold text-white mt-0.5">
                Client Portfolio Aggregate Metrics
              </div>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-800/50 text-xs font-mono font-bold text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Verified 30-Day Lift</span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-6">
            <div className="p-4 rounded-2xl bg-[#1A1230] border border-purple-900/40 text-center">
              <div className="text-xs uppercase font-mono text-purple-300/70 font-semibold">Average ROAS</div>
              <div className="text-2xl sm:text-3xl font-extrabold font-display text-emerald-400 mt-1">5.42x</div>
              <div className="text-[11px] text-purple-300/60 mt-0.5">+184% baseline lift</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#1A1230] border border-purple-900/40 text-center">
              <div className="text-xs uppercase font-mono text-purple-300/70 font-semibold">CPA Reduction</div>
              <div className="text-2xl sm:text-3xl font-extrabold font-display text-purple-200 mt-1">-48%</div>
              <div className="text-[11px] text-purple-300/60 mt-0.5">Zero wasted budget</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#1A1230] border border-purple-900/40 text-center">
              <div className="text-xs uppercase font-mono text-purple-300/70 font-semibold">Tracked Revenue</div>
              <div className="text-2xl sm:text-3xl font-extrabold font-display text-white mt-1">€4.2M+</div>
              <div className="text-[11px] text-purple-300/60 mt-0.5">Direct GA4 attribution</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#1A1230] border border-purple-900/40 text-center">
              <div className="text-xs uppercase font-mono text-purple-300/70 font-semibold">Audit Guarantee</div>
              <div className="text-2xl sm:text-3xl font-extrabold font-display text-amber-300 mt-1">24h</div>
              <div className="text-[11px] text-purple-300/60 mt-0.5">100% free & custom</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-purple-900/30 text-xs text-purple-300/80">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-purple-400" />
              <span>Full-Stack Support: Google Ads • SEO • Websites • Email • Video</span>
            </div>
            <div className="font-mono text-purple-400">
              Trusted by 40+ European Brands
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
