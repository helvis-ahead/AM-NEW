import React, { useState } from 'react';
import { translations } from '../translations';
import { Language } from '../types';
import { 
  Sparkles, 
  TrendingUp, 
  Target, 
  Layers, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  Eye, 
  Users, 
  RotateCcw,
  Sliders
} from 'lucide-react';

interface MetaAdsSectionProps {
  lang: Language;
  onOpenAuditModal: () => void;
  onNavigateToLandingPage?: () => void;
}

export const MetaAdsSection: React.FC<MetaAdsSectionProps> = ({ 
  lang, 
  onOpenAuditModal,
  onNavigateToLandingPage
}) => {
  const t = translations.metaAds;
  const [activeStrategy, setActiveStrategy] = useState<string>('asc');

  const strategies = [
    {
      id: 'asc',
      name: { en: 'Advantage+ Shopping (ASC+)', lv: 'Advantage+ Iepirkšanās (ASC+)' },
      badge: 'Machine Learning Scale',
      headline: { 
        en: 'AI-Powered Advantage+ Shopping Scaling', 
        lv: 'Mākslīgā Intelekta Advantage+ Kampaņu Mērogošana' 
      },
      desc: {
        en: 'Consolidated account architectures that leverage Meta’s advanced predictive AI models to discover high-value buyers across Facebook & Instagram with maximum budget efficiency.',
        lv: 'Konsolidēta konta struktūra, kas izmanto Meta jaunākos mašīnmācīšanās algoritmus, lai atrastu pircējus ar augstāko groza vērtību.'
      },
      points: {
        en: [
          'Consolidated campaign structure eliminating ad set cannibalization',
          'Existing vs. new customer budget capping to prevent wasteful retargeting',
          'Dynamic catalog ads (DPA) synced with real-time stock availability',
          'Weekly budget scaling rules based on MER (Marketing Efficiency Ratio)'
        ],
        lv: [
          'Kampaņu konsolidācija, kas novērš iekšējo auditoriju konkurenci',
          'Esošo un jauno klientu budžeta kontrole, lai netērētu naudu lieki',
          'Dinamiskās kataloga reklāmas (DPA), kas pielāgotas noliktavas atlikumiem',
          'Mērogošanas noteikumi, balstoties uz kopējo mārketinga efektivitāti (MER)'
        ]
      },
      metric: { label: { en: 'ROAS Lift', lv: 'ROAS Pieaugums' }, value: '+185%' }
    },
    {
      id: 'testing',
      name: { en: 'Creative Testing Matrix', lv: 'Radošo Materiālu Testēšana' },
      badge: 'Fatigue-Proof Creative',
      headline: { 
        en: 'High-Velocity Direct-Response Creative Pipeline', 
        lv: 'Nepārtraukta Pārdošanas Reklāmu Testēšanas Sistēma' 
      },
      desc: {
        en: 'Creative is the new targeting. We systematically produce and test 10–20 visual angles, hooks, and video formats per month to discover breakout winners before ad fatigue sets in.',
        lv: 'Radošais saturs ir jaunais mērķauditoriju filtrs. Mēs katru mēnesi testējam 10–20 dažādus video āķus un vizuāļus, lai atrastu ienesīgākos variantus.'
      },
      points: {
        en: [
          'Dynamic Creative Testing (DCT) sandboxes (3 hooks x 2 bodies x 2 CTAs)',
          'Pain-point, social-proof, and founder-story creative angles',
          'Native UGC video editing with high 3-second thumbstop rates',
          'Graduation protocol moving verified winning ads into scale campaigns'
        ],
        lv: [
          'Dinamiskā satura testēšana (DCT) ar dažādiem pirmo sekunžu āķiem',
          'Problem-solution, klientu atsauksmju un salīdzināšanas video leņķi',
          'Vertikālo video montāža ar augstu skatījumu noturības rādītāju',
          'Pārbaudīto uzvarētāju reklāmu tūlītēja pārcelšana uz galveno budžetu'
        ]
      },
      metric: { label: { en: '3s Hook Rate', lv: '3s Āķa Noturība' }, value: '44.6%' }
    },
    {
      id: 'capi',
      name: { en: 'Meta CAPI & Server Tracking', lv: 'Meta CAPI & Servera Uzskaite' },
      badge: '99.2% Data Accuracy',
      headline: { 
        en: 'Server-Side Conversions API (CAPI) Architecture', 
        lv: 'Server-Side Conversions API (CAPI) Datu Uzskaite' 
      },
      desc: {
        en: 'Bypass browser ad blockers and iOS 14.5+ signal loss. We route hashed customer events directly from your server to Meta for 9.0+ Event Quality Scores.',
        lv: 'Novērsiet datu zudumus pēc iOS privātuma ierobežojumiem. Mēs sūtām šifrētus pirkumu datus tieši no jūsu servera uz Meta ar 9.0+ kvalitātes vērtējumu.'
      },
      points: {
        en: [
          'Direct Cloud GTM & Meta Conversions API gateway setup',
          'Advanced event deduplication between browser pixel and server',
          'Customer Information Parameters (fbp, fbc, email hashing) for high match rates',
          'Custom offline purchase imports directly from CRM/POS'
        ],
        lv: [
          'Server-Side GTM un tieša Meta Conversions API integrācija',
          'Datu dublēšanās novēršana starp pārlūka pikseli un serveri',
          'Lietotāju datu šifrēšana maksimālai pirkumu sasaistei ar reklāmām',
          'Bezsaistes pirkumu un B2B darījumu imports no CRM sistēmas'
        ]
      },
      metric: { label: { en: 'Event Match Quality', lv: 'Datu Precizitāte' }, value: '9.4 / 10' }
    }
  ];

  const current = strategies.find(s => s.id === activeStrategy) || strategies[0];

  return (
    <section id="meta-ads" className="py-20 md:py-28 relative bg-[#06040B] border-t border-purple-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-950/80 border border-blue-800/50 text-xs font-bold uppercase tracking-wider text-blue-300 mb-3">
            <Target className="w-3.5 h-3.5 text-blue-400" />
            <span>{t.badge[lang]}</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            {t.title[lang]}
          </h2>
          <p className="text-purple-200/70 text-base sm:text-lg">
            {t.subtitle[lang]}
          </p>
        </div>

        {/* Strategy Switcher Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {strategies.map((strat) => {
            const isActive = activeStrategy === strat.id;
            return (
              <button
                key={strat.id}
                onClick={() => setActiveStrategy(strat.id)}
                className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold border transition-all cursor-pointer flex items-center gap-2 ${
                  isActive
                    ? 'bg-blue-600 border-blue-400 text-white shadow-xl shadow-blue-950/90 scale-105'
                    : 'bg-[#130D24] border-purple-900/40 text-purple-300/80 hover:text-white hover:bg-purple-950/40'
                }`}
              >
                <span>{strat.name[lang]}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-black/30 font-mono">
                  {strat.badge}
                </span>
              </button>
            );
          })}
        </div>

        {/* Deep Dive Card */}
        <div className="bg-[#130D24] rounded-3xl border border-blue-900/40 p-6 sm:p-10 shadow-2xl shadow-purple-950/90 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2 text-blue-400 font-mono text-xs font-bold uppercase tracking-wider">
                <Zap className="w-4 h-4" />
                <span>Verified Direct-Response Execution</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-white">
                {current.headline[lang]}
              </h3>

              <p className="text-sm sm:text-base text-purple-200/80 leading-relaxed">
                {current.desc[lang]}
              </p>

              <div className="space-y-3 pt-2">
                <div className="text-xs font-bold uppercase tracking-widest text-blue-300/70">
                  {lang === 'en' ? 'Core Execution Deliverables:' : 'Galvenie Ieguvumi & Risinājumi:'}
                </div>
                {current.points[lang].map((point, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-purple-100">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span className="leading-snug">{point}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  onClick={onOpenAuditModal}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-xs sm:text-sm px-7 py-3.5 rounded-full shadow-xl shadow-blue-950/80 active:scale-[0.98] transition-all cursor-pointer border border-blue-400/30 flex items-center gap-2"
                >
                  <span>{t.cta[lang]}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {onNavigateToLandingPage && (
                  <button
                    onClick={onNavigateToLandingPage}
                    className="text-xs sm:text-sm text-blue-300 hover:text-white font-semibold flex items-center gap-1.5 transition-colors cursor-pointer py-2 px-3"
                  >
                    <span>{lang === 'en' ? 'Explore Full Meta Ads Page' : 'Uzzināt Vairāk Par Meta Ads'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Right Metric Card */}
            <div className="lg:col-span-5 bg-[#0B0813] border border-blue-900/50 rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-purple-900/30">
                <span className="text-xs font-mono text-blue-300 font-bold uppercase">
                  Performance Guarantee
                </span>
                <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-800/40">
                  Target: 4.5x+ ROAS
                </span>
              </div>

              <div className="bg-[#1A1230] rounded-2xl p-5 border border-blue-900/40 text-center">
                <div className="text-xs uppercase font-mono text-purple-300/70 mb-1">
                  {current.metric.label[lang]}
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold font-display text-blue-400">
                  {current.metric.value}
                </div>
                <div className="text-[11px] text-purple-300/60 mt-1">
                  {lang === 'en' ? 'Average scaling phase improvement' : 'Vidējais pieaugums mērogošanas fāzē'}
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-[11px] font-mono uppercase text-blue-300/70 font-bold">
                  {lang === 'en' ? 'Platforms & Integrations:' : 'Integrācijas & Rīki:'}
                </div>
                <div className="flex flex-wrap gap-2">
                  {['Meta Advantage+ (ASC+)', 'Instagram Reels Ads', 'Conversions API (CAPI)', 'Shopify CAPI Gateway', 'Triple Whale / Northbeam'].map((tool, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-xl bg-[#1A1230] border border-purple-800/40 text-[11px] font-mono text-purple-200"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-blue-950/30 border border-blue-900/30 text-xs text-purple-200/80 flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0" />
                <span>
                  {lang === 'en'
                    ? 'Free Meta account audit & ad creative gap analysis delivered in 24 hours.'
                    : 'Bezmaksas Meta reklāmu audits un radošo materiālu analīze 24h laikā.'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
