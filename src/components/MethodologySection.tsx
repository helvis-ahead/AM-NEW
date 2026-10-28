import React, { useState } from 'react';
import { translations } from '../translations';
import { Language } from '../types';
import { Sparkles, CheckCircle2, ShieldCheck, Zap, Layers, BarChart2 } from 'lucide-react';

interface MethodologySectionProps {
  lang: Language;
}

export const MethodologySection: React.FC<MethodologySectionProps> = ({ lang }) => {
  const t = translations.methodology;
  const [activeStep, setActiveStep] = useState<number>(0);

  const stepIcons = [
    <ShieldCheck key={0} className="w-5 h-5 text-purple-400" />,
    <Layers key={1} className="w-5 h-5 text-emerald-400" />,
    <Zap key={2} className="w-5 h-5 text-amber-400" />,
    <BarChart2 key={3} className="w-5 h-5 text-purple-400" />
  ];

  return (
    <section id="methodology" className="py-20 md:py-28 relative bg-[#0B0813] border-t border-purple-950/60">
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

        {/* Methodology Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.steps.map((step, idx) => {
            const isActive = activeStep === idx;
            return (
              <div
                key={idx}
                id={`methodology-step-${idx}`}
                onMouseEnter={() => setActiveStep(idx)}
                className={`rounded-3xl border p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 relative cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-b from-[#1E1238] to-[#140C27] border-purple-500 shadow-2xl shadow-purple-950/80 -translate-y-1'
                    : 'bg-[#130D24] border-purple-900/40 hover:border-purple-700/60 shadow-lg'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-display font-black text-3xl sm:text-4xl text-purple-900/60">
                      {step.number}
                    </span>
                    <div className="w-11 h-11 rounded-2xl bg-[#1A1230] border border-purple-800/40 flex items-center justify-center">
                      {stepIcons[idx]}
                    </div>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold font-display text-white mb-3 leading-snug">
                    {step.title[lang]}
                  </h3>

                  <p className="text-xs sm:text-sm text-purple-200/70 leading-relaxed">
                    {step.desc[lang]}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-purple-900/30 flex items-center gap-2 text-xs font-mono text-purple-300/70 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400" />
                  <span>Phase {step.number} Protocol</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
