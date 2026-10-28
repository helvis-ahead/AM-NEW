import React, { useState } from 'react';
import { translations } from '../translations';
import { Language } from '../types';
import { industryPresets } from '../data/agencyData';
import { TrendingUp, Sparkles, Target, ArrowRight, Check } from 'lucide-react';

interface RoasCalculatorProps {
  lang: Language;
  onOpenAuditModal: (spendValue?: string) => void;
}

export const RoasCalculator: React.FC<RoasCalculatorProps> = ({ lang, onOpenAuditModal }) => {
  const t = translations.calculator;
  const [selectedPreset, setSelectedPreset] = useState<string>(industryPresets[0].id);
  const [monthlySpend, setMonthlySpend] = useState<number>(industryPresets[0].defaultSpend);
  const [aov, setAov] = useState<number>(industryPresets[0].defaultAov);
  const [currentRoas, setCurrentRoas] = useState<number>(industryPresets[0].defaultCurrentRoas);
  const [targetRoasMultiplier, setTargetRoasMultiplier] = useState<number>(1.85); // Ahead Media estimated multiplier

  const handlePresetSelect = (presetId: string) => {
    const preset = industryPresets.find(p => p.id === presetId);
    if (preset) {
      setSelectedPreset(presetId);
      setMonthlySpend(preset.defaultSpend);
      setAov(preset.defaultAov);
      setCurrentRoas(preset.defaultCurrentRoas);
      setTargetRoasMultiplier(preset.defaultTargetRoas / preset.defaultCurrentRoas);
    }
  };

  // Calculations
  const projectedRoas = Number((currentRoas * targetRoasMultiplier).toFixed(2));
  const currentRevenue = monthlySpend * currentRoas;
  const projectedRevenue = monthlySpend * projectedRoas;
  const monthlyRevenueLift = projectedRevenue - currentRevenue;
  const yearlyRevenueLift = monthlyRevenueLift * 12;

  // Conversions estimate
  const projectedConversions = aov > 0 ? Math.round(projectedRevenue / aov) : 0;
  const projectedCpa = projectedConversions > 0 ? (monthlySpend / projectedConversions).toFixed(2) : '0';
  const currentConversions = aov > 0 ? Math.round(currentRevenue / aov) : 0;
  const additionalConversions = projectedConversions - currentConversions;

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <section id="roas-calculator" className="py-20 md:py-28 relative bg-[#0B0813] border-t border-purple-950/60">
      {/* Background subtle purple glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-purple-900/20 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-950/80 border border-purple-800/50 text-xs font-bold uppercase tracking-wider text-purple-300 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>Interactive Profit Model</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            {t.title[lang]}
          </h2>
          <p className="text-purple-200/70 text-base sm:text-lg">
            {t.subtitle[lang]}
          </p>
        </div>

        {/* Industry Presets Selector */}
        <div className="max-w-4xl mx-auto mb-10">
          <label className="block text-xs font-bold text-purple-300/70 uppercase tracking-widest text-center mb-3">
            {t.industryPresetLabel[lang]}
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {industryPresets.map((p) => {
              const isSelected = selectedPreset === p.id;
              return (
                <button
                  key={p.id}
                  id={`preset-${p.id}`}
                  onClick={() => handlePresetSelect(p.id)}
                  className={`p-3.5 rounded-2xl text-left border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-purple-900/50 border-purple-500 text-white shadow-lg shadow-purple-950/60 ring-1 ring-purple-400/40'
                      : 'bg-[#130D24] border-purple-900/40 text-purple-300/80 hover:text-white hover:border-purple-700/60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold truncate">{p.name[lang]}</span>
                    {isSelected && <Check className="w-4 h-4 text-purple-400 shrink-0 ml-1" />}
                  </div>
                  <span className="text-[11px] text-purple-300/60 mt-1 block">
                    Spend ~€{p.defaultSpend.toLocaleString()}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-6xl mx-auto items-stretch">
          {/* Controls Box (Left - 7 cols) */}
          <div className="lg:col-span-7 bg-[#130D24] rounded-3xl p-6 sm:p-8 border border-purple-900/40 shadow-2xl shadow-purple-950/60 space-y-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-purple-900/30 pb-4 mb-6">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Target className="w-5 h-5 text-purple-400" />
                  <span>Campaign Budget & Parameters</span>
                </h3>
                <span className="text-xs text-purple-300 font-bold bg-purple-950/80 px-2.5 py-1 rounded-full border border-purple-800/50">
                  Dynamic Modeling
                </span>
              </div>

              {/* Slider 1: Monthly Ad Spend */}
              <div className="space-y-2 mb-6">
                <div className="flex justify-between items-center text-sm">
                  <label htmlFor="monthly-spend-input" className="text-purple-200 font-semibold">
                    {t.monthlySpend[lang]}
                  </label>
                  <div className="flex items-center gap-1 font-mono font-bold text-white bg-[#1A1230] px-3 py-1 rounded-xl border border-purple-800/40">
                    <span>€</span>
                    <input
                      id="monthly-spend-input"
                      type="number"
                      min={500}
                      max={100000}
                      step={250}
                      value={monthlySpend}
                      onChange={(e) => setMonthlySpend(Math.max(0, Number(e.target.value)))}
                      className="w-24 bg-transparent text-right outline-none text-purple-300 font-bold"
                    />
                  </div>
                </div>
                <input
                  id="monthly-spend-slider"
                  type="range"
                  min={1000}
                  max={50000}
                  step={500}
                  value={monthlySpend}
                  onChange={(e) => setMonthlySpend(Number(e.target.value))}
                  className="w-full h-2 bg-purple-950 rounded-lg appearance-none cursor-pointer accent-purple-500"
                />
                <div className="flex justify-between text-[11px] text-purple-300/50 font-mono">
                  <span>€1,000/mo</span>
                  <span>€25,000/mo</span>
                  <span>€50,000+/mo</span>
                </div>
              </div>

              {/* Slider 2: Current ROAS */}
              <div className="space-y-2 mb-6">
                <div className="flex justify-between items-center text-sm">
                  <label htmlFor="current-roas-input" className="text-purple-200 font-semibold">
                    {t.currentRoas[lang]}
                  </label>
                  <div className="flex items-center gap-1 font-mono font-bold text-white bg-[#1A1230] px-3 py-1 rounded-xl border border-purple-800/40">
                    <input
                      id="current-roas-input"
                      type="number"
                      min={0.5}
                      max={10.0}
                      step={0.1}
                      value={currentRoas}
                      onChange={(e) => setCurrentRoas(Math.max(0.1, Number(e.target.value)))}
                      className="w-14 bg-transparent text-right outline-none text-amber-400 font-bold"
                    />
                    <span>x</span>
                  </div>
                </div>
                <input
                  id="current-roas-slider"
                  type="range"
                  min={1.0}
                  max={5.0}
                  step={0.1}
                  value={currentRoas}
                  onChange={(e) => setCurrentRoas(Number(e.target.value))}
                  className="w-full h-2 bg-purple-950 rounded-lg appearance-none cursor-pointer accent-amber-400"
                />
                <div className="flex justify-between text-[11px] text-purple-300/50 font-mono">
                  <span>1.0x (Break-even)</span>
                  <span>2.5x (Average)</span>
                  <span>5.0x (Strong)</span>
                </div>
              </div>

              {/* Slider 3: Average Order / Lead Value */}
              <div className="space-y-2 mb-6">
                <div className="flex justify-between items-center text-sm">
                  <label htmlFor="aov-input" className="text-purple-200 font-semibold">
                    {t.avgOrderValue[lang]}
                  </label>
                  <div className="flex items-center gap-1 font-mono font-bold text-white bg-[#1A1230] px-3 py-1 rounded-xl border border-purple-800/40">
                    <span>€</span>
                    <input
                      id="aov-input"
                      type="number"
                      min={10}
                      max={10000}
                      step={10}
                      value={aov}
                      onChange={(e) => setAov(Math.max(1, Number(e.target.value)))}
                      className="w-20 bg-transparent text-right outline-none text-emerald-400 font-bold"
                    />
                  </div>
                </div>
                <input
                  id="aov-slider"
                  type="range"
                  min={20}
                  max={2000}
                  step={20}
                  value={aov}
                  onChange={(e) => setAov(Number(e.target.value))}
                  className="w-full h-2 bg-purple-950 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
                <div className="flex justify-between text-[11px] text-purple-300/50 font-mono">
                  <span>€20 (Retail)</span>
                  <span>€500 (Mid-ticket)</span>
                  <span>€2,000+ (B2B / High-ticket)</span>
                </div>
              </div>
            </div>

            {/* Optimization Multiplier selection */}
            <div className="pt-4 border-t border-purple-900/30">
              <div className="flex items-center justify-between text-xs text-purple-300/70 mb-2.5">
                <span className="font-semibold">Ahead Media Optimization Aggressiveness:</span>
                <span className="text-purple-300 font-bold font-mono">
                  +{Math.round((targetRoasMultiplier - 1) * 100)}% ROAS Alpha
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: 'Conservative (+45%)', mult: 1.45 },
                  { label: 'Standard (+85%)', mult: 1.85 },
                  { label: 'Aggressive (+130%)', mult: 2.30 },
                ].map((tier, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setTargetRoasMultiplier(tier.mult)}
                    className={`py-2 px-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                      targetRoasMultiplier === tier.mult
                        ? 'bg-purple-600 text-white border-purple-400 shadow-md'
                        : 'bg-[#1A1230] text-purple-300/70 border-purple-900/40 hover:text-white hover:bg-purple-950'
                    }`}
                  >
                    {tier.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Summary Box (Right - 5 cols, Dark Purple Style) */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-gradient-to-br from-[#1A1032] to-[#120B20] rounded-3xl p-6 sm:p-8 text-white shadow-2xl shadow-purple-950/80 border border-purple-700/50">
            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="text-xs font-bold uppercase tracking-widest text-purple-300">
                  Projected Outcomes
                </span>
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-700/50 text-xs font-bold text-emerald-300">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>{projectedRoas}x Target ROAS</span>
                </div>
              </div>

              {/* Huge Projected Revenue */}
              <div className="p-5 rounded-2xl bg-[#130D24]/90 border border-purple-800/40 mb-5">
                <div className="text-xs text-purple-300/70 mb-1">{t.projectedMonthlyRevenue[lang]}</div>
                <div className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight">
                  {formatCurrency(projectedRevenue)}
                </div>
                <div className="text-xs text-purple-300/60 mt-2 flex items-center justify-between pt-2 border-t border-purple-900/40">
                  <span>Current: {formatCurrency(currentRevenue)}</span>
                  <span className="text-emerald-400 font-bold font-mono">
                    +{formatCurrency(monthlyRevenueLift)} / mo
                  </span>
                </div>
              </div>

              {/* Metric Breakdown Grid */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="p-3.5 rounded-xl bg-[#130D24]/70 border border-purple-900/30">
                  <div className="text-[11px] text-purple-300/70">{t.additionalGrossProfit[lang]}</div>
                  <div className="text-lg font-bold font-display text-emerald-400 mt-0.5">
                    +{formatCurrency(yearlyRevenueLift)}
                  </div>
                  <div className="text-[10px] text-purple-300/50">Estimated Annual Lift</div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#130D24]/70 border border-purple-900/30">
                  <div className="text-[11px] text-purple-300/70">{t.projectedConversions[lang]}</div>
                  <div className="text-lg font-bold font-display text-white mt-0.5">
                    {projectedConversions.toLocaleString()}
                  </div>
                  <div className="text-[10px] text-emerald-400 font-semibold">
                    +{additionalConversions.toLocaleString()} incremental
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#130D24]/70 border border-purple-900/30">
                  <div className="text-[11px] text-purple-300/70">{t.projectedCpa[lang]}</div>
                  <div className="text-lg font-bold font-display text-white mt-0.5">
                    €{projectedCpa}
                  </div>
                  <div className="text-[10px] text-purple-300/50">Per verified order/lead</div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#130D24]/70 border border-purple-900/30">
                  <div className="text-[11px] text-purple-300/70">Ahead Growth Alpha</div>
                  <div className="text-lg font-bold font-display text-purple-300 mt-0.5">
                    +{Math.round((targetRoasMultiplier - 1) * 100)}%
                  </div>
                  <div className="text-[10px] text-purple-300/50">Efficiency multiplier</div>
                </div>
              </div>
            </div>

            {/* CTA inside calculator */}
            <div>
              <button
                id="calc-claim-result-btn"
                onClick={() => onOpenAuditModal(`€${monthlySpend.toLocaleString()}`)}
                className="w-full flex items-center justify-center gap-2 purple-gradient-btn text-white font-semibold text-sm py-4 rounded-full shadow-lg shadow-purple-950/80 active:scale-[0.98] transition-all cursor-pointer border border-purple-400/30"
              >
                <span>{t.claimThisResult[lang]}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-[11px] text-purple-300/60 text-center mt-3 leading-relaxed">
                {t.disclaimer[lang]}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
