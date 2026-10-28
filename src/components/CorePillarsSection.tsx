import React, { useState } from 'react';
import { translations } from '../translations';
import { Language } from '../types';
import { 
  Search, 
  Code, 
  TrendingUp, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  Zap, 
  ShoppingBag, 
  ShieldCheck, 
  Gauge, 
  ExternalLink,
  Layers
} from 'lucide-react';

interface CorePillarsSectionProps {
  lang: Language;
  onOpenAuditModal: (serviceName?: string) => void;
  onNavigateToService: (serviceKey: string) => void;
}

export const CorePillarsSection: React.FC<CorePillarsSectionProps> = ({
  lang,
  onOpenAuditModal,
  onNavigateToService,
}) => {
  const [activePillar, setActivePillar] = useState<string>('google-ads');

  const pillars = [
    {
      id: 'google-ads',
      serviceKey: 'google-ads',
      name: { en: '1. Google Ads & Shopping', lv: '1. Google Ads & Shopping' },
      shortTitle: { en: 'Google Ads & Shopping Feeds', lv: 'Google Ads un Preču Plūsmas' },
      badge: 'Core Pillar #1 • High Intent',
      icon: <Search className="w-5 h-5 text-purple-400" />,
      accentColor: 'border-purple-500/50 hover:border-purple-400',
      activeBg: 'bg-purple-600 border-purple-400 text-white',
      headline: {
        en: 'Capture High-Intent Buyers with Single-Theme Search & Margin-Tiered Feeds',
        lv: 'Piesaistiet Pircējus ar Precīzām Meklēšanas Kampaņām un Preču Plūsmām'
      },
      tagline: {
        en: 'We eliminate wasted budget with Single-Theme Ad Groups (STAG), margin-tiered Performance Max shopping feeds, and server-side GA4 conversion accuracy.',
        lv: 'Mēs novēršam liekus tēriņus ar precīzi strukturētām STAG kampaņām, pēc maržas segmentētām Google Shopping plūsmām un 99.8% precīzu datu uzskaiti.'
      },
      deliverables: {
        en: [
          'Single-Theme Ad Group (STAG) Search architecture with 10/10 Quality Scores',
          'Performance Max feeds segmented by product margin tiers (High-Margin vs Clearance)',
          'Server-Side GA4 & Enhanced Conversions for 99.8% accurate conversion signals',
          'Weekly negative keyword sculpting eliminating wasteful non-commercial clicks'
        ],
        lv: [
          'Augstas atdeves Google Search kampaņas ar 10/10 kvalitātes rādītājiem',
          'Performance Max kampaņas, kas segmentētas pēc reālās preču peļņas maržas',
          'Server-Side GA4 un paplašinātā konversiju uzskaite bez datu zudumiem',
          'Regulāra negatīvo atslēgvārdu atlase, lai netērētu budžetu liekiem klikšķiem'
        ]
      },
      metrics: [
        { label: { en: 'Average ROAS', lv: 'Vidējais ROAS' }, value: '5.4x' },
        { label: { en: 'CPA Reduction', lv: 'CPA Samazinājums' }, value: '-48%' }
      ],
      techBadges: ['Google Premier Partner', 'Search STAG', 'Performance Max', 'Server-Side GTM']
    },
    {
      id: 'web-development',
      serviceKey: 'web-development',
      name: { en: '2. Website Development & CRO', lv: '2. Mājaslapu Izstrāde & CRO' },
      shortTitle: { en: 'Conversion-Engineered Web Dev', lv: 'Mājaslapu & E-Veikalu Izstrāde' },
      badge: 'Core Pillar #2 • High Conversion',
      icon: <Code className="w-5 h-5 text-emerald-400" />,
      accentColor: 'border-emerald-500/50 hover:border-emerald-400',
      activeBg: 'bg-emerald-600 border-emerald-400 text-white',
      headline: {
        en: 'Lightning-Fast Shopify & Webflow Platforms Engineered for Maximum Checkout Velocity',
        lv: 'Zibenīgi E-Veikali un Mājaslapas ar 95+ Ātrumu un Vienkāršu Norēķinu'
      },
      tagline: {
        en: 'Even high-converting ads fail if your site is slow. We build custom Shopify and Webflow platforms with 1-step checkout, Montonio/Klarna, and automated parcel lockers.',
        lv: 'Pat labākā reklāma nestrādā, ja mājaslapa ir lēna. Mēs veidojam pielāgotus Shopify un Webflow risinājumus ar ātru 1-soļa apmaksu un Omniva/DPD moduli.'
      },
      deliverables: {
        en: [
          'Bespoke Shopify Liquid & Webflow themes with 98/100 PageSpeed scores',
          'Frictionless 1-step checkout with Montonio, Klarna, Stripe & Apple Pay',
          'Automated parcel locker syncing (Omniva, DPD, Unisend) with live tracking',
          'Dynamic slide-out cart with automated free-shipping thresholds & smart upsells'
        ],
        lv: [
          'Pielāgots dizains un koda izstrāde Shopify un Webflow ar 98/100 ātruma vērtējumu',
          'Vienkāršots 1-soļa checkout ar Montonio, Klarna, Stripe un Apple Pay',
          'Automatizēta Omniva un DPD pakomātu moduļu integrācija',
          'Dinamisks pirkumu grozs ar automātiskiem papildpārdošanas ieteikumiem'
        ]
      },
      metrics: [
        { label: { en: 'Mobile PageSpeed', lv: 'Mobilais Ātrums' }, value: '98/100' },
        { label: { en: 'Checkout Drop-Off', lv: 'Groza Pamešana' }, value: '-64%' }
      ],
      techBadges: ['Shopify Plus', 'Webflow CMS', '1-Step Checkout', 'Montonio & Omniva Sync']
    },
    {
      id: 'seo',
      serviceKey: 'seo',
      name: { en: '3. SEO & Organic Authority', lv: '3. SEO & Organiskā Autoritāte' },
      shortTitle: { en: 'Technical & Commercial SEO', lv: 'SEO Optimizācija' },
      badge: 'Core Pillar #3 • Compounding Growth',
      icon: <TrendingUp className="w-5 h-5 text-indigo-400" />,
      accentColor: 'border-indigo-500/50 hover:border-indigo-400',
      activeBg: 'bg-indigo-600 border-indigo-400 text-white',
      headline: {
        en: 'Dominate Top Organic Positions for Transactional Commercial Searches',
        lv: 'Ieņemiet Top 3 Pozīcijas Google Meklēšanā Komerciālajiem Atslēgvārdiem'
      },
      tagline: {
        en: 'Turn organic search into your most profitable revenue channel with green Core Web Vitals, commercial category clusters, and white-hat tier-1 editorial links.',
        lv: 'Padariet Google meklēšanu par pastāvīgu peļņas avotu ar tehniski nevainojamu koda ātrumu, pirkšanas atslēgvārdiem un uzticamām saitēm.'
      },
      deliverables: {
        en: [
          'Core Web Vitals technical optimization (95+ Mobile Google PageSpeed score)',
          'High-intent commercial keyword mapping & category schema architecture',
          'White-hat editorial link placements in authoritative media (DR 50–85+)',
          'Multilingual & international SEO architecture (Hreflang, ccTLD & geo-targeting)'
        ],
        lv: [
          'Tehniskā Core Web Vitals optimizācija (95+ Google PageSpeed mobilais ātrums)',
          'Pirkšanas atslēgvārdu atlase un e-veikala kategoriju strukturētie dati',
          'Augstas autoritātes saites vadošajos nozares portālos un ziņu medijos',
          'Starptautiskais un daudzvalodu SEO Baltijā, Skandināvijā un Eiropā'
        ]
      },
      metrics: [
        { label: { en: 'Top 3 Keyword Lift', lv: 'Top 3 Pozīcijas' }, value: '+310%' },
        { label: { en: 'Organic Revenue', lv: 'Organiskie Ieņēmumi' }, value: '+195%' }
      ],
      techBadges: ['Core Web Vitals', 'Schema JSON-LD', 'Digital PR', 'Multilingual Hreflang']
    }
  ];

  const current = pillars.find(p => p.id === activePillar) || pillars[0];

  return (
    <section id="core-pillars" className="py-20 md:py-28 relative bg-[#0B0813] border-t border-purple-950/60">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-purple-900/10 blur-[150px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header: The Google Growth Triad */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-950/80 border border-purple-800/50 text-xs font-bold uppercase tracking-wider text-purple-300 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>{lang === 'en' ? 'The Google Growth Triad' : 'Mūsu 3 Galvenie Pīlāri'}</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            {lang === 'en'
              ? 'Our 3 Core Growth Pillars'
              : 'Trīs Galvenie Izaugsmes Virzieni'}
          </h2>
          <p className="text-purple-200/70 text-base sm:text-lg">
            {lang === 'en'
              ? 'As a dedicated Google Growth Agency, we focus relentlessly on the three foundational pillars that drive predictable customer acquisition and scale e-commerce revenue.'
              : 'Kā Google izaugsmes aģentūra mēs primāri fokusējamies uz 3 pamata pīlāriem, kas nodrošina reālu klientu piesaisti un prognozējamu apgrozījumu.'}
          </p>
        </div>

        {/* 3 Prominent Pillar Cards Selection Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {pillars.map((pillar) => {
            const isActive = activePillar === pillar.id;
            return (
              <div
                key={pillar.id}
                onClick={() => setActivePillar(pillar.id)}
                className={`p-6 rounded-3xl border transition-all cursor-pointer flex flex-col justify-between ${
                  isActive
                    ? 'bg-[#180F30] border-purple-500 shadow-2xl shadow-purple-950/90 scale-[1.02]'
                    : 'bg-[#130D24] border-purple-900/40 hover:border-purple-700/60 hover:bg-[#160E2A]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-black/40 text-purple-300 border border-purple-800/40">
                      {pillar.badge}
                    </span>
                    <div className="p-2 rounded-xl bg-purple-950/60 border border-purple-800/40">
                      {pillar.icon}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold font-display text-white mb-2">
                    {pillar.shortTitle[lang]}
                  </h3>

                  <p className="text-xs text-purple-200/70 line-clamp-2 mb-4">
                    {pillar.tagline[lang]}
                  </p>
                </div>

                <div className="pt-4 border-t border-purple-900/30 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {pillar.metrics.map((m, idx) => (
                      <div key={idx}>
                        <span className="text-[10px] uppercase font-mono text-purple-300/60 block">{m.label[lang]}</span>
                        <span className="text-sm font-bold text-emerald-400">{m.value}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigateToService(pillar.serviceKey);
                    }}
                    className="p-2 rounded-xl bg-purple-950/80 hover:bg-purple-900 text-purple-200 hover:text-white transition-all text-xs font-semibold flex items-center gap-1 cursor-pointer border border-purple-800/40"
                    title={lang === 'en' ? 'Open Full Dedicated Landing Page' : 'Atvērt Pilno Lapu'}
                  >
                    <span>Page</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Pillar Deep-Dive Container */}
        <div className="bg-[#130D24] rounded-3xl border border-purple-800/50 p-6 sm:p-10 shadow-2xl shadow-purple-950/90 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-purple-950/80 text-purple-300 border border-purple-800/50">
                  {current.badge}
                </span>
                <span className="text-xs text-emerald-400 font-mono font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Verified Growth Framework
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display text-white leading-tight">
                {current.headline[lang]}
              </h3>

              <p className="text-sm sm:text-base text-purple-200/80 leading-relaxed">
                {current.tagline[lang]}
              </p>

              <div className="space-y-3 pt-2">
                <div className="text-xs font-bold uppercase tracking-widest text-purple-300/70">
                  {lang === 'en' ? 'Core Execution Deliverables:' : 'Galvenie Ieguvumi & Risinājumi:'}
                </div>
                {current.deliverables[lang].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-purple-100">
                    <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span className="leading-snug">{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => onOpenAuditModal(current.shortTitle.en)}
                  className="purple-gradient-btn text-white font-semibold text-xs sm:text-sm px-7 py-3.5 rounded-full shadow-xl shadow-purple-950/80 active:scale-[0.98] transition-all cursor-pointer border border-purple-400/30 flex items-center gap-2"
                >
                  <span>{translations.hero.ctaAudit[lang]}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => onNavigateToService(current.serviceKey)}
                  className="bg-[#1A1230] hover:bg-[#231842] text-purple-200 hover:text-white font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-full border border-purple-800/40 transition-all cursor-pointer flex items-center gap-2"
                >
                  <span>{lang === 'en' ? `Explore Full ${current.shortTitle.en} Page` : `Apskatīt ${current.shortTitle.lv} Lapu`}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-purple-400" />
                </button>
              </div>
            </div>

            {/* Right Metric Box */}
            <div className="lg:col-span-5 bg-[#0B0813] border border-purple-900/60 rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-purple-900/30">
                <span className="text-xs font-mono text-purple-300 font-bold uppercase">
                  Verified Outcome Benchmark
                </span>
                <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-800/40">
                  Targeted ROI
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {current.metrics.map((m, idx) => (
                  <div key={idx} className="bg-[#1A1230] rounded-2xl p-4 border border-purple-800/40 text-center">
                    <div className="text-xs uppercase font-mono text-purple-300/70 mb-1">
                      {m.label[lang]}
                    </div>
                    <div className="text-2xl sm:text-3xl font-extrabold font-display text-emerald-400">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <div className="text-[11px] font-mono uppercase text-purple-400/80 font-bold">
                  {lang === 'en' ? 'Certified Stack & Tooling:' : 'Sertificēti Rīki:'}
                </div>
                <div className="flex flex-wrap gap-2">
                  {current.techBadges.map((tool, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-xl bg-[#1A1230] border border-purple-800/40 text-xs font-mono text-purple-200"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-800/30 text-xs text-purple-200/80 flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>
                  {lang === 'en'
                    ? 'Includes free growth audit, complete account diagnostic & roadmap in 24 hours.'
                    : 'Ietver bezmaksas auditu, konta diagnostiku un rīcības plānu 24h laikā.'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
