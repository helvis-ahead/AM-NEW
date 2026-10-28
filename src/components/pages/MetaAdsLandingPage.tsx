import React, { useState } from 'react';
import { translations } from '../../translations';
import { Language } from '../../types';
import { 
  Target, 
  TrendingUp, 
  Layers, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  Sliders, 
  Eye, 
  ArrowLeft,
  Video,
  Database
} from 'lucide-react';

interface MetaAdsLandingPageProps {
  lang: Language;
  onOpenAuditModal: (serviceName?: string) => void;
  onNavigateHome: () => void;
  onNavigateToService: (serviceKey: string) => void;
}

export const MetaAdsLandingPage: React.FC<MetaAdsLandingPageProps> = ({
  lang,
  onOpenAuditModal,
  onNavigateHome,
  onNavigateToService,
}) => {
  const [activeTab, setActiveTab] = useState<string>('asc');

  const pillars = [
    {
      id: 'asc',
      name: { en: 'Advantage+ Shopping (ASC+)', lv: 'Advantage+ Iepirkšanās (ASC+)' },
      icon: <Zap className="w-5 h-5 text-blue-400" />,
      tag: 'Consolidated AI Architecture',
      title: {
        en: 'AI-Powered Advantage+ Shopping Scaling Across Facebook & Instagram',
        lv: 'Mākslīgā Intelekta Advantage+ Kampaņas Meta Ekosistēmā'
      },
      desc: {
        en: 'We eliminate audience cannibalization by deploying consolidated Advantage+ Shopping campaigns. Meta’s predictive machine learning finds net-new high-value buyers while strict custom audience exclusions protect profit margins.',
        lv: 'Mēs novēršam iekšējo konkurenci starp reklāmu kopām un izmantojam Advantage+ mašīnmācīšanos, lai atrastu jaunus pircējus ar augstāko groza vērtību.'
      },
      deliverables: {
        en: [
          'Consolidated ASC+ campaign architecture maximizing algorithmic learning speed',
          'Existing customer cap implementation to prevent burning budget on brand loyals',
          'Dynamic Product Ads (DPA) synced with Shopify catalog and live stock status',
          'Multi-country campaign segmentation by currency and shipping zone'
        ],
        lv: [
          'Konsolidēta ASC+ kampaņu struktūra ātrai algoritmu apmācībai',
          'Esošo pircēju budžeta griesti, lai neizšķērdētu naudu atkārtotiem pircējiem',
          'Dinamiskās produktu reklāmas (DPA), kas sinhronizētas ar e-veikala atlikumiem',
          'Starptautiskā kampaņu segmentācija pa tirgiem un valūtām'
        ]
      },
      metric: { label: { en: 'ASC+ ROAS Lift', lv: 'ROAS Pieaugums' }, value: '+185%' }
    },
    {
      id: 'testing',
      name: { en: 'Creative Testing Matrix', lv: 'Radošo Materiālu Testēšana' },
      icon: <Video className="w-5 h-5 text-indigo-400" />,
      tag: 'Direct-Response Pipeline',
      title: {
        en: 'High-Velocity Creative Pipeline: Testing 10–20 Video Angles Per Month',
        lv: 'Nepārtraukta Pārdošanas Reklāmu Testēšana: 10–20 Jauni Video Mēnesī'
      },
      desc: {
        en: 'In modern Meta advertising, creative is the primary targeting variable. We systematically test hooks, problem-solution angles, and visual aesthetics, graduating verified winners to scale campaigns.',
        lv: 'Mūsdienu Meta reklāmās radošais saturs nosaka visu. Mēs sistemātiski testējam āķus, klientu problēmu risinājumus un vizuālos formātus, uzvarētājus pārceļot uz mērogošanu.'
      },
      deliverables: {
        en: [
          'Dynamic Creative Testing (DCT) sandboxes (3 hooks x 2 visual bodies x 2 CTAs)',
          'Pain-point, social-proof, unboxing, and founder-story ad formats',
          'Native vertical UGC editing optimized for 3-second hook retention (>40%)',
          'Systematic creative graduation protocol into main scale ad sets'
        ],
        lv: [
          'Dinamiskā satura testēšana (3 dažādi āķi x 2 video x 2 aicinājumi)',
          'Problēmu risināšanas, klientu atsauksmju un izpakošanas video formāti',
          'Vertikālo video montāža ar 40%+ pirmo 3 sekunžu noturības rādītāju',
          'Pārbaudīto uzvarētāju reklāmu tūlītēja pārcelšana uz galveno budžetu'
        ]
      },
      metric: { label: { en: '3s Hook Rate', lv: '3s Āķa Noturība' }, value: '44.6%' }
    },
    {
      id: 'capi',
      name: { en: 'Meta CAPI & Server Tracking', lv: 'Meta CAPI & Servera Uzskaite' },
      icon: <Database className="w-5 h-5 text-teal-400" />,
      tag: '9.4/10 Event Match Quality',
      title: {
        en: 'Server-Side Conversions API (CAPI) Recovering Lost Purchase Signals',
        lv: 'Server-Side Conversions API (CAPI) Pirkumu Datu Atgūšanai'
      },
      desc: {
        en: 'Browser tracking alone loses 20–35% of conversion events due to iOS privacy policies and ad blockers. We engineer server-to-server CAPI routing for pristine attribution.',
        lv: 'Pārlūka pikseļi zaudē 20–35% pirkumu datu pēc iOS privātuma izmaiņām. Mēs ieviešam server-to-server CAPI uzskaiti, kas atdod Meta algoritmiem pilnu ainu.'
      },
      deliverables: {
        en: [
          'Server-Side GTM & Meta Conversions API Gateway implementation',
          'Event deduplication preventing double-counted purchases and revenue',
          'Advanced user data matching parameters (fbp, fbc, hashed emails)',
          'Offline CRM and POS purchase imports to measure high-ticket lifetime value'
        ],
        lv: [
          'Server-Side GTM un Meta Conversions API Gateway uzstādīšana',
          'Datu dublēšanās novēršana starp pārlūku un serveri',
          'Lietotāju datu šifrēšana maksimālai pirkumu piesaistei reklāmām',
          'Bezsaistes pirkumu un B2B darījumu imports no CRM sistēmas'
        ]
      },
      metric: { label: { en: 'Data Recovery', lv: 'Atgūtie Dati' }, value: '+34%' }
    }
  ];

  const current = pillars.find(p => p.id === activeTab) || pillars[0];

  return (
    <div className="min-h-screen bg-[#06040B] text-white pt-24 pb-20">
      {/* Navigation Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 py-3 px-5 rounded-2xl bg-[#130D24] border border-purple-900/40">
          <button
            onClick={onNavigateHome}
            className="flex items-center gap-2 text-xs sm:text-sm text-purple-300 hover:text-white font-medium transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{translations.nav.backToHome[lang]}</span>
          </button>

          <div className="flex items-center gap-2 text-xs text-purple-300/70 font-mono">
            <span>Growth Multipliers</span>
            <span>/</span>
            <span className="text-white font-bold">Meta Ads (Facebook & Instagram)</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-20">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-950/80 border border-blue-800/50 text-xs font-bold uppercase tracking-wider text-blue-300 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>Paid Social Growth Engine</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12] mb-6">
            <span>{lang === 'en' ? 'Scale Direct-Response Customer Acquisition on ' : 'Mērogojiet Pārdošanu '}</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-200">
              Facebook & Instagram
            </span>
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-purple-200/80 leading-relaxed mb-8 max-w-3xl mx-auto">
            {lang === 'en'
              ? 'Pairing Google’s high-intent search capture with Meta’s visual demand engine. We deploy Advantage+ Shopping campaigns, high-velocity creative testing matrices, and robust Conversions API server tracking.'
              : 'Apvienojiet Google meklēšanas pieprasījumu ar Meta vizuālās uzmanības jaudu. Mēs ieviešam Advantage+ iepirkšanās kampaņas, dinamisku video reklāmu testēšanu un Conversions API servera uzskaiti.'}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <button
              onClick={() => onOpenAuditModal('Meta Ads (FB & IG)')}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm px-8 py-4 rounded-full shadow-xl shadow-blue-950/80 active:scale-[0.98] transition-all cursor-pointer border border-blue-400/30 flex items-center gap-2"
            >
              <span>{lang === 'en' ? 'Request Free Meta Ads Audit' : 'Pieteikt Bezmaksas Meta Auditu'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#130D24] border border-blue-800/40 text-xs font-mono text-blue-300">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
              <span>CAPI Health & Creative Audit in 24h</span>
            </div>
          </div>

          {/* 4 Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-[#130D24] border border-purple-900/40 text-center">
              <div className="text-xs uppercase font-mono text-purple-300/70 font-semibold">{lang === 'en' ? 'Average Meta ROAS' : 'Vidējais Meta ROAS'}</div>
              <div className="text-3xl font-extrabold font-display text-blue-400 mt-1">4.85x</div>
              <div className="text-[11px] text-purple-300/60 mt-0.5">{lang === 'en' ? 'On e-commerce DTC' : 'E-komercijas kontos'}</div>
            </div>

            <div className="p-5 rounded-2xl bg-[#130D24] border border-purple-900/40 text-center">
              <div className="text-xs uppercase font-mono text-purple-300/70 font-semibold">{lang === 'en' ? 'CPA Reduction' : 'CPA Samazinājums'}</div>
              <div className="text-3xl font-extrabold font-display text-purple-200 mt-1">-42%</div>
              <div className="text-[11px] text-purple-300/60 mt-0.5">{lang === 'en' ? 'Via DCT testing' : 'Ar satura testēšanu'}</div>
            </div>

            <div className="p-5 rounded-2xl bg-[#130D24] border border-purple-900/40 text-center">
              <div className="text-xs uppercase font-mono text-purple-300/70 font-semibold">{lang === 'en' ? 'Event Match Quality' : 'Datu Precizitāte'}</div>
              <div className="text-3xl font-extrabold font-display text-emerald-400 mt-1">9.4/10</div>
              <div className="text-[11px] text-purple-300/60 mt-0.5">Meta CAPI Server-Side</div>
            </div>

            <div className="p-5 rounded-2xl bg-[#130D24] border border-purple-900/40 text-center">
              <div className="text-xs uppercase font-mono text-purple-300/70 font-semibold">{lang === 'en' ? 'Creative Testing' : 'Radošie Testi'}</div>
              <div className="text-3xl font-extrabold font-display text-indigo-300 mt-1">15+ / mo</div>
              <div className="text-[11px] text-purple-300/60 mt-0.5">{lang === 'en' ? 'Fresh ad variations' : 'Jaunas reklāmas mēnesī'}</div>
            </div>
          </div>
        </div>
      </div>

      {/* 3 Pillars Deep Dive */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mb-3">
            {lang === 'en' ? 'Our Meta Scaling Methodology' : 'Mūsu Meta Mērogošanas Metodika'}
          </h2>
          <p className="text-purple-200/70 text-sm sm:text-base">
            {lang === 'en'
              ? 'Consolidated account structures, relentless creative testing, and pristine server-side attribution.'
              : 'Konsolidēta konta struktūra, nepārtraukta video testēšana un precīza servera puses uzskaite.'}
          </p>
        </div>

        {/* Tab Selectors */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          {pillars.map((pillar) => {
            const isActive = activeTab === pillar.id;
            return (
              <button
                key={pillar.id}
                onClick={() => setActiveTab(pillar.id)}
                className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold border transition-all cursor-pointer flex items-center gap-2 ${
                  isActive
                    ? 'bg-blue-600 border-blue-400 text-white shadow-xl shadow-blue-950/90 scale-105'
                    : 'bg-[#130D24] border-purple-900/40 text-purple-300/80 hover:text-white hover:bg-purple-950/40'
                }`}
              >
                <span>{pillar.icon}</span>
                <span>{pillar.name[lang]}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tab Box */}
        <div className="bg-[#130D24] rounded-3xl border border-blue-900/50 p-6 sm:p-10 shadow-2xl shadow-purple-950/90">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-blue-950/80 text-blue-300 border border-blue-800/50">
                  {current.tag}
                </span>
                <span className="text-xs text-blue-400 font-mono flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> High Velocity Testing
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-white">
                {current.title[lang]}
              </h3>

              <p className="text-sm sm:text-base text-purple-200/80 leading-relaxed">
                {current.desc[lang]}
              </p>

              <div className="space-y-3 pt-2">
                <div className="text-xs font-bold uppercase tracking-widest text-blue-300/70">
                  {lang === 'en' ? 'Deliverables & Execution:' : 'Izpilde & Ieguvumi:'}
                </div>
                {current.deliverables[lang].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-purple-100">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span className="leading-snug">{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <button
                  onClick={() => onOpenAuditModal(`Meta Ads (${current.name.en})`)}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-xs sm:text-sm px-7 py-3.5 rounded-full shadow-xl shadow-blue-950/80 active:scale-[0.98] transition-all cursor-pointer border border-blue-400/30 flex items-center gap-2"
                >
                  <span>{lang === 'en' ? `Get Free ${current.name.en} Strategy` : `Pieteikt ${current.name.lv} Auditu`}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Metric Box */}
            <div className="lg:col-span-5 bg-[#0B0813] border border-blue-900/60 rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-purple-900/30">
                <span className="text-xs font-mono text-blue-300 font-bold uppercase">
                  Scaling Benchmark
                </span>
                <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-800/40">
                  Direct Response Focus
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
                  {lang === 'en' ? 'Achieved within 60 days' : 'Sasniegts pirmajās 60 dienās'}
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-[11px] font-mono uppercase text-blue-300/70 font-bold">
                  {lang === 'en' ? 'Integrations & Stack:' : 'Rīki & Tehnoloģijas:'}
                </div>
                <div className="flex flex-wrap gap-2">
                  {['Meta Advantage+ (ASC+)', 'Conversions API (CAPI)', 'Instagram Reels & Stories', 'Dynamic Creative Testing', 'Triple Whale Attribution'].map((tool, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-xl bg-[#1A1230] border border-purple-800/40 text-xs font-mono text-purple-200"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-blue-950/40 border border-blue-800/30 text-xs text-purple-200/80 flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-blue-400 shrink-0" />
                <span>
                  {lang === 'en'
                    ? 'Includes full ad account audit, pixel health review & top 5 creative hook concepts.'
                    : 'Ietver konta auditu, CAPI pārbaudi un 5 gatavu reklāmas video ideju analīzi.'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cross-Link Other Services */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-purple-950/60 pt-12">
        <div className="text-center mb-8">
          <div className="text-xs font-mono uppercase text-purple-400 font-bold mb-1">
            {lang === 'en' ? 'Full Marketing Stack' : 'Citi Pakalpojumi'}
          </div>
          <h4 className="text-lg font-bold text-white">
            {lang === 'en' ? 'Explore Other Growth Capabilities' : 'Apskatiet Citus Pakalpojumus'}
          </h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {[
            { id: 'google-ads', name: { en: 'Google Ads & Shopping', lv: 'Google Ads Reklāmas' }, desc: '5.4x average ROAS & high intent' },
            { id: 'web-development', name: { en: 'Website Dev & CRO', lv: 'Mājaslapu Izstrāde' }, desc: '98/100 PageSpeed & 1-step checkout' },
            { id: 'seo', name: { en: 'SEO Domination', lv: 'SEO Optimizācija' }, desc: 'Core Web Vitals & organic rankings' },
            { id: 'email-marketing', name: { en: 'Klaviyo Email Flows', lv: 'E-pastu Mārketings' }, desc: '32%+ store revenue on autopilot' },
            { id: 'content-filming', name: { en: 'Video Filming & UGC', lv: 'Video Filmēšana' }, desc: 'Direct-response 4K shoots & UGC' },
          ].map((srv) => (
            <div
              key={srv.id}
              onClick={() => onNavigateToService(srv.id)}
              className="p-4 rounded-2xl bg-[#130D24] border border-purple-900/40 hover:border-blue-600/70 hover:bg-[#1A1230] transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="text-xs font-bold text-white mb-0.5">{srv.name[lang]}</div>
                <div className="text-[11px] text-purple-300/70">{srv.desc}</div>
              </div>
              <div className="mt-3 text-[10px] font-mono text-blue-400 flex items-center gap-1 font-bold">
                <span>View Page</span>
                <ArrowRight className="w-3 h-3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
