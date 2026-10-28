import React, { useState } from 'react';
import { translations } from '../../translations';
import { Language } from '../../types';
import { 
  Code, 
  Smartphone, 
  Zap, 
  ShoppingBag, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  TrendingUp, 
  Layers, 
  ArrowLeft,
  Gauge,
  CreditCard,
  Truck
} from 'lucide-react';

interface WebDevLandingPageProps {
  lang: Language;
  onOpenAuditModal: (serviceName?: string) => void;
  onNavigateHome: () => void;
  onNavigateToService: (serviceKey: string) => void;
}

export const WebDevLandingPage: React.FC<WebDevLandingPageProps> = ({
  lang,
  onOpenAuditModal,
  onNavigateHome,
  onNavigateToService,
}) => {
  const [activePlatform, setActivePlatform] = useState<string>('shopify');

  const platforms = [
    {
      id: 'shopify',
      name: 'Shopify & Shopify Plus',
      tag: 'E-Commerce Growth Standard',
      icon: <ShoppingBag className="w-5 h-5 text-emerald-400" />,
      headline: {
        en: 'Custom Shopify Storefronts Built for High-Volume Checkout Velocity',
        lv: 'Pielāgoti Shopify E-Veikali Maksimālam Pārdošanas Ātrumam'
      },
      desc: {
        en: 'We craft bespoke Liquid themes engineered from the ground up to eliminate app bloat, achieve 95+ PageSpeed scores, and convert mobile visitors into paying customers on the first visit.',
        lv: 'Mēs izstrādājam pielāgotas Liquid tēmas bez liekiem, lēniem spraudņiem, nodrošinot 95+ lapas ielādes ātrumu un nevainojamu mobilo pirkumu veikšanu.'
      },
      deliverables: {
        en: [
          'Bespoke Shopify Liquid theme development (clean code, zero bloated templates)',
          'Frictionless 1-page checkout with Montonio, Klarna, Stripe & Apple Pay',
          'Automated Baltic & EU parcel locker sync (Omniva, DPD, Unisend)',
          'Dynamic slide-out cart with automated free-shipping thresholds & smart cross-sells'
        ],
        lv: [
          'Pielāgots dizains un koda izstrāde Shopify platformā bez lieka koda',
          'Vienkāršots 1-soļa checkout ar Montonio, Klarna, Stripe un Apple Pay',
          'Automatizēta Omniva, DPD un Unisend pakomātu moduļu integrācija',
          'Dinamisks pirkumu grozs ar bezmaksas piegādes mērķi un papildpārdošanu'
        ]
      },
      metrics: [
        { label: { en: 'Mobile PageSpeed', lv: 'Mobilais Ātrums' }, value: '98/100' },
        { label: { en: 'Checkout Conversion Lift', lv: 'Konversiju Pieaugums' }, value: '+46%' }
      ],
      tech: ['Shopify Plus', 'Liquid Engine', 'Montonio API', 'Omniva Sync', 'Klaviyo Integration']
    },
    {
      id: 'webflow',
      name: 'Webflow & Corporate B2B',
      tag: 'B2B & High-Ticket Lead Gen',
      icon: <Layers className="w-5 h-5 text-purple-400" />,
      headline: {
        en: 'Visual-First Webflow Platforms Built for Corporate Authority & Pipeline',
        lv: 'Pārdomātas Webflow Vietnes B2B Uzņēmumiem un Pakalpojumiem'
      },
      desc: {
        en: 'For high-ticket B2B service companies and funded startups, we build clean, lightning-fast Webflow platforms equipped with dynamic CMS architectures and direct CRM pipelines.',
        lv: 'B2B uzņēmumiem un ražotājiem mēs radām reprezentatīvas, vizuāli iespaidīgas Webflow mājaslapas ar dinamisku CMS un tiešu CRM sasaisti.'
      },
      deliverables: {
        en: [
          'Client-First Webflow architecture designed for non-technical team maintenance',
          'Dynamic CMS structures for case studies, portfolio items, and resource hubs',
          'Deep HubSpot, Pipedrive, and Calendly integration for instant booking',
          '60fps fluid micro-interactions, responsive typography, and enterprise CDN caching'
        ],
        lv: [
          'Client-First Webflow koda struktūra ērtai satura papildināšanai nākotnē',
          'Dinamiskas CMS struktūras portfolio darbiem, rakstiem un resursiem',
          'Tieša HubSpot, Pipedrive un Calendly formu integrācija',
          'Plūstošas 60fps mikro-animācijas un uzticams globālais CDN hostings'
        ]
      },
      metrics: [
        { label: { en: 'Form Completion Rate', lv: 'Formu Aizpildīšana' }, value: '+62%' },
        { label: { en: 'Time-to-Interactive', lv: 'Reakcijas Ātrums' }, value: '0.4s' }
      ],
      tech: ['Webflow CMS', 'GSAP Animations', 'HubSpot CRM', 'Zapier Automation', 'Enterprise SSL']
    },
    {
      id: 'custom',
      name: 'Custom Next.js & Headless',
      tag: 'Maximum Performance & Flexibility',
      icon: <Code className="w-5 h-5 text-blue-400" />,
      headline: {
        en: 'Headless Next.js Web Applications for Demanding Tech Ecosystems',
        lv: 'Pielāgotas Next.js un React Vietnes Sarežģītiem Projektiem'
      },
      desc: {
        en: 'When standard CMS limitations get in the way, our engineering team deploys headless Next.js, React, and Tailwind architectures connected to microservice backends.',
        lv: 'Kad standarta CMS platformas kļūst par šauru, mēs izstrādājam pielāgotas Next.js un React vietnes ar tūlītēju lapu ielādi un neierobežotām iespējām.'
      },
      deliverables: {
        en: [
          'Server-Side Rendered (SSR) Next.js 14+ with incremental static regeneration',
          'Sub-second page transitions and instant product filtering without page reloads',
          'Custom headless Shopify Storefront API integrations with instant cart state',
          'Robust REST & GraphQL API connections with custom ERP/inventory systems'
        ],
        lv: [
          'Next.js 14+ server-side renderēšana zibenīgam lapas ielādes ātrumam',
          'Tūlītēja preču filtrēšana un meklēšana bez lapas pārlādes',
          'Pielāgota Headless Shopify Storefront API integrācija',
          'Droša REST & GraphQL sasaiste ar noliktavas un ERP sistēmām'
        ]
      },
      metrics: [
        { label: { en: 'Lighthouse Performance', lv: 'Lighthouse Rezultāts' }, value: '100/100' },
        { label: { en: 'Bounce Rate Reduction', lv: 'Atteikumu Samazinājums' }, value: '-54%' }
      ],
      tech: ['Next.js / React', 'TypeScript', 'Tailwind CSS', 'GraphQL / REST', 'Vercel Edge']
    }
  ];

  const current = platforms.find(p => p.id === activePlatform) || platforms[0];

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
            <span className="text-white font-bold">Website Development & CRO</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-20">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-950/80 border border-emerald-800/50 text-xs font-bold uppercase tracking-wider text-emerald-300 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>Core Growth Pillar: High-Velocity Web Platforms</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12] mb-6">
            <span>{lang === 'en' ? 'Lightning-Fast E-Commerce & Websites ' : 'Zibenīgi E-Veikali un Mājaslapas, '}</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-purple-200">
              {lang === 'en' ? 'Engineered for Maximum Conversions' : 'Kas Radīti Pārdošanai'}
            </span>
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-purple-200/80 leading-relaxed mb-8 max-w-3xl mx-auto">
            {lang === 'en'
              ? 'Even the best Google Ads campaign fails if your website takes 4 seconds to load or has a clunky checkout. We engineer custom Shopify and Webflow platforms with sub-second speeds and local Baltic payment & parcel locker automation.'
              : 'Pat labākā Google reklāma nenesīs peļņu, ja mājaslapa ielādējas lēni un pirkumu grozs ir sarežģīts. Mēs veidojam modernas Shopify un Webflow vietnes ar ātru 1-soļa apmaksu un Omniva/DPD pakomātu sinhronizāciju.'}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <button
              onClick={() => onOpenAuditModal('Website Development & CRO')}
              className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold text-sm px-8 py-4 rounded-full shadow-xl shadow-emerald-950/80 active:scale-[0.98] transition-all cursor-pointer border border-emerald-400/30 flex items-center gap-2"
            >
              <span>{lang === 'en' ? 'Discuss Your Web Project' : 'Pieteikt Mājaslapas Projektu'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#130D24] border border-purple-800/40 text-xs font-mono text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Free CRO & Speed Audit Included</span>
            </div>
          </div>

          {/* 4 Highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-[#130D24] border border-purple-900/40 text-center">
              <div className="text-xs uppercase font-mono text-purple-300/70 font-semibold">{lang === 'en' ? 'Mobile PageSpeed' : 'Mobilais Ātrums'}</div>
              <div className="text-3xl font-extrabold font-display text-emerald-400 mt-1">98/100</div>
              <div className="text-[11px] text-purple-300/60 mt-0.5">{lang === 'en' ? 'Google PageSpeed score' : 'Google PageSpeed rādītājs'}</div>
            </div>

            <div className="p-5 rounded-2xl bg-[#130D24] border border-purple-900/40 text-center">
              <div className="text-xs uppercase font-mono text-purple-300/70 font-semibold">{lang === 'en' ? 'Cart Abandonment' : 'Pamestie Grozi'}</div>
              <div className="text-3xl font-extrabold font-display text-purple-200 mt-1">-64%</div>
              <div className="text-[11px] text-purple-300/60 mt-0.5">{lang === 'en' ? 'Via 1-step checkout' : 'Ar 1-soļa norēķinu'}</div>
            </div>

            <div className="p-5 rounded-2xl bg-[#130D24] border border-purple-900/40 text-center">
              <div className="text-xs uppercase font-mono text-purple-300/70 font-semibold">{lang === 'en' ? 'Payment Gateways' : 'Maksājumu Sistēmas'}</div>
              <div className="text-3xl font-extrabold font-display text-white mt-1">1-Click</div>
              <div className="text-[11px] text-purple-300/60 mt-0.5">Montonio, Klarna, Apple Pay</div>
            </div>

            <div className="p-5 rounded-2xl bg-[#130D24] border border-purple-900/40 text-center">
              <div className="text-xs uppercase font-mono text-purple-300/70 font-semibold">{lang === 'en' ? 'Logistics Sync' : 'Pakomātu Integrācija'}</div>
              <div className="text-3xl font-extrabold font-display text-teal-300 mt-1">Auto</div>
              <div className="text-[11px] text-purple-300/60 mt-0.5">Omniva, DPD, Unisend</div>
            </div>
          </div>
        </div>
      </div>

      {/* Platform Switcher & Deep Dive */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mb-3">
            {lang === 'en' ? 'Engineered for Your Business Model' : 'Pielāgots Jūsu Biznesa Prasībām'}
          </h2>
          <p className="text-purple-200/70 text-sm sm:text-base">
            {lang === 'en'
              ? 'Whether you need a high-volume direct-to-consumer store or an authoritative B2B corporate platform.'
              : 'Neatkarīgi no tā, vai nepieciešams liela apgrozījuma e-veikals vai reprezentatīva B2B uzņēmuma vietne.'}
          </p>
        </div>

        {/* Platform Selector Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          {platforms.map((p) => {
            const isActive = activePlatform === p.id;
            return (
              <button
                key={p.id}
                onClick={() => setActivePlatform(p.id)}
                className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold border transition-all cursor-pointer flex items-center gap-2 ${
                  isActive
                    ? 'bg-emerald-600 border-emerald-400 text-white shadow-xl shadow-emerald-950/90 scale-105'
                    : 'bg-[#130D24] border-purple-900/40 text-purple-300/80 hover:text-white hover:bg-purple-950/40'
                }`}
              >
                <span>{p.icon}</span>
                <span>{p.name}</span>
              </button>
            );
          })}
        </div>

        {/* Showcase Box */}
        <div className="bg-[#130D24] rounded-3xl border border-emerald-900/50 p-6 sm:p-10 shadow-2xl shadow-purple-950/90">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-800/50">
                  {current.tag}
                </span>
                <span className="text-xs text-emerald-400 font-mono flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> High Performance Standard
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-white">
                {current.headline[lang]}
              </h3>

              <p className="text-sm sm:text-base text-purple-200/80 leading-relaxed">
                {current.desc[lang]}
              </p>

              <div className="space-y-3 pt-2">
                <div className="text-xs font-bold uppercase tracking-widest text-emerald-300/80">
                  {lang === 'en' ? 'Platform Engineering Deliverables:' : 'Izstrādes Sastāvdaļas & Ieguvumi:'}
                </div>
                {current.deliverables[lang].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-purple-100">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="leading-snug">{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <button
                  onClick={() => onOpenAuditModal(`Web Dev (${current.name})`)}
                  className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold text-xs sm:text-sm px-7 py-3.5 rounded-full shadow-xl shadow-emerald-950/80 active:scale-[0.98] transition-all cursor-pointer border border-emerald-400/30 flex items-center gap-2"
                >
                  <span>{lang === 'en' ? `Get Free ${current.name} Strategy` : `Pieteikt ${current.name} Konsultāciju`}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Metric Card */}
            <div className="lg:col-span-5 bg-[#0B0813] border border-emerald-900/60 rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-purple-900/30">
                <span className="text-xs font-mono text-emerald-300 font-bold uppercase">
                  Speed & Conversion Proof
                </span>
                <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-800/40">
                  Core Web Vitals Pass
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {current.metrics.map((m, idx) => (
                  <div key={idx} className="bg-[#1A1230] rounded-2xl p-4 border border-emerald-900/40 text-center">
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
                <div className="text-[11px] font-mono uppercase text-emerald-300/80 font-bold">
                  {lang === 'en' ? 'Core Tech & Integrations:' : 'Izmantotās Tehnoloģijas:'}
                </div>
                <div className="flex flex-wrap gap-2">
                  {current.tech.map((tool, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-xl bg-[#1A1230] border border-purple-800/40 text-xs font-mono text-purple-200"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-800/30 text-xs text-purple-200/80 flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>
                  {lang === 'en'
                    ? '100% custom code handover with zero vendor lock-in or recurring template fees.'
                    : 'Pilnīga koda piederība klientam bez slēptām uzturēšanas maksām.'}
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
            {lang === 'en' ? 'Full Growth Ecosystem' : 'Citi Pakalpojumi'}
          </div>
          <h4 className="text-lg font-bold text-white">
            {lang === 'en' ? 'Power Your Store With Paid Traffic & Retention' : 'Papildiniet Mājaslapu ar Reklāmām un E-pastiem'}
          </h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {[
            { id: 'google-ads', name: { en: 'Google Ads & Shopping', lv: 'Google Ads Reklāmas' }, desc: '5.4x average ROAS & high intent' },
            { id: 'seo', name: { en: 'SEO Domination', lv: 'SEO Optimizācija' }, desc: 'Core Web Vitals & organic rankings' },
            { id: 'meta-ads', name: { en: 'Meta Ads (FB & IG)', lv: 'Meta Ads Reklāmas' }, desc: 'Advantage+ & creative testing' },
            { id: 'email-marketing', name: { en: 'Klaviyo Email Flows', lv: 'E-pastu Mārketings' }, desc: '32%+ store revenue on autopilot' },
            { id: 'content-filming', name: { en: 'Video Filming & UGC', lv: 'Video Filmēšana' }, desc: 'Direct-response 4K shoots & UGC' },
          ].map((srv) => (
            <div
              key={srv.id}
              onClick={() => onNavigateToService(srv.id)}
              className="p-4 rounded-2xl bg-[#130D24] border border-purple-900/40 hover:border-emerald-600/70 hover:bg-[#1A1230] transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="text-xs font-bold text-white mb-0.5">{srv.name[lang]}</div>
                <div className="text-[11px] text-purple-300/70">{srv.desc}</div>
              </div>
              <div className="mt-3 text-[10px] font-mono text-emerald-400 flex items-center gap-1 font-bold">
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
