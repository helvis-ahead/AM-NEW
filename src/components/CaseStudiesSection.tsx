import React, { useState } from 'react';
import { translations } from '../translations';
import { Language, CaseStudy } from '../types';
import { caseStudiesData } from '../data/agencyData';
import { TrendingUp, Quote, ArrowRight, Globe } from 'lucide-react';

interface CaseStudiesSectionProps {
  lang: Language;
  onOpenAuditModal: () => void;
}

export const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({ lang, onOpenAuditModal }) => {
  const t = translations.caseStudies;
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const filteredStudies = selectedFilter === 'all'
    ? caseStudiesData
    : caseStudiesData.filter(c => c.tag.toLowerCase().includes(selectedFilter.toLowerCase()));

  return (
    <section id="case-studies" className="py-20 md:py-28 relative bg-[#0B0813] border-t border-purple-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-950/80 border border-purple-800/50 text-xs font-bold uppercase tracking-wider text-purple-300 mb-3">
            <TrendingUp className="w-3.5 h-3.5 text-purple-400" />
            <span>{t.badge[lang]}</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            {t.title[lang]}
          </h2>
          <p className="text-purple-200/70 text-base sm:text-lg">
            {t.subtitle[lang]}
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {[
            { id: 'all', label: t.filterAll[lang] },
            { id: 'e-commerce', label: t.filterEcom[lang] },
            { id: 'b2b', label: t.filterB2B[lang] },
            { id: 'retail', label: t.filterRetail[lang] },
            { id: 'healthcare', label: t.filterLocal[lang] },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedFilter(tab.id)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                selectedFilter === tab.id
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-950/60 border border-purple-400/30'
                  : 'bg-[#170E2B] border border-purple-900/40 text-purple-300/80 hover:text-white hover:border-purple-700/60'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredStudies.map((study) => (
            <div
              key={study.id}
              id={`case-study-card-${study.id}`}
              className="bg-[#130D24] rounded-3xl border border-purple-900/40 p-6 sm:p-8 flex flex-col justify-between hover:border-purple-700/60 hover:shadow-2xl hover:shadow-purple-950/80 transition-all duration-200"
            >
              <div>
                {/* Header: Market & Industry Tags */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-widest text-purple-300 bg-purple-950/80 px-3 py-1 rounded-full border border-purple-800/50">
                      {study.industry[lang]}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-purple-300/60 font-mono">
                      <Globe className="w-3 h-3 text-purple-400" />
                      {study.market}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-purple-300/60 font-medium">
                    Spend: {study.metricsBreakdown.monthlyAdSpend}
                  </span>
                </div>

                {/* Client Name */}
                <h3 className="text-xl sm:text-2xl font-bold font-display text-white mb-6">
                  {study.clientName}
                </h3>

                {/* Top Metrics Cards */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  <div className="p-3.5 rounded-2xl bg-[#1A1230] border border-purple-900/40 text-center">
                    <div className="text-[10px] uppercase font-bold text-purple-300/60">Google ROAS</div>
                    <div className="text-xl sm:text-2xl font-extrabold font-display text-emerald-400 mt-0.5">
                      {study.results.roas}
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-[#1A1230] border border-purple-900/40 text-center">
                    <div className="text-[10px] uppercase font-bold text-purple-300/60">CPA Reduction</div>
                    <div className="text-xl sm:text-2xl font-extrabold font-display text-purple-300 mt-0.5">
                      {study.results.cpaReduction}
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-[#1A1230] border border-purple-900/40 text-center">
                    <div className="text-[10px] uppercase font-bold text-purple-300/60">Revenue Lift</div>
                    <div className="text-xl sm:text-2xl font-extrabold font-display text-white mt-0.5">
                      {study.results.revenueLift}
                    </div>
                  </div>
                </div>

                {/* Before / After Visual Comparison */}
                <div className="p-4 rounded-2xl bg-[#1A1230] border border-purple-900/40 mb-6 space-y-3">
                  <div className="text-xs font-bold text-purple-300/70 uppercase tracking-widest">
                    {t.beforeAfter[lang]}
                  </div>

                  {/* ROAS comparison bar */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono text-purple-200/80">
                      <span>ROAS Shift</span>
                      <span>
                        <span className="line-through text-purple-300/40">{study.metricsBreakdown.beforeRoas}x</span>
                        {' → '}
                        <strong className="text-emerald-400 font-bold">{study.metricsBreakdown.afterRoas}x</strong>
                      </span>
                    </div>
                    <div className="w-full h-2 bg-purple-950 rounded-full overflow-hidden flex">
                      <div
                        className="bg-purple-800/60 h-full"
                        style={{ width: `${(study.metricsBreakdown.beforeRoas / 8) * 100}%` }}
                      />
                      <div
                        className="bg-emerald-400 h-full"
                        style={{ width: `${((study.metricsBreakdown.afterRoas - study.metricsBreakdown.beforeRoas) / 8) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* CPA comparison */}
                  <div className="flex justify-between text-xs font-mono text-purple-200/80 pt-1">
                    <span>CPA Efficiency</span>
                    <span>
                      <span className="line-through text-rose-400/60">{study.metricsBreakdown.beforeCpa}</span>
                      {' → '}
                      <strong className="text-purple-300 font-bold">{study.metricsBreakdown.afterCpa}</strong>
                    </span>
                  </div>
                </div>

                {/* Challenge & Solution details */}
                <div className="space-y-3 text-xs sm:text-sm mb-6">
                  <div>
                    <span className="font-bold text-purple-200 block mb-0.5">{t.challengeLabel[lang]}</span>
                    <p className="text-purple-200/70 leading-relaxed">{study.challenge[lang]}</p>
                  </div>
                  <div>
                    <span className="font-bold text-purple-400 block mb-0.5">{t.solutionLabel[lang]}</span>
                    <p className="text-purple-200/70 leading-relaxed">{study.solution[lang]}</p>
                  </div>
                </div>

                {/* Client Quote */}
                <div className="p-4 sm:p-5 rounded-2xl bg-purple-950/50 border border-purple-800/40 mb-4 relative">
                  <Quote className="w-4 h-4 text-purple-400 mb-2" />
                  <p className="text-xs italic text-purple-100 leading-relaxed mb-2">
                    "{study.quote[lang]}"
                  </p>
                  <div className="text-[11px] font-bold text-white">
                    {study.author} <span className="text-purple-300/60 font-normal">• {study.authorRole}</span>
                  </div>
                </div>
              </div>

              {/* Card Bottom CTA */}
              <div className="pt-2">
                <button
                  onClick={onOpenAuditModal}
                  className="w-full flex items-center justify-center gap-2 purple-gradient-btn text-white text-xs sm:text-sm font-semibold py-3.5 rounded-full shadow-lg shadow-purple-950/60 transition-all cursor-pointer border border-purple-400/20"
                >
                  <span>Replicate These Results for Your Brand</span>
                  <ArrowRight className="w-3.5 h-3.5 text-purple-200" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
