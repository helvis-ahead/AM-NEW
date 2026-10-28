import React, { useState } from 'react';
import { translations } from '../translations';
import { Language } from '../types';
import { 
  Target, 
  Mail, 
  Camera, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  Zap, 
  ShieldCheck, 
  Layers,
  Video,
  Send,
  Eye
} from 'lucide-react';

interface GrowthMultipliersSectionProps {
  lang: Language;
  onOpenAuditModal: (serviceName?: string) => void;
  onNavigateToService: (serviceKey: string) => void;
}

export const GrowthMultipliersSection: React.FC<GrowthMultipliersSectionProps> = ({
  lang,
  onOpenAuditModal,
  onNavigateToService,
}) => {
  const [activeTab, setActiveTab] = useState<string>('meta-ads');

  const services = [
    {
      id: 'meta-ads',
      serviceKey: 'meta-ads',
      name: { en: 'Meta Ads (FB & IG)', lv: 'Meta Ads (FB & IG)' },
      badge: 'Paid Social Scaling',
      icon: <Target className="w-5 h-5 text-blue-400" />,
      tagline: {
        en: 'Scale direct-response customer acquisition on Facebook & Instagram with Advantage+ Shopping and dynamic creative testing matrices.',
        lv: 'Mērogojiet pārdošanu Facebook un Instagram ar Advantage+ Shopping kampaņām un nepārtrauktu video reklāmu testēšanu.'
      },
      headline: {
        en: 'Direct-Response Meta Ads & AI Advantage+ Shopping Architectures',
        lv: 'Meta Ads Reklāmas & Mākslīgā Intelekta Advantage+ Mērogošana'
      },
      deliverables: {
        en: [
          'Advantage+ Shopping (ASC+) campaigns consolidated for machine learning efficiency',
          'Creative testing matrix with 10–20 video hooks and visual angles per month',
          'Server-Side Meta Conversions API (CAPI) with 9.4/10 Event Match Quality',
          'Dynamic catalog ads (DPA) synced with Shopify stock inventory in real time'
        ],
        lv: [
          'Advantage+ Shopping (ASC+) kampaņu konsolidācija ātrai algoritmu apmācībai',
          'Radošo materiālu testēšana ar 10–20 jauniem video variantiem mēnesī',
          'Server-Side Meta Conversions API (CAPI) ar 9.4/10 datu precizitāti',
          'Dinamiskās produktu reklāmas (DPA), kas pielāgotas noliktavas atlikumiem'
        ]
      },
      metrics: [
        { label: { en: 'Average ROAS', lv: 'Vidējais ROAS' }, value: '4.85x' },
        { label: { en: 'CPA Reduction', lv: 'CPA Samazinājums' }, value: '-42%' }
      ],
      techBadges: ['Advantage+ ASC', 'Conversions API (CAPI)', 'Dynamic Creative (DCT)', 'Triple Whale']
    },
    {
      id: 'email-marketing',
      serviceKey: 'email-marketing',
      name: { en: 'Klaviyo Email Marketing', lv: 'Klaviyo E-pastu Mārketings' },
      badge: 'Retention & LTV Engine',
      icon: <Mail className="w-5 h-5 text-fuchsia-400" />,
      tagline: {
        en: 'Unlock 25–40% of store revenue on autopilot with high-converting Klaviyo automated flows, abandoned cart recovery, and VIP segmentation.',
        lv: 'Ģenerējiet 25–40% no visa apgrozījuma ar automatizētām Klaviyo e-pastu piltuvēm, pamesto grozu glābšanu un VIP lojalitāti.'
      },
      headline: {
        en: 'Automated Lifecycle Email Architecture Generating Predictable Revenue',
        lv: 'Automatizētas E-pastu Piltuves, Kas Nes Peļņu Bez Papildu Reklāmas'
      },
      deliverables: {
        en: [
          'Dynamic Abandoned Cart & Checkout recovery sequences with 1-click restore',
          'High-converting Welcome Series introducing brand story & first-order incentive',
          'Post-purchase review flows, unboxing education & automated cross-sells',
          'Advanced behavioral segmentation (VIP buyers, churn risks, repeat replenishment)'
        ],
        lv: [
          'Pamesto grozu un kases sērijas ar 1-klikšķa pasūtījuma pabeigšanu',
          'Iepazīstināšanas sērija jauno apmeklētāju pārvēršanai par pircējiem',
          'Pēcpārdošanas atsauksmju lūgumi un personalizēti papildpreču ieteikumi',
          'Vieda pircēju segmentācija pēc pirkumu biežuma un vidējā groza'
        ]
      },
      metrics: [
        { label: { en: 'Email Revenue Share', lv: 'E-pastu Ieņēmumi' }, value: '32%+' },
        { label: { en: 'Flow Open Rate', lv: 'Atvēršanas Rādītājs' }, value: '48.6%' }
      ],
      techBadges: ['Klaviyo Elite', 'Shopify Sync', 'Smart Segmentation', 'DKIM/DMARC Pass']
    },
    {
      id: 'content-filming',
      serviceKey: 'content-filming',
      name: { en: 'Video Filming & UGC Studio', lv: 'Video Filmēšana & UGC Saturs' },
      badge: 'Direct-Response Creative',
      icon: <Camera className="w-5 h-5 text-purple-400" />,
      tagline: {
        en: 'Direct-response creator UGC and 4K cinema studio product filming engineered specifically to stop thumbs on TikTok, Reels, and YouTube.',
        lv: 'Autentisks satura veidotāju UGC un 4K studijas produktu video, kas radīti, lai piesaistītu uzmanību TikTok, Reels un YouTube.'
      },
      headline: {
        en: 'In-House Direct-Response Video Production Built to Stop the Scroll & Sell',
        lv: 'Pārdošanas Video & Satura Filmēšana ar Augstu Skatītāju Noturību'
      },
      deliverables: {
        en: [
          'Direct-response scriptwriting focusing on the first 3-second hook & problem-solution arc',
          'Vetted creator casting & authentic unboxing / testimonial production',
          '4K cinema camera recording (Sony FX3) with motorized turntable macro shots',
          'High-tempo editing with sound design, dynamic captions, and conversion CTAs'
        ],
        lv: [
          'Pārdošanas scenāriju izstrāde ar uzsvaru uz pirmo 3 sekunžu āķi',
          'Atlasītu satura veidotāju (UGC) piesaiste un reālu emociju iemūžināšana',
          '4K studijas filmēšana ar makro kadriem un profesionālu apgaismojumu',
          'Dinamiska montāža ar subtitriem, skaņas efektiem un pirkuma aicinājumiem'
        ]
      },
      metrics: [
        { label: { en: '3s Hook Rate', lv: '3s Āķa Noturība' }, value: '44.8%' },
        { label: { en: 'Produced Creatives', lv: 'Saražotie Video' }, value: '1,200+' }
      ],
      techBadges: ['TikTok & Reels (9:16)', '4K Cinema Sony FX3', 'Direct Response', 'UGC Network']
    }
  ];

  const current = services.find(s => s.id === activeTab) || services[0];

  return (
    <section id="growth-multipliers" className="py-20 md:py-28 relative bg-[#06040B] border-t border-purple-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-950/80 border border-blue-800/50 text-xs font-bold uppercase tracking-wider text-blue-300 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>{lang === 'en' ? 'Extended Growth Ecosystem' : 'Papildu Izaugsmes Pakalpojumi'}</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            {lang === 'en'
              ? 'Multiply Your Google Revenue with Full-Funnel Growth'
              : 'Paplašiniet Google Rezultātus ar Pilna Cikla Kanāliem'}
          </h2>
          <p className="text-purple-200/70 text-base sm:text-lg">
            {lang === 'en'
              ? 'While Google captures active high-intent search, our extended channels create visual demand on Meta, turn one-time shoppers into repeat buyers via Klaviyo, and supply constant direct-response video assets.'
              : 'Kamēr Google piesaista pircējus ar gatavu vēlmi pirkt, mūsu papildu kanāli rada pieprasījumu sociālajos tīklos, notur klientus ar e-pastiem un nodrošina pārdošanas video saturu.'}
          </p>
        </div>

        {/* 3 Additional Service Cards Selection Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {services.map((srv) => {
            const isActive = activeTab === srv.id;
            return (
              <div
                key={srv.id}
                onClick={() => setActiveTab(srv.id)}
                className={`p-6 rounded-3xl border transition-all cursor-pointer flex flex-col justify-between ${
                  isActive
                    ? 'bg-[#180F30] border-blue-500 shadow-2xl shadow-purple-950/90 scale-[1.02]'
                    : 'bg-[#130D24] border-purple-900/40 hover:border-purple-700/60 hover:bg-[#160E2A]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-black/40 text-blue-300 border border-blue-800/40">
                      {srv.badge}
                    </span>
                    <div className="p-2 rounded-xl bg-blue-950/60 border border-blue-800/40">
                      {srv.icon}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold font-display text-white mb-2">
                    {srv.name[lang]}
                  </h3>

                  <p className="text-xs text-purple-200/70 line-clamp-2 mb-4">
                    {srv.tagline[lang]}
                  </p>
                </div>

                <div className="pt-4 border-t border-purple-900/30 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {srv.metrics.map((m, idx) => (
                      <div key={idx}>
                        <span className="text-[10px] uppercase font-mono text-purple-300/60 block">{m.label[lang]}</span>
                        <span className="text-sm font-bold text-blue-400">{m.value}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigateToService(srv.serviceKey);
                    }}
                    className="p-2 rounded-xl bg-blue-950/80 hover:bg-blue-900 text-blue-200 hover:text-white transition-all text-xs font-semibold flex items-center gap-1 cursor-pointer border border-blue-800/40"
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

        {/* Selected Service Deep-Dive Showcase */}
        <div className="bg-[#130D24] rounded-3xl border border-blue-900/50 p-6 sm:p-10 shadow-2xl shadow-purple-950/90 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-blue-950/80 text-blue-300 border border-blue-800/50">
                  {current.badge}
                </span>
                <span className="text-xs text-blue-400 font-mono font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Revenue Multiplier
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display text-white leading-tight">
                {current.headline[lang]}
              </h3>

              <p className="text-sm sm:text-base text-purple-200/80 leading-relaxed">
                {current.tagline[lang]}
              </p>

              <div className="space-y-3 pt-2">
                <div className="text-xs font-bold uppercase tracking-widest text-blue-300/70">
                  {lang === 'en' ? 'Included Deliverables & Strategy:' : 'Iekļautie Risinājumi & Stratēģija:'}
                </div>
                {current.deliverables[lang].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-purple-100">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span className="leading-snug">{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => onOpenAuditModal(current.name.en)}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-xs sm:text-sm px-7 py-3.5 rounded-full shadow-xl shadow-blue-950/80 active:scale-[0.98] transition-all cursor-pointer border border-blue-400/30 flex items-center gap-2"
                >
                  <span>{translations.hero.ctaAudit[lang]}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => onNavigateToService(current.serviceKey)}
                  className="bg-[#1A1230] hover:bg-[#231842] text-blue-200 hover:text-white font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-full border border-blue-800/40 transition-all cursor-pointer flex items-center gap-2"
                >
                  <span>{lang === 'en' ? `Explore Dedicated ${current.name.en} Page` : `Apskatīt ${current.name.lv} Lapu`}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-blue-400" />
                </button>
              </div>
            </div>

            {/* Right Metric Box */}
            <div className="lg:col-span-5 bg-[#0B0813] border border-blue-900/60 rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-purple-900/30">
                <span className="text-xs font-mono text-blue-300 font-bold uppercase">
                  Verified Outcome Benchmark
                </span>
                <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-800/40">
                  Performance Track
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {current.metrics.map((m, idx) => (
                  <div key={idx} className="bg-[#1A1230] rounded-2xl p-4 border border-blue-900/40 text-center">
                    <div className="text-xs uppercase font-mono text-purple-300/70 mb-1">
                      {m.label[lang]}
                    </div>
                    <div className="text-2xl sm:text-3xl font-extrabold font-display text-blue-400">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <div className="text-[11px] font-mono uppercase text-blue-300/80 font-bold">
                  {lang === 'en' ? 'Integrations & Stack:' : 'Rīki & Tehnoloģijas:'}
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

              <div className="p-4 rounded-2xl bg-blue-950/40 border border-blue-800/30 text-xs text-purple-200/80 flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-blue-400 shrink-0" />
                <span>
                  {lang === 'en'
                    ? 'Seamlessly integrated with your Google Ads & Shopify ecosystem for cohesive attribution.'
                    : 'Nevainojami sasaistīts ar jūsu Google Ads un Shopify sistēmu kopējai peļņas uzskaitei.'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
