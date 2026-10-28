import React, { useState } from 'react';
import { translations } from '../translations';
import { Language } from '../types';
import { 
  Search, 
  TrendingUp, 
  Code, 
  Mail, 
  Camera, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles,
  Zap,
  ShoppingBag,
  ShieldCheck,
  Globe2,
  Film
} from 'lucide-react';

interface ServicesHubProps {
  lang: Language;
  onOpenAuditModal: (serviceName?: string) => void;
}

export const ServicesHub: React.FC<ServicesHubProps> = ({ lang, onOpenAuditModal }) => {
  const [activeTab, setActiveTab] = useState<string>('google-ads');

  const capabilities = [
    {
      id: 'google-ads',
      name: { en: 'Google Ads & Shopping', lv: 'Google Ads & Shopping' },
      badge: 'Immediate High-Intent Revenue',
      icon: <Search className="w-5 h-5" />,
      headline: {
        en: 'Capture High-Intent Buyers at the Exact Moment They Search',
        lv: 'Piesaistiet Pircējus Tieši Tajā Brīdī, Kad Viņi Meklē Jūsu Produktu'
      },
      tagline: {
        en: 'Eliminate wasted budget with STAG keyword architecture, margin-tiered Smart Bidding, and custom Merchant Center product feeds.',
        lv: 'Novērsiet izšķērdētu budžetu ar precīzu atslēgvārdu struktūru, maržas līmeņu viedo cenu noteikšanu un optimizētām preču plūsmām.'
      },
      deliverables: {
        en: [
          'Single-Theme Ad Group (STAG) Search campaigns with 10/10 Quality Scores',
          'Google Shopping & Performance Max feeds segmented by product profit margins',
          'Server-Side GA4 & Enhanced Conversions for 99.8% accurate conversion tracking',
          'Aggressive negative keyword sculpting to eliminate non-buying search traffic'
        ],
        lv: [
          'Augstas atdeves Google Search kampaņas ar 10/10 kvalitātes rādītājiem',
          'Google Shopping un Performance Max kampaņas, kas segmentētas pēc preču maržas',
          'Server-Side GA4 un paplašinātā konversiju uzskaite ar 99.8% datu precizitāti',
          'Regulāra negatīvo atslēgvārdu atlase, lai netērētu budžetu liekiem klikšķiem'
        ]
      },
      primaryMetric: { label: { en: 'Average ROAS', lv: 'Vidējais ROAS' }, value: '5.4x' },
      secondaryMetric: { label: { en: 'Acquisition CPA', lv: 'Pirkuma Cena (CPA)' }, value: '-48%' },
      techBadges: ['Google Premier Partner', 'Search & Shopping', 'PMax', 'GA4 Server-Side']
    },
    {
      id: 'seo',
      name: { en: 'SEO & Organic Authority', lv: 'SEO & Organiskā Meklēšana' },
      badge: 'Compounding Organic Growth',
      icon: <TrendingUp className="w-5 h-5" />,
      headline: {
        en: 'Dominate Google Rankings for High-Value Commercial Search Queries',
        lv: 'Ieņemiet Pirmās Pozīcijas Google Meklēšanā Komerciālajiem Atslēgvārdiem'
      },
      tagline: {
        en: 'Generate sustainable organic revenue with Core Web Vitals speed perfection, semantic keyword clusters, and tier-1 editorial backlinks.',
        lv: 'Audzējiet ilgtermiņa ieņēmumus ar 95+ lapas ielādes ātrumu, atslēgvārdu autoritāti un kvalitatīvām publikācijām uzticamos medijos.'
      },
      deliverables: {
        en: [
          'Core Web Vitals technical optimization (95+ Mobile Google PageSpeed score)',
          'High-intent commercial keyword mapping & product category optimization',
          'White-hat editorial link placements in authoritative industry media (DR 50–85+)',
          'Multilingual & international SEO architecture (Hreflang, ccTLD & geo-targeting)'
        ],
        lv: [
          'Tehniskā Core Web Vitals optimizācija (95+ Google PageSpeed mobilais ātrums)',
          'Pirkšanas atslēgvārdu atlase un e-veikala kategoriju tekstu optimizācija',
          'Augstas autoritātes saites vadošajos nozares portālos un ziņu medijos',
          'Starptautiskais un daudzvalodu SEO Baltijā, Skandināvijā un Eiropā'
        ]
      },
      primaryMetric: { label: { en: 'Top 3 Keyword Lift', lv: 'Top 3 Pozīciju Pieaugums' }, value: '+310%' },
      secondaryMetric: { label: { en: 'Organic Revenue', lv: 'Organiskie Ieņēmumi' }, value: '+195%' },
      techBadges: ['Core Web Vitals', 'Schema.org JSON-LD', 'Digital PR', 'Multilingual Hreflang']
    },
    {
      id: 'webdev',
      name: { en: 'E-Commerce & Web Dev', lv: 'Mājaslapu & E-Veikalu Izstrāde' },
      badge: 'High Conversion Velocity',
      icon: <Code className="w-5 h-5" />,
      headline: {
        en: 'Lightning-Fast Websites Engineered to Convert Visitors into Paying Customers',
        lv: 'Zibenīgas Mājaslapas un E-Veikali, Kas Radīti Maksimālai Pārdošanai'
      },
      tagline: {
        en: 'Custom Shopify, Webflow, and Next.js platforms built for seamless mobile checkout, local payment gateways, and zero drop-off velocity.',
        lv: 'Pielāgoti Shopify, Webflow un Next.js risinājumi ar ātru mobilo norēķinu, vietējiem maksājumiem un automatizētu loģistiku.'
      },
      deliverables: {
        en: [
          'Custom Shopify Liquid & Webflow themes with 60fps micro-interactions',
          'Frictionless 1-step checkout with Montonio, Klarna, Stripe & Apple Pay',
          'Automated parcel locker syncing (Omniva, DPD, Unisend) with real-time tracking',
          'Dynamic slide-out cart with automated upsells and cross-sell triggers'
        ],
        lv: [
          'Pielāgots dizains un koda izstrāde Shopify un Webflow bez lieka lēnuma',
          'Vienkāršots 1-soļa checkout ar Montonio, Klarna, Stripe un Apple Pay',
          'Automatizēta Omniva un DPD pakomātu moduļu integrācija',
          'Dinamisks pirkumu grozs ar automātiskiem papildpārdošanas ieteikumiem'
        ]
      },
      primaryMetric: { label: { en: 'Mobile PageSpeed', lv: 'Mobilais Ātrums' }, value: '98/100' },
      secondaryMetric: { label: { en: 'Checkout Drop-Off', lv: 'Groza Pamešana' }, value: '-64%' },
      techBadges: ['Shopify Plus', 'Webflow CMS', 'Next.js / React', 'Montonio & Omniva']
    },
    {
      id: 'email',
      name: { en: 'Klaviyo Email Marketing', lv: 'E-pastu Mārketings & Klaviyo' },
      badge: 'Automated Lifecycle Revenue',
      icon: <Mail className="w-5 h-5" />,
      headline: {
        en: 'Turn One-Time Shoppers into Repeat Buyers on Complete Autopilot',
        lv: 'Pārvērtiet Vienreizējos Pircējus Pastāvīgos Klientos Automātiskā Režīmā'
      },
      tagline: {
        en: 'Unlock 25–40% of your total store revenue through automated Klaviyo email funnels, dynamic cart recovery, and smart VIP segmentation.',
        lv: 'Ģenerējiet 25–40% no visa e-veikala apgrozījuma ar automatizētām Klaviyo e-pastu sērijām, pamesto grozu glābšanu un VIP segmentāciju.'
      },
      deliverables: {
        en: [
          'Dynamic Abandoned Cart & Checkout recovery sequences with personalized items',
          'High-converting Welcome Series indoctrinating subscribers into loyal buyers',
          'Post-purchase review requests, unboxing education & automated cross-sells',
          'Advanced behavioral segmentation (VIP spenders, churn risks, repeat replenishments)'
        ],
        lv: [
          'Pamesto grozu sērijas ar personalizētām precēm un īpašiem piedāvājumiem',
          'Iepazīšanās e-pastu piltuve jauno klientu pārvēršanai par pirmajiem pircējiem',
          'Pēcpārdošanas atsauksmju lūgumi un saistīto preču ieteikumi',
          'Vieda klientu segmentācija pēc pirkumu biežuma un groza vērtības'
        ]
      },
      primaryMetric: { label: { en: 'Revenue from Email', lv: 'E-veikala Ieņēmumi' }, value: '32%+' },
      secondaryMetric: { label: { en: 'Open Rate', lv: 'Atvēršanas Rādītājs' }, value: '46.8%' },
      techBadges: ['Klaviyo Elite', 'Omnisend', 'Smart Segmentation', '99.2% Deliverability']
    },
    {
      id: 'video',
      name: { en: 'Video Filming & UGC Studio', lv: 'Video Filmēšana & UGC Saturs' },
      badge: 'High-Converting Creative',
      icon: <Camera className="w-5 h-5" />,
      headline: {
        en: 'Stop the Scroll with High-Converting UGC & 4K Studio Product Filming',
        lv: 'Piesaistiet Uzmanību ar Autentisku UGC un 4K Studijas Produktu Video'
      },
      tagline: {
        en: 'Drive massive ad performance on TikTok, Meta Reels, and YouTube with direct-response creator videos, cinematic unboxings, and rapid hook testing.',
        lv: 'Paaugstiniet reklāmu efektivitāti TikTok, Instagram Reels un YouTube ar pārdošanas video, kinofilmu kvalitātes kadriem un A/B testētiem āķiem.'
      },
      deliverables: {
        en: [
          'Native direct-response UGC filmed by vetted Baltic and European creators',
          '4K studio product cinematography with macro close-ups and dynamic lighting',
          'Psychology-driven hook, body, and CTA scriptwriting engineered for conversions',
          'High-velocity creative testing matrix (10–20 ad variations per month to beat ad fatigue)'
        ],
        lv: [
          'Autentisks UGC saturs ar atlasītiem satura veidotājiem jūsu mērķauditorijai',
          '4K studijas produktu filmēšana ar makro detaļām un profesionālu gaismu',
          'Pārdošanas psiholoģijā balstīti scenāriji ar spēcīgiem pirmo sekunžu āķiem',
          'Nepārtraukta jaunu reklāmas leņķu un formātu testēšana TikTok un Meta'
        ]
      },
      primaryMetric: { label: { en: '3s Hook Rate', lv: '3s Āķa Noturība' }, value: '42.8%' },
      secondaryMetric: { label: { en: 'Paid Ad CAC', lv: 'Piesaistes Cena (CAC)' }, value: '-38%' },
      techBadges: ['TikTok & Reels (9:16)', '4K Cinema (16:9)', 'Direct Response', 'UGC Network']
    }
  ];

  const current = capabilities.find(c => c.id === activeTab) || capabilities[0];

  return (
    <section id="services" className="py-20 md:py-28 relative bg-[#0B0813] border-t border-purple-950/60">
      {/* Background Subtle Gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-purple-900/10 blur-[150px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-950/80 border border-purple-800/50 text-xs font-bold uppercase tracking-wider text-purple-300 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>{lang === 'en' ? 'Full-Stack Performance Capabilities' : 'Pilna Cikla Izaugsmes Pakalpojumi'}</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            {lang === 'en' 
              ? 'Everything You Need to Scale Revenue. Nothing You Don’t.' 
              : 'Viss Nepieciešamais Jūsu E-Veikala un Biznesa Izaugsmei.'}
          </h2>
          <p className="text-purple-200/70 text-base sm:text-lg">
            {lang === 'en'
              ? 'We don’t do generic marketing fluff. We engineer tightly integrated acquisition, conversion, and retention engines that generate measurable ROI.'
              : 'Bez liekas teorijas un tukšiem solījumiem. Mēs veidojam precīzas reklāmas, mājaslapas un e-pastu piltuves ar skaidri izmērāmu peļņas pieaugumu.'}
          </p>
        </div>

        {/* Sleek Service Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
          {capabilities.map((cap) => {
            const isActive = activeTab === cap.id;
            return (
              <button
                key={cap.id}
                onClick={() => setActiveTab(cap.id)}
                className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold border transition-all cursor-pointer flex items-center gap-2.5 ${
                  isActive
                    ? 'bg-purple-600 border-purple-400 text-white shadow-xl shadow-purple-950/90 scale-105'
                    : 'bg-[#130D24] border-purple-900/40 text-purple-300/80 hover:text-white hover:bg-purple-950/40'
                }`}
              >
                <span className={isActive ? 'text-white' : 'text-purple-400'}>
                  {cap.icon}
                </span>
                <span>{cap.name[lang]}</span>
              </button>
            );
          })}
        </div>

        {/* Active Capability Deep-Dive Showcase Box */}
        <div className="bg-[#130D24] rounded-3xl border border-purple-800/50 p-6 sm:p-10 shadow-2xl shadow-purple-950/90 relative overflow-hidden mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Outcome, Value Statement & Deliverables */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-purple-950/80 text-purple-300 border border-purple-800/50">
                  {current.badge}
                </span>
                <span className="text-xs text-emerald-400 font-mono font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> High-ROI Framework
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display text-white leading-tight">
                {current.headline[lang]}
              </h3>

              <p className="text-sm sm:text-base text-purple-200/80 leading-relaxed">
                {current.tagline[lang]}
              </p>

              {/* 4 Scannable Bullet Points */}
              <div className="space-y-3 pt-2">
                <div className="text-xs font-bold uppercase tracking-widest text-purple-300/70">
                  {lang === 'en' ? 'Core Deliverables Included:' : 'Iekļautie Risinājumi:'}
                </div>
                {current.deliverables[lang].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-purple-100">
                    <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span className="leading-snug">{item}</span>
                  </div>
                ))}
              </div>

              {/* Action Button */}
              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => onOpenAuditModal(current.name[lang])}
                  className="purple-gradient-btn text-white font-semibold text-xs sm:text-sm px-8 py-4 rounded-full shadow-xl shadow-purple-950/80 active:scale-[0.98] transition-all cursor-pointer border border-purple-400/30 flex items-center gap-2.5"
                >
                  <span>{lang === 'en' ? `Get Free ${current.name.en} Strategy Plan` : `Pieteikt Bezmaksas ${current.name.lv} Auditu`}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Column: Visual Proof HUD & Tech Stack */}
            <div className="lg:col-span-5 bg-[#0B0813] border border-purple-900/60 rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-purple-900/30">
                <div className="text-xs font-mono text-purple-300 font-bold uppercase tracking-wider">
                  Verified Performance Benchmark
                </div>
                <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-800/40">
                  Active
                </span>
              </div>

              {/* 2 Primary Highlight Metrics */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#1A1230] rounded-2xl p-4 border border-purple-800/40 text-center">
                  <div className="text-[11px] uppercase font-mono text-purple-300/70 mb-1">
                    {current.primaryMetric.label[lang]}
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold font-display text-emerald-400">
                    {current.primaryMetric.value}
                  </div>
                </div>

                <div className="bg-[#1A1230] rounded-2xl p-4 border border-purple-800/40 text-center">
                  <div className="text-[11px] uppercase font-mono text-purple-300/70 mb-1">
                    {current.secondaryMetric.label[lang]}
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold font-display text-purple-200">
                    {current.secondaryMetric.value}
                  </div>
                </div>
              </div>

              {/* Tech Badges */}
              <div className="space-y-2">
                <div className="text-[11px] font-mono uppercase text-purple-400/80 font-bold">
                  {lang === 'en' ? 'Certified Tooling & Platforms:' : 'Tehnoloģijas & Rīki:'}
                </div>
                <div className="flex flex-wrap gap-2">
                  {current.techBadges.map((badge, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-xl bg-[#1A1230] border border-purple-800/40 text-xs font-mono text-purple-200"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>

              {/* 15-Second Booking Promise */}
              <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-800/30 text-xs text-purple-200/80 flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>
                  {lang === 'en'
                    ? 'Includes free competitive gap analysis & 30-day revenue roadmap within 24 hours.'
                    : 'Ietver bezmaksas konkurentu analīzi un 30 dienu rīcības plānu 24 stundu laikā.'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 5-Pillar Summary Bento Grid (Quick 5-Second Scan) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {capabilities.map((cap) => (
            <div
              key={cap.id}
              onClick={() => setActiveTab(cap.id)}
              className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                activeTab === cap.id
                  ? 'bg-[#1E1338] border-purple-500 shadow-lg shadow-purple-950'
                  : 'bg-[#130D24] border-purple-900/40 hover:border-purple-700/60 hover:bg-[#1A1230]'
              }`}
            >
              <div>
                <div className="w-9 h-9 rounded-xl bg-[#1A1230] border border-purple-800/40 text-purple-400 flex items-center justify-center mb-3">
                  {cap.icon}
                </div>
                <h4 className="text-sm font-bold text-white mb-1">
                  {cap.name[lang]}
                </h4>
                <p className="text-[11px] text-purple-300/70 line-clamp-2 leading-relaxed">
                  {cap.tagline[lang]}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-purple-900/30 flex items-center justify-between text-xs font-mono">
                <span className="text-purple-400 text-[11px] font-bold">{cap.primaryMetric.value}</span>
                <span className="text-purple-300/60 text-[10px] uppercase">
                  {activeTab === cap.id ? 'Selected' : 'View →'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
