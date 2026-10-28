import React, { useState } from 'react';
import { translations } from '../../translations';
import { Language } from '../../types';
import { 
  Search, 
  ShoppingBag, 
  BarChart3, 
  Video, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  TrendingUp, 
  Zap, 
  Target, 
  ExternalLink,
  Sliders,
  DollarSign,
  ArrowLeft
} from 'lucide-react';

interface GoogleAdsLandingPageProps {
  lang: Language;
  onOpenAuditModal: (serviceName?: string) => void;
  onNavigateHome: () => void;
  onNavigateToService: (serviceKey: string) => void;
}

export const GoogleAdsLandingPage: React.FC<GoogleAdsLandingPageProps> = ({
  lang,
  onOpenAuditModal,
  onNavigateHome,
  onNavigateToService,
}) => {
  const [activeTab, setActiveTab] = useState<string>('search');
  const [targetSpend, setTargetSpend] = useState<number>(3500);
  const [estimatedRoas, setEstimatedRoas] = useState<number>(4.8);

  const pillars = [
    {
      id: 'search',
      name: { en: 'Google Search & STAG Campaigns', lv: 'Google Search & STAG Kampaņas' },
      icon: <Search className="w-5 h-5 text-purple-400" />,
      tag: '10/10 Quality Scores',
      title: {
        en: 'Capture High-Intent Commercial Searches with Maximum Click Efficiency',
        lv: 'Ieņemiet Pirmās Pozīcijas Meklēšanā ar Maksimālu Klikšķu Efektivitāti'
      },
      desc: {
        en: 'We eliminate wasted budget by structuring laser-focused Single-Theme Ad Groups (STAG). Each ad copy speaks directly to the exact search query with dynamic customizers and strict negative keyword sculpting.',
        lv: 'Mēs novēršam liekus tēriņus ar precīzi strukturētām Single-Theme Ad Groups (STAG). Katrs reklāmas teksts precīzi atbilst meklētajam vārdam ar dinamiskajiem parametriem un iknedēļas negatīvo vārdu atlasi.'
      },
      deliverables: {
        en: [
          'Granular STAG keyword architecture with strict phrase & exact matching',
          'Weekly automated negative keyword mining and search term scrubbing',
          'Responsive Search Ads (RSA) with 90%+ ad strength & high click-through rates',
          'Competitor brand conquesting and defensive brand search safeguarding'
        ],
        lv: [
          'Granulāra STAG atslēgvārdu struktūra ar precīzo un frāzes atbilstību',
          'Iknedēļas negatīvo atslēgvārdu filtrēšana no reālajiem meklēšanas vaicājumiem',
          'Responsīvās meklēšanas reklāmas (RSA) ar 90%+ kvalitātes novērtējumu',
          'Zīmola aizsardzības kampaņas un konkurentu meklējumu piesaiste'
        ]
      },
      metric: { label: { en: 'Search ROAS', lv: 'Search ROAS' }, value: '5.8x' }
    },
    {
      id: 'shopping',
      name: { en: 'Performance Max & Merchant Feeds', lv: 'Performance Max & Preču Plūsmas' },
      icon: <ShoppingBag className="w-5 h-5 text-emerald-400" />,
      tag: 'Margin-Tiered Feeds',
      title: {
        en: 'Automate High-Margin Product Sales with Segmented Feed Intelligence',
        lv: 'Pārdodiet Ienesīgākās Preces ar Segmentētām Merchant Plūsmām'
      },
      desc: {
        en: 'Don’t bid blindly on your entire catalog. We segment feeds using Custom Labels (High Margin, Best Sellers, Seasonal, Clearance) and pair Performance Max with strict target ROAS guardrails.',
        lv: 'Netērējiet budžetu vienādi visām precēm. Mēs sadalām preču plūsmu ar Custom Labels pēc faktiskās peļņas maržas, pieprasījuma ātruma un sezonas.'
      },
      deliverables: {
        en: [
          'Merchant Center title enrichment with high-volume search attributes',
          'Custom Label margin segmentation (Tier 1 High-Margin vs. Clearance)',
          'Asset group creative testing for Performance Max (visuals, headlines, videos)',
          'Exclusion of cannibalistic brand search queries from PMax campaigns'
        ],
        lv: [
          'Preču nosaukumu papildināšana ar meklētākajiem vārdiem un atribūtiem',
          'Custom Label segmentācija pēc reālās peļņas maržas un pieprasījuma',
          'Performance Max vizuālo un video materiālu sistemātiska testēšana',
          'Zīmola vārdu izslēgšana no PMax, lai netērētu budžetu esošajiem pircējiem'
        ]
      },
      metric: { label: { en: 'Shopping Revenue Lift', lv: 'E-veikala Apgrozījums' }, value: '+240%' }
    },
    {
      id: 'tracking',
      name: { en: 'GA4 Server-Side & Consent Mode v2', lv: 'GA4 Server-Side & Consent Mode v2' },
      icon: <BarChart3 className="w-5 h-5 text-blue-400" />,
      tag: '99.8% Data Accuracy',
      title: {
        en: 'Bulletproof Conversion Attribution Feeding Google AI Accurate Data',
        lv: 'Nevainojama Konversiju Uzskaite Google AI Algoritmu Precizitātei'
      },
      desc: {
        en: 'Smart Bidding is only as smart as the data you feed it. We implement Server-Side Google Tag Manager, Enhanced Conversions, and Consent Mode v2 to capture every lost transaction.',
        lv: 'Viedā solīšana darbojas tik labi, cik precīzi ir dati. Mēs ieviešam Server-Side GTM, paplašināto konversiju uzskaiti un Consent Mode v2 datu atgūšanai.'
      },
      deliverables: {
        en: [
          'Server-Side GTM hosted on Google Cloud infrastructure',
          'Enhanced Conversions for accurate purchase and qualified lead matching',
          'Google Consent Mode v2 full compliance with zero data discrepancies',
          'Offline Conversion Imports (OCI) syncing CRM deals and actual revenue'
        ],
        lv: [
          'Server-Side GTM uzstādīšana uz Google Cloud infrastruktūras',
          'Paplašinātā konversiju uzskaite pirkumu un pieteikumu fiksēšanai',
          'Pilna Google Consent Mode v2 atbilstība un juridisko prasību ievērošana',
          'Bezsaistes konversiju imports no CRM par reālajiem noslēgtajiem darījumiem'
        ]
      },
      metric: { label: { en: 'Conversion Recovery', lv: 'Atgūtie Dati' }, value: '+28%' }
    },
    {
      id: 'youtube',
      name: { en: 'YouTube & Demand Gen Ads', lv: 'YouTube & Demand Gen Reklāmas' },
      icon: <Video className="w-5 h-5 text-fuchsia-400" />,
      tag: 'Visual Scalability',
      title: {
        en: 'Create Massive Brand Demand Across YouTube Shorts & Google Discover',
        lv: 'Piesaistiet Jaunus Pircējus YouTube Shorts un Google Discover'
      },
      desc: {
        en: 'When search volume hits a ceiling in your region, YouTube Action campaigns and vertical Shorts create new buyer intent with custom affinity targeting.',
        lv: 'Kad meklējumu skaits tirgū sasniedz robežu, YouTube video reklāmas un Shorts formāti rada jaunu pieprasījumu un paplašina jūsu tirgus daļu.'
      },
      deliverables: {
        en: [
          'Direct-response vertical YouTube Shorts creative testing',
          'Video Action Campaigns (VAC) optimized for immediate checkout',
          'In-market and custom intent audience segmentation based on search history',
          'View-through and assisted conversion tracking in Looker Studio'
        ],
        lv: [
          'Vertikālie YouTube Shorts video ar pārdošanas aicinājumiem',
          'Video Action kampaņas ar tiešu novirzīšanu uz pirkumu grozu',
          'Mērķauditoriju atlase pēc lietotāju meklēšanas vēstures Google',
          'Skatījumu un ietekmēto konversiju uzskaite vadības atskaitēs'
        ]
      },
      metric: { label: { en: 'CPA vs Benchmark', lv: 'CPA Samazinājums' }, value: '-35%' }
    }
  ];

  const currentPillar = pillars.find(p => p.id === activeTab) || pillars[0];
  const projectedRevenue = Math.round(targetSpend * estimatedRoas);
  const projectedProfit = Math.round(projectedRevenue - targetSpend);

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
            <span>Google Growth Agency</span>
            <span>/</span>
            <span className="text-white font-bold">Google Ads & Shopping</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-20">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-950/80 border border-purple-800/50 text-xs font-bold uppercase tracking-wider text-purple-300 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>Google Premier Growth Specialization</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12] mb-6">
            <span>{lang === 'en' ? 'Turn High-Intent Google Searches Into ' : 'Pārvērtiet Google Meklējumus '}</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-violet-300 to-purple-200">
              {lang === 'en' ? 'Predictable, Scalable Revenue' : 'Prognozējamā Peļņā'}
            </span>
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-purple-200/80 leading-relaxed mb-8 max-w-3xl mx-auto">
            {lang === 'en'
              ? 'We don’t burn budget on broad keywords. We architect laser-targeted Single-Theme Ad Groups, margin-segmented Performance Max shopping feeds, and server-side GA4 tracking that deliver verified 4.5x–8.0x ROAS.'
              : 'Mēs neizšķērdējam budžetu vispārīgos vārdos. Mēs veidojam precīzas STAG kampaņas, pēc peļņas maržām segmentētas Google Shopping plūsmas un server-side GA4 uzskaiti ar 4.5x–8.0x vidējo ROAS.'}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <button
              onClick={() => onOpenAuditModal('Google Ads')}
              className="purple-gradient-btn text-white font-semibold text-sm px-8 py-4 rounded-full shadow-xl shadow-purple-950/80 active:scale-[0.98] transition-all cursor-pointer border border-purple-400/30 flex items-center gap-2"
            >
              <span>{lang === 'en' ? 'Claim Free 30-Point Google Ads Audit' : 'Pieteikt Bezmaksas Google Ads Auditu'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#130D24] border border-purple-800/40 text-xs font-mono text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>24h Audit Delivery Guarantee</span>
            </div>
          </div>

          {/* 4 Metric Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-[#130D24] border border-purple-900/40 text-center">
              <div className="text-xs uppercase font-mono text-purple-300/70 font-semibold">{lang === 'en' ? 'Average Client ROAS' : 'Vidējais Klientu ROAS'}</div>
              <div className="text-3xl font-extrabold font-display text-emerald-400 mt-1">5.42x</div>
              <div className="text-[11px] text-purple-300/60 mt-0.5">{lang === 'en' ? 'Across 40+ ad accounts' : '40+ aktīvos kontos'}</div>
            </div>

            <div className="p-5 rounded-2xl bg-[#130D24] border border-purple-900/40 text-center">
              <div className="text-xs uppercase font-mono text-purple-300/70 font-semibold">{lang === 'en' ? 'CPA Reduction' : 'CPA Samazinājums'}</div>
              <div className="text-3xl font-extrabold font-display text-purple-200 mt-1">-48%</div>
              <div className="text-[11px] text-purple-300/60 mt-0.5">{lang === 'en' ? 'Through STAG structuring' : 'Ar STAG arhitektūru'}</div>
            </div>

            <div className="p-5 rounded-2xl bg-[#130D24] border border-purple-900/40 text-center">
              <div className="text-xs uppercase font-mono text-purple-300/70 font-semibold">{lang === 'en' ? 'Managed Ad Spend' : 'Pārvaldītais Budžets'}</div>
              <div className="text-3xl font-extrabold font-display text-white mt-1">€14.8M+</div>
              <div className="text-[11px] text-purple-300/60 mt-0.5">{lang === 'en' ? 'In EU & Nordic markets' : 'Baltijā un Eiropā'}</div>
            </div>

            <div className="p-5 rounded-2xl bg-[#130D24] border border-purple-900/40 text-center">
              <div className="text-xs uppercase font-mono text-purple-300/70 font-semibold">{lang === 'en' ? 'Partner Status' : 'Partnera Statuss'}</div>
              <div className="text-3xl font-extrabold font-display text-purple-300 mt-1">Premier</div>
              <div className="text-[11px] text-purple-300/60 mt-0.5">{lang === 'en' ? 'Google Certified' : 'Sertificēts Partneris'}</div>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Pillars Interactive Tab Showcase */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mb-3">
            {lang === 'en' ? 'Our 4-Pillar Google Growth Architecture' : 'Mūsu 4 Pīlāru Google Izaugsmes Sistēma'}
          </h2>
          <p className="text-purple-200/70 text-sm sm:text-base">
            {lang === 'en'
              ? 'Every campaign is built on engineered discipline, data accuracy, and commercial intent.'
              : 'Katra kampaņa tiek veidota uz precīziem datiem, peļņas maržām un augsta pirkšanas nodoma atslēgvārdiem.'}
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
                    ? 'bg-purple-600 border-purple-400 text-white shadow-xl shadow-purple-950/90 scale-105'
                    : 'bg-[#130D24] border-purple-900/40 text-purple-300/80 hover:text-white hover:bg-purple-950/40'
                }`}
              >
                <span>{pillar.icon}</span>
                <span>{pillar.name[lang]}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tab Content Card */}
        <div className="bg-[#130D24] rounded-3xl border border-purple-800/50 p-6 sm:p-10 shadow-2xl shadow-purple-950/90">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-purple-950/80 text-purple-300 border border-purple-800/50">
                  {currentPillar.tag}
                </span>
                <span className="text-xs text-emerald-400 font-mono flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Certified Methodology
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-white">
                {currentPillar.title[lang]}
              </h3>

              <p className="text-sm sm:text-base text-purple-200/80 leading-relaxed">
                {currentPillar.desc[lang]}
              </p>

              <div className="space-y-3 pt-2">
                <div className="text-xs font-bold uppercase tracking-widest text-purple-300/70">
                  {lang === 'en' ? 'Included Deliverables & Strategy:' : 'Iekļautie Risinājumi & Stratēģija:'}
                </div>
                {currentPillar.deliverables[lang].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-purple-100">
                    <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span className="leading-snug">{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <button
                  onClick={() => onOpenAuditModal(`Google Ads (${currentPillar.name.en})`)}
                  className="purple-gradient-btn text-white font-semibold text-xs sm:text-sm px-7 py-3.5 rounded-full shadow-xl shadow-purple-950/80 active:scale-[0.98] transition-all cursor-pointer border border-purple-400/30 flex items-center gap-2"
                >
                  <span>{lang === 'en' ? `Get Free ${currentPillar.name.en} Plan` : `Pieteikt ${currentPillar.name.lv} Auditu`}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Metric Card */}
            <div className="lg:col-span-5 bg-[#0B0813] border border-purple-900/60 rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-purple-900/30">
                <span className="text-xs font-mono text-purple-300 font-bold uppercase">
                  Verified Outcome Benchmark
                </span>
                <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-800/40">
                  90-Day Target
                </span>
              </div>

              <div className="bg-[#1A1230] rounded-2xl p-5 border border-purple-800/40 text-center">
                <div className="text-xs uppercase font-mono text-purple-300/70 mb-1">
                  {currentPillar.metric.label[lang]}
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold font-display text-emerald-400">
                  {currentPillar.metric.value}
                </div>
                <div className="text-[11px] text-purple-300/60 mt-1">
                  {lang === 'en' ? 'Measured across scaled accounts' : 'Vidējais pieaugums mērogošanas periodā'}
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-[11px] font-mono uppercase text-purple-400/80 font-bold">
                  {lang === 'en' ? 'Certified Tooling & Integrations:' : 'Sertificēti Rīki & Integrācijas:'}
                </div>
                <div className="flex flex-wrap gap-2">
                  {['Google Search STAG', 'Performance Max', 'Google Merchant Center', 'GA4 Server-Side GTM', 'Consent Mode v2', 'Looker Studio AI'].map((tool, idx) => (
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
                    ? 'Includes zero-risk audit, 30-day roadmap & conversion tracking verification.'
                    : 'Ietver bezmaksas kampaņu auditu, 30 dienu plānu un konversiju pārbaudi.'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Revenue & ROAS Simulator */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="bg-[#130D24] rounded-3xl border border-purple-800/50 p-6 sm:p-8 shadow-2xl shadow-purple-950/80">
          <div className="text-center max-w-2xl mx-auto mb-6">
            <span className="text-xs font-mono text-purple-400 uppercase tracking-wider font-bold">
              {lang === 'en' ? 'Interactive Growth Projection' : 'Interaktīva Izaugsmes Prognoze'}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
              {lang === 'en' ? 'Calculate Your Google Ads Revenue Potential' : 'Aprēķiniet Savu Google Ads Ieņēmumu Potenciālu'}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-purple-300/80">{lang === 'en' ? 'Monthly Ad Spend:' : 'Mēneša Reklāmas Budžets:'}</span>
                <span className="text-white font-bold">€{targetSpend.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="500"
                max="25000"
                step="250"
                value={targetSpend}
                onChange={(e) => setTargetSpend(Number(e.target.value))}
                className="w-full h-2 bg-purple-950 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-purple-300/80">{lang === 'en' ? 'Target ROAS:' : 'Mērķa ROAS:'}</span>
                <span className="text-emerald-400 font-bold">{estimatedRoas.toFixed(1)}x</span>
              </div>
              <input
                type="range"
                min="2.0"
                max="8.0"
                step="0.1"
                value={estimatedRoas}
                onChange={(e) => setEstimatedRoas(Number(e.target.value))}
                className="w-full h-2 bg-purple-950 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 p-5 rounded-2xl bg-[#0B0813] border border-purple-900/40 text-center mb-6">
            <div>
              <div className="text-xs uppercase font-mono text-purple-300/70">
                {lang === 'en' ? 'Projected Monthly Revenue' : 'Prognozētie Mēneša Ieņēmumi'}
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold font-display text-white mt-1">
                €{projectedRevenue.toLocaleString()}
              </div>
            </div>
            <div>
              <div className="text-xs uppercase font-mono text-purple-300/70">
                {lang === 'en' ? 'Estimated Net Ad Profit' : 'Prognozētā Peļņa Pēc Reklāmas'}
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold font-display text-emerald-400 mt-1">
                +€{projectedProfit.toLocaleString()}
              </div>
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={() => onOpenAuditModal(`Google Ads (Spend: €${targetSpend})`)}
              className="purple-gradient-btn text-white font-semibold text-xs sm:text-sm px-8 py-3.5 rounded-full shadow-lg active:scale-[0.98] transition-all cursor-pointer inline-flex items-center gap-2"
            >
              <span>{lang === 'en' ? 'Unlock This Growth In Your Account' : 'Aktivizēt Šo Izaugsmi Jūsu Kontā'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Cross-Link Other Services */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-purple-950/60 pt-12">
        <div className="text-center mb-8">
          <div className="text-xs font-mono uppercase text-purple-400 font-bold mb-1">
            {lang === 'en' ? 'Integrated Growth Multipliers' : 'Saistītie Izaugsmes Pakalpojumi'}
          </div>
          <h4 className="text-lg font-bold text-white">
            {lang === 'en' ? 'Combine Google Ads with Other Capabilities' : 'Apvienojiet Google Ads ar Citu Kanālu Spēku'}
          </h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {[
            { id: 'web-development', name: { en: 'Website Dev & CRO', lv: 'Mājaslapu Izstrāde' }, desc: '98/100 PageSpeed & 1-step checkout' },
            { id: 'seo', name: { en: 'SEO Domination', lv: 'SEO Optimizācija' }, desc: '+310% organic rankings' },
            { id: 'meta-ads', name: { en: 'Meta Ads (FB & IG)', lv: 'Meta Ads Reklāmas' }, desc: 'Advantage+ & creative testing' },
            { id: 'email-marketing', name: { en: 'Klaviyo Email Flows', lv: 'E-pastu Mārketings' }, desc: '32%+ store revenue on autopilot' },
            { id: 'content-filming', name: { en: 'Video Filming & UGC', lv: 'Video Filmēšana' }, desc: 'Direct-response 4K shoots & UGC' },
          ].map((srv) => (
            <div
              key={srv.id}
              onClick={() => onNavigateToService(srv.id)}
              className="p-4 rounded-2xl bg-[#130D24] border border-purple-900/40 hover:border-purple-600/70 hover:bg-[#1A1230] transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="text-xs font-bold text-white mb-0.5">{srv.name[lang]}</div>
                <div className="text-[11px] text-purple-300/70">{srv.desc}</div>
              </div>
              <div className="mt-3 text-[10px] font-mono text-purple-400 flex items-center gap-1 font-bold">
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
