import React from 'react';
import { translations } from '../translations';
import { Language } from '../types';
import { pricingPlans } from '../data/agencyData';
import { Check, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

interface PricingSectionProps {
  lang: Language;
  onOpenAuditModal: (planName?: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ lang, onOpenAuditModal }) => {
  const t = translations.pricing;

  return (
    <section id="pricing" className="py-20 md:py-28 relative bg-[#0B0813] border-t border-purple-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-950/80 border border-purple-800/50 text-xs font-bold uppercase tracking-wider text-purple-300 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>{t.badge[lang]}</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            {t.title[lang]}
          </h2>
          <p className="text-purple-200/70 text-base sm:text-lg">
            {t.subtitle[lang]}
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {pricingPlans.map((plan) => {
            const isPopular = plan.isPopular;
            return (
              <div
                key={plan.id}
                id={`pricing-card-${plan.id}`}
                className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all relative ${
                  isPopular
                    ? 'bg-gradient-to-b from-[#1E1238] to-[#140C27] text-white shadow-2xl shadow-purple-950/80 -translate-y-2 border-2 border-purple-500'
                    : 'bg-[#130D24] rounded-3xl border border-purple-900/40 text-white shadow-lg hover:border-purple-700/60 hover:shadow-purple-950/60'
                }`}
              >
                {/* Popular Pill */}
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-purple-600 border border-purple-400/40 text-white text-[11px] font-bold uppercase tracking-widest shadow-lg shadow-purple-950/80">
                    {plan.tierBadge}
                  </div>
                )}

                <div>
                  <div className="mb-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold font-display text-white">
                        {plan.name[lang]}
                      </h3>
                      {!isPopular && plan.tierBadge && (
                        <span className="text-[11px] font-mono font-bold text-purple-300 bg-purple-950/80 px-2.5 py-0.5 rounded-full border border-purple-800/50">
                          {plan.tierBadge}
                        </span>
                      )}
                    </div>
                    <div className="text-xs font-mono mt-1 text-purple-300">
                      {plan.adSpendRange}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm leading-relaxed mb-6 text-purple-200/70">
                    {plan.description[lang]}
                  </p>

                  {/* Price Tag */}
                  <div className={`flex items-baseline gap-1.5 pb-6 mb-6 border-b ${isPopular ? 'border-purple-800/50' : 'border-purple-900/30'}`}>
                    <span className="text-4xl sm:text-5xl font-extrabold font-display text-white">
                      {plan.price}
                    </span>
                    <span className="text-sm text-purple-300/60">
                      {plan.period[lang]}
                    </span>
                  </div>

                  {/* Features List */}
                  <div className="space-y-3 mb-8">
                    <div className="text-xs font-bold uppercase tracking-widest text-purple-300/70">
                      What's Included:
                    </div>
                    {plan.features[lang].map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-purple-200/90">
                        <Check className="w-4 h-4 shrink-0 mt-0.5 text-purple-400" />
                        <span className="leading-snug">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Plan Button */}
                <div>
                  <button
                    onClick={() => onOpenAuditModal(plan.name[lang])}
                    className={`w-full flex items-center justify-center gap-2 font-semibold text-sm py-4 rounded-full transition-all cursor-pointer ${
                      isPopular
                        ? 'purple-gradient-btn text-white shadow-lg shadow-purple-950/80 active:scale-[0.98] border border-purple-400/30'
                        : 'bg-[#1A1230] hover:bg-purple-950 text-purple-200 hover:text-white border border-purple-800/40 shadow-sm'
                    }`}
                  >
                    <span>{isPopular ? t.getStarted[lang] : (plan.id === 'scale-enterprise' ? t.contactForEnterprise[lang] : t.getStarted[lang])}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <div className="flex items-center justify-center gap-1.5 text-[11px] text-center mt-3 text-purple-300/60">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>30-Day Cancellation Guarantee</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
