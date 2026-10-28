import React, { useState } from 'react';
import { translations } from '../translations';
import { Language } from '../types';
import { 
  ShieldAlert, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  ArrowLeft, 
  Sparkles, 
  FileText,
  Activity
} from 'lucide-react';

interface InstantAuditToolProps {
  lang: Language;
  onOpenFullAuditModal: (domain?: string, spend?: string) => void;
}

export const InstantAuditTool: React.FC<InstantAuditToolProps> = ({ lang, onOpenFullAuditModal }) => {
  const t = translations.auditTool;
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [domain, setDomain] = useState<string>('');
  const [businessType, setBusinessType] = useState<string>('ecom');
  const [monthlySpend, setMonthlySpend] = useState<string>('€3,000 - €10,000');
  const [selectedChannels, setSelectedChannels] = useState<string[]>(['shopping', 'search']);
  const [selectedTracking, setSelectedTracking] = useState<string[]>(['ga4-client']);
  const [isCalculated, setIsCalculated] = useState<boolean>(false);

  const toggleChannel = (ch: string) => {
    setSelectedChannels(prev => 
      prev.includes(ch) ? prev.filter(c => c !== ch) : [...prev, ch]
    );
  };

  const toggleTracking = (tr: string) => {
    setSelectedTracking(prev => 
      prev.includes(tr) ? prev.filter(t => t !== tr) : [...prev, tr]
    );
  };

  const handleGenerateScore = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCalculated(true);
  };

  const resetAudit = () => {
    setIsCalculated(false);
    setCurrentStep(1);
  };

  // Diagnostic calculations
  const calculateScore = () => {
    let score = 52;
    if (selectedTracking.includes('server-gtm')) score += 18;
    if (selectedTracking.includes('enhanced-conv')) score += 14;
    if (selectedTracking.includes('crm-sync')) score += 12;
    if (selectedChannels.includes('display') && !selectedTracking.includes('enhanced-conv')) score -= 10;
    return Math.min(Math.max(score, 38), 94);
  };

  const score = calculateScore();
  const estimatedWasteAmount = monthlySpend.includes('€10,000') ? '€2,400 – €4,800' : '€650 – €1,800';

  return (
    <section id="audit-tool" className="py-20 md:py-28 relative bg-[#0B0813] border-t border-purple-950/60">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-950/80 border border-purple-800/50 text-xs font-bold uppercase tracking-wider text-purple-300 mb-3">
            <Activity className="w-3.5 h-3.5 text-purple-400" />
            <span>{t.badge[lang]}</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            {t.title[lang]}
          </h2>
          <p className="text-purple-200/70 text-base sm:text-lg">
            {t.desc[lang]}
          </p>
        </div>

        {/* Audit Tool Card Container */}
        <div className="bg-[#130D24] rounded-3xl border border-purple-900/40 p-6 sm:p-10 shadow-2xl shadow-purple-950/70 relative overflow-hidden">
          {!isCalculated ? (
            <div>
              {/* Progress Steps Header */}
              <div className="flex items-center justify-between mb-8 pb-6 border-b border-purple-900/30">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-full bg-purple-600 text-white text-xs font-bold flex items-center justify-center shadow-xs">
                    {currentStep}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-widest text-purple-300/70">
                    Step {currentStep} of 3
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  {[1, 2, 3].map(step => (
                    <div
                      key={step}
                      className={`h-1.5 rounded-full transition-all ${
                        currentStep >= step ? 'w-8 bg-purple-500' : 'w-4 bg-purple-950'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Step 1: Website & Business Model */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-base font-bold text-white mb-2">
                      {t.step1Title[lang]}
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. yourstore.com or yourcompany.lv"
                      value={domain}
                      onChange={(e) => setDomain(e.target.value)}
                      className="w-full bg-[#1A1230] border border-purple-800/40 focus:border-purple-500 focus:bg-[#20153D] rounded-2xl px-4 py-3.5 text-white placeholder-purple-300/40 outline-none text-base transition-all shadow-inner"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-purple-300/70 mb-3">
                      Business Type:
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {[
                        { id: 'ecom', label: 'E-Commerce / Retail' },
                        { id: 'b2b', label: 'B2B Lead Generation' },
                        { id: 'saas', label: 'SaaS / Software' },
                        { id: 'local', label: 'Local Clinic / Service' },
                      ].map(type => (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() => setBusinessType(type.id)}
                          className={`p-3.5 rounded-2xl text-xs font-bold text-center border transition-all cursor-pointer ${
                            businessType === type.id
                              ? 'bg-purple-950/80 border-purple-500 text-white shadow-md shadow-purple-950'
                              : 'bg-[#1A1230] border-purple-900/40 text-purple-300/70 hover:text-white hover:bg-purple-950/40'
                          }`}
                        >
                          {type.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(2)}
                      className="flex items-center gap-2 purple-gradient-btn text-white font-semibold text-sm px-7 py-3 rounded-full transition-all cursor-pointer shadow-lg shadow-purple-950/80 border border-purple-400/20"
                    >
                      <span>{t.nextStep[lang]}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Spend & Campaign Types */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-base font-bold text-white mb-3">
                      {t.step2Title[lang]}
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {[
                        'Under €1,500/mo',
                        '€1,500 - €5,000/mo',
                        '€5,000 - €15,000/mo',
                        '€15,000+/mo',
                      ].map(spend => (
                        <button
                          key={spend}
                          type="button"
                          onClick={() => setMonthlySpend(spend)}
                          className={`p-3.5 rounded-2xl text-xs font-bold border transition-all cursor-pointer ${
                            monthlySpend === spend
                              ? 'bg-purple-950/80 border-purple-500 text-white shadow-md shadow-purple-950'
                              : 'bg-[#1A1230] border-purple-900/40 text-purple-300/70 hover:text-white hover:bg-purple-950/40'
                          }`}
                        >
                          {spend}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-base font-bold text-white mb-3">
                      {t.step3Title[lang]}
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { id: 'search', title: 'Google Search Ads (STAG/Phrase)' },
                        { id: 'display', title: 'Google Display & Retargeting' },
                        { id: 'shopping', title: 'Google Shopping / Merchant Center' },
                        { id: 'youtube', title: 'YouTube Ads / Demand Gen' },
                      ].map(item => {
                        const active = selectedChannels.includes(item.id);
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => toggleChannel(item.id)}
                            className={`p-3.5 rounded-2xl text-xs font-bold text-left border flex items-center justify-between transition-all cursor-pointer ${
                              active
                                ? 'bg-purple-950/80 border-purple-500 text-white shadow-md'
                                : 'bg-[#1A1230] border-purple-900/40 text-purple-300/70 hover:text-white hover:bg-purple-950/40'
                            }`}
                          >
                            <span>{item.title}</span>
                            <span className={`w-4 h-4 rounded flex items-center justify-center border text-[10px] ${
                              active ? 'bg-purple-600 border-purple-500 text-white' : 'border-purple-800'
                            }`}>
                              {active && '✓'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-4 flex justify-between">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(1)}
                      className="flex items-center gap-2 text-purple-300 hover:text-white font-semibold text-sm px-4 py-2.5 rounded-full transition-all cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>{t.prevStep[lang]}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setCurrentStep(3)}
                      className="flex items-center gap-2 purple-gradient-btn text-white font-semibold text-sm px-7 py-3 rounded-full transition-all cursor-pointer shadow-lg shadow-purple-950/80 border border-purple-400/20"
                    >
                      <span>{t.nextStep[lang]}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Tracking & Tech Stack */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-base font-bold text-white mb-2">
                      {t.step4Title[lang]}
                    </label>
                    <p className="text-xs text-purple-300/70 mb-4">
                      Select all tracking mechanisms currently active in your account:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { id: 'ga4-client', label: 'Standard Client-Side GA4' },
                        { id: 'enhanced-conv', label: 'Google Enhanced Conversions (Hashed Emails)' },
                        { id: 'server-gtm', label: 'Server-Side Google Tag Manager (GCP / Stape)' },
                        { id: 'crm-sync', label: 'CRM Offline Conversion Import (HubSpot / Pipedrive)' },
                        { id: 'consent-v2', label: 'Google Consent Mode v2 Verified' },
                        { id: 'unsure', label: 'Not sure / Need tracking audit' },
                      ].map(track => {
                        const active = selectedTracking.includes(track.id);
                        return (
                          <button
                            key={track.id}
                            type="button"
                            onClick={() => toggleTracking(track.id)}
                            className={`p-3.5 rounded-2xl text-xs font-bold text-left border flex items-center justify-between transition-all cursor-pointer ${
                              active
                                ? 'bg-emerald-950/80 border-emerald-500 text-white shadow-md'
                                : 'bg-[#1A1230] border-purple-900/40 text-purple-300/70 hover:text-white hover:bg-purple-950/40'
                            }`}
                          >
                            <span>{track.label}</span>
                            <span className={`w-4 h-4 rounded flex items-center justify-center border text-[10px] ${
                              active ? 'bg-emerald-600 border-emerald-500 text-white' : 'border-purple-800'
                            }`}>
                              {active && '✓'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-4 flex justify-between">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(2)}
                      className="flex items-center gap-2 text-purple-300 hover:text-white font-semibold text-sm px-4 py-2.5 rounded-full transition-all cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>{t.prevStep[lang]}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleGenerateScore}
                      className="flex items-center gap-2 purple-gradient-btn text-white font-bold text-sm px-8 py-3.5 rounded-full shadow-xl shadow-purple-950/80 active:scale-[0.98] transition-all cursor-pointer border border-purple-400/30"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>{t.generateDiagnosis[lang]}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Result Scorecard View */
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-purple-900/30">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold text-purple-300 mb-1">
                    <FileText className="w-4 h-4 text-purple-400" />
                    <span>Audit Diagnostic Generated for: {domain || 'Your Business'}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold font-display text-white">
                    {t.scoreTitle[lang]}
                  </h3>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="text-3xl font-extrabold font-display text-amber-400">
                      {score}<span className="text-base text-purple-400/50 font-normal">/100</span>
                    </div>
                    <div className="text-[11px] text-amber-300 font-bold">Optimization Grade: Needs Action</div>
                  </div>
                  <button
                    onClick={resetAudit}
                    className="text-xs text-purple-300 hover:text-white font-semibold underline cursor-pointer"
                  >
                    Retake
                  </button>
                </div>
              </div>

              {/* Estimated Waste Alert Box */}
              <div className="p-4 sm:p-5 rounded-2xl bg-amber-950/40 border border-amber-800/60 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
                    {t.estimatedWaste[lang]}
                  </div>
                  <div className="text-lg sm:text-xl font-bold text-white">
                    {estimatedWasteAmount} <span className="text-xs text-purple-200/70 font-normal">lost to untracked conversions and broad bidding leaks</span>
                  </div>
                </div>
              </div>

              {/* Critical optimization leaks list */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-purple-300/70 mb-3">
                  {t.keyLeakages[lang]}
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="p-4 rounded-2xl bg-[#1A1230] border border-purple-900/40 flex items-start gap-2.5">
                    <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-rose-300">Server-Side Tracking Missing</div>
                      <div className="text-[11px] text-purple-200/70 leading-relaxed mt-0.5">
                        Browser cookie loss drops ~25% of purchase signals, causing Google Smart Bidding to bid blind.
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#1A1230] border border-purple-900/40 flex items-start gap-2.5">
                    <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-rose-300">Unsegmented Campaign Structure</div>
                      <div className="text-[11px] text-purple-200/70 leading-relaxed mt-0.5">
                        High-margin and low-margin products sharing one budget causes algorithm to push cheap items.
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#1A1230] border border-purple-900/40 flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-amber-300">Loose Negative Keyword Exclusions</div>
                      <div className="text-[11px] text-purple-200/70 leading-relaxed mt-0.5">
                        Broad match terms trigger on non-buying research phrases, draining high-intent search budgets.
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#1A1230] border border-purple-900/40 flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-purple-300">Feed Quality & Title Enrichment</div>
                      <div className="text-[11px] text-purple-200/70 leading-relaxed mt-0.5">
                        Supplemental feed keyword expansion can immediately unlock +140% additional shopping impressions.
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Plan & Modal Trigger */}
              <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#1E1238] to-[#120B22] border border-purple-800/50 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
                <div className="space-y-1 text-center sm:text-left">
                  <div className="text-sm font-bold text-white">
                    Want the full 30-point manual inspection report?
                  </div>
                  <div className="text-xs text-purple-200/70">
                    We review search queries, Quality Scores, GMC feeds, and GA4 tag telemetry with zero obligations.
                  </div>
                </div>

                <button
                  id="audit-tool-request-full-report-btn"
                  onClick={() => onOpenFullAuditModal(domain, monthlySpend)}
                  className="shrink-0 flex items-center gap-2 purple-gradient-btn text-white font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-full shadow-lg shadow-purple-950/80 active:scale-[0.98] transition-all cursor-pointer border border-purple-400/20"
                >
                  <span>{t.requestFullPdf[lang]}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
