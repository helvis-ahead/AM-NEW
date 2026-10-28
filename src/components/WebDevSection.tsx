import React, { useState } from 'react';
import { translations } from '../translations';
import { Language } from '../types';
import { 
  Code, 
  Smartphone, 
  Zap, 
  ShieldCheck, 
  Layout, 
  Cpu, 
  CheckCircle2, 
  ArrowRight, 
  ShoppingBag, 
  Layers, 
  Sparkles,
  ExternalLink
} from 'lucide-react';

interface WebDevSectionProps {
  lang: Language;
  onOpenAuditModal: () => void;
}

export const WebDevSection: React.FC<WebDevSectionProps> = ({ lang, onOpenAuditModal }) => {
  const t = translations.webdev;
  const [activePlatform, setActivePlatform] = useState<string>('shopify');

  const platforms = [
    {
      id: 'shopify',
      name: 'Shopify & Shopify Plus',
      tag: 'E-Commerce Leader',
      desc: {
        en: 'Custom Liquid themes, frictionless 1-page checkout setups, headless storefronts, and automated inventory sync with Baltic & European logistics.',
        lv: 'Pielāgotas Liquid tēmas, ātrs 1-soļa checkout, bezgalīgas mērogošanas iespējas un automatizēta Omniva/DPD integrācija.'
      },
      features: {
        en: [
          'Custom Liquid / Hydrogen theme engineering',
          'Sticky Add-to-Cart & slide-out dynamic upsell cart',
          'Montonio, Klarna, Stripe & Apple Pay payment flows',
          'Omniva, DPD, Unisend automated parcel locker sync',
          'Shopify Markets multi-language & multi-currency'
        ],
        lv: [
          'Pielāgota dizaina un koda izstrāde bez liekiem spraudņiem',
          'Dinamisks grozs ar tūlītējiem papildpārdošanas ieteikumiem',
          'Montonio, Klarna, Stripe un Apple Pay integrācijas',
          'Omniva un DPD pakomātu moduļu nevainojama darbība',
          'Shopify Markets vairāku valodu un valūtu atbalsts'
        ]
      },
      stats: { speed: '98/100', convLift: '+45%' }
    },
    {
      id: 'webflow',
      name: 'Webflow & B2B Platforms',
      tag: 'B2B & High-Ticket',
      desc: {
        en: 'Bespoke, visual-first Webflow builds engineered for corporate credibility, fast iteration, dynamic CMS collections, and seamless CRM integrations.',
        lv: 'Pārdomātas un vizuāli iespaidīgas Webflow vietnes B2B uzņēmumiem ar dinamisku satura vadību un tiešu CRM sasaisti.'
      },
      features: {
        en: [
          'Client-First Webflow architecture with zero bloat',
          'Dynamic CMS for case studies, insights & resources',
          'HubSpot / Pipedrive form & booking integrations',
          'Smooth 60fps micro-interactions & GSAP animations',
          'Enterprise SSL, CDN caching & automated backups'
        ],
        lv: [
          'Tīra Webflow struktūra ar maksimālu ielādes ātrumu',
          'Dinamisks CMS emuāram, pakalpojumiem un atsauksmēm',
          'HubSpot un Pipedrive pieteikumu formu tiešā integrācija',
          'Gludas 60fps mikro-animācijas un elegants dizains',
          'Maksimāla drošība un servera uzticamība'
        ]
      },
      stats: { speed: '99/100', convLift: '+60%' }
    },
    {
      id: 'custom',
      name: 'Custom Next.js & React Apps',
      tag: 'Tailored Web Tech',
      desc: {
        en: 'Tailor-made web portals, client dashboards, and high-load web applications built on React, Next.js, TypeScript, and modern headless architectures.',
        lv: 'Individuāli programmēti interneta portāli, klientu kabineti un sarežģītas web lietotnes uz React, Next.js un TypeScript bāzes.'
      },
      features: {
        en: [
          'Server-Side Rendering (SSR) & Static Generation (SSG)',
          'REST & GraphQL API endpoints integration',
          'Custom ERP/CRM real-time data sync & webhooks',
          'High-security user authentication & role management',
          'Scalable Cloud Run / Vercel container deployments'
        ],
        lv: [
          'Zibenīga servera puses renderēšana (SSR & SSG)',
          'Pielāgotas REST & GraphQL API datu plūsmas',
          'Noliktavas un ERP sistēmu sinhronizācija reāllaikā',
          'Lietotāju autorizācija un datu drošība',
          'Droša mākoņserveru infrastruktūra'
        ]
      },
      stats: { speed: '100/100', convLift: '+52%' }
    }
  ];

  const activeData = platforms.find(p => p.id === activePlatform) || platforms[0];

  return (
    <section id="webdev" className="py-20 md:py-28 relative bg-[#06040B] border-t border-purple-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-950/80 border border-purple-800/50 text-xs font-bold uppercase tracking-wider text-purple-300 mb-3">
            <Code className="w-3.5 h-3.5 text-purple-400" />
            <span>{t.badge[lang]}</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            {t.title[lang]}
          </h2>
          <p className="text-purple-200/70 text-base sm:text-lg">
            {t.subtitle[lang]}
          </p>
        </div>

        {/* Platform Selector Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {platforms.map(p => (
            <button
              key={p.id}
              onClick={() => setActivePlatform(p.id)}
              className={`px-6 py-3 rounded-full text-xs sm:text-sm font-bold border transition-all cursor-pointer flex items-center gap-2.5 ${
                activePlatform === p.id
                  ? 'bg-purple-600 border-purple-400 text-white shadow-lg shadow-purple-950/90'
                  : 'bg-[#130D24] border-purple-900/40 text-purple-300/70 hover:text-white hover:bg-purple-950/40'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-purple-300"></span>
              <span>{p.name}</span>
            </button>
          ))}
        </div>

        {/* Active Platform Feature Box */}
        <div className="bg-[#130D24] rounded-3xl border border-purple-900/50 p-6 sm:p-10 shadow-2xl shadow-purple-950/90 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Description & Points */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-[#1A1230] text-purple-300 border border-purple-800/40">
                  {activeData.tag}
                </span>
                <span className="text-xs text-emerald-400 font-mono font-bold flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5" /> Mobile Speed {activeData.stats.speed}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold font-display text-white">
                {activeData.name}
              </h3>

              <p className="text-sm text-purple-200/80 leading-relaxed">
                {activeData.desc[lang]}
              </p>

              <div className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-widest text-purple-300/70">
                  Core Engineering Deliverables:
                </div>
                {activeData.features[lang].map((f, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-purple-100">
                    <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  onClick={onOpenAuditModal}
                  className="purple-gradient-btn text-white font-semibold text-xs sm:text-sm px-7 py-3.5 rounded-full shadow-lg shadow-purple-950/80 transition-all cursor-pointer border border-purple-400/30 flex items-center gap-2"
                >
                  <span>{t.cta[lang]}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Interactive CRO Performance HUD */}
            <div className="lg:col-span-5 bg-[#0B0813] border border-purple-900/60 rounded-2xl p-6 space-y-5">
              <div className="flex items-center justify-between pb-4 border-b border-purple-900/30">
                <div className="flex items-center gap-2 text-xs font-mono text-purple-300">
                  <Smartphone className="w-4 h-4 text-purple-400" />
                  <span>Conversion Rate Architecture</span>
                </div>
                <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/40">
                  Optimized
                </span>
              </div>

              {/* Metric Row 1: PageSpeed Score */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-purple-200">
                  <span>Google PageSpeed Mobile Score</span>
                  <span className="font-mono font-bold text-emerald-400">{activeData.stats.speed}</span>
                </div>
                <div className="h-2 w-full bg-[#1A1230] rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 w-[98%] rounded-full"></div>
                </div>
              </div>

              {/* Metric Row 2: Average Checkout Drop-off */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-purple-200">
                  <span>Checkout Drop-Off Reduction</span>
                  <span className="font-mono font-bold text-purple-300">-64%</span>
                </div>
                <div className="h-2 w-full bg-[#1A1230] rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-purple-600 to-indigo-500 w-[88%] rounded-full"></div>
                </div>
              </div>

              {/* Metric Row 3: Conversion Rate Lift */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-purple-200">
                  <span>Estimated Conversion Rate Lift</span>
                  <span className="font-mono font-bold text-emerald-400">{activeData.stats.convLift}</span>
                </div>
                <div className="h-2 w-full bg-[#1A1230] rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-violet-600 to-purple-500 w-[75%] rounded-full"></div>
                </div>
              </div>

              {/* Tech Badges */}
              <div className="pt-2 flex flex-wrap gap-2 text-[11px] font-mono text-purple-300/80">
                <span className="px-2.5 py-1 rounded bg-[#1A1230] border border-purple-800/40">Shopify Liquid</span>
                <span className="px-2.5 py-1 rounded bg-[#1A1230] border border-purple-800/40">Webflow</span>
                <span className="px-2.5 py-1 rounded bg-[#1A1230] border border-purple-800/40">Next.js 14</span>
                <span className="px-2.5 py-1 rounded bg-[#1A1230] border border-purple-800/40">Tailwind CSS</span>
                <span className="px-2.5 py-1 rounded bg-[#1A1230] border border-purple-800/40">Montonio / Omniva</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
