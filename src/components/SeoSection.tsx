import React, { useState } from 'react';
import { translations } from '../translations';
import { Language } from '../types';
import { 
  Search, 
  TrendingUp, 
  Globe2, 
  Link2, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  Gauge, 
  Database,
  FileCode2,
  BarChart3,
  Award
} from 'lucide-react';

interface SeoSectionProps {
  lang: Language;
  onOpenAuditModal: () => void;
}

export const SeoSection: React.FC<SeoSectionProps> = ({ lang, onOpenAuditModal }) => {
  const t = translations.seo;
  const [activeTab, setActiveTab] = useState<number>(0);

  const pillars = [
    {
      id: 'technical',
      icon: <Gauge className="w-5 h-5" />,
      title: {
        en: 'Technical SEO & Core Web Vitals',
        lv: 'Tehniskais SEO un Lapas Ātrums'
      },
      badge: 'Infrastructure',
      desc: {
        en: 'We eliminate crawl budget bottlenecks, fix render-blocking scripts, implement rich Schema JSON-LD markup, and ensure 95+ Mobile PageSpeed scores.',
        lv: 'Mēs novēršam koda kļūdas, indeksēšanas šķēršļus, ieviešam Schema JSON-LD strukturētos datus un panākam 95+ PageSpeed rezultātu.'
      },
      points: {
        en: [
          'Core Web Vitals green scores (LCP < 1.8s, CLS < 0.05)',
          'Schema.org / JSON-LD rich snippet architecture',
          'Faceted navigation canonicalization & pagination',
          'JavaScript rendering & dynamic hydration audits',
          'Automated 404 & redirect loop resolution'
        ],
        lv: [
          'Core Web Vitals zaļā zona (LCP < 1.8s, CLS < 0.05)',
          'Schema.org / JSON-LD bagātināto rezultātu ieviešana',
          'Filtru un preču lapu kanonizācijas sakārtošana',
          'JavaScript renderēšanas un indeksēšanas optimizācija',
          'Bojāto saišu un 404 kļūdu automātiska novēršana'
        ]
      },
      metric: { label: { en: 'Crawl Efficiency', lv: 'Indeksēšanas Ātrums' }, value: '99.4%' }
    },
    {
      id: 'commercial',
      icon: <Search className="w-5 h-5" />,
      title: {
        en: 'High-Intent E-Com & B2B Keyword Clustering',
        lv: 'Pirkšanas Atslēgvārdu Atlasīšana & Klasteri'
      },
      badge: 'Intent Mapping',
      desc: {
        en: 'We bypass low-value informational fluff and target high-commercial-intent search queries that drive qualified checkout visits and high-ticket inquiries.',
        lv: 'Mēs mērķējam uz komerciālajiem un pirkšanas atslēgvārdiem, kas nodrošina reālus pasūtījumus un biznesa klientu pieteikumus.'
      },
      points: {
        en: [
          'Semantic keyword clustering & search intent mapping',
          'High-converting category & collection page copy',
          'Internal linking architecture based on PageRank flow',
          'Competitor keyword gap & revenue opportunity discovery',
          'Product schema & merchant review integration'
        ],
        lv: [
          'Semantiskie atslēgvārdu klasteri un pircēju nodoma analīze',
          'Kategoriju un preču lapu optimizācija augstākai konversijai',
          'Iekšējo saišu struktūra PageRank plūsmas maksimizēšanai',
          'Konkurentu atslēgvārdu robu un iespēju analīze',
          'Preču un klientu atsauksmju zvaigžņu rādīšana Google meklēšanā'
        ]
      },
      metric: { label: { en: 'Top 3 Keyword Lift', lv: 'Top 3 Pozīciju Pieaugums' }, value: '+310%' }
    },
    {
      id: 'backlinks',
      icon: <Link2 className="w-5 h-5" />,
      title: {
        en: 'Digital PR & High-Authority Link Acquisition',
        lv: 'Digitālais PR & Augstas Autoritātes Saites'
      },
      badge: 'Domain Authority',
      desc: {
        en: 'White-hat editorial link placements in Tier 1 European publications, industry news outlets, and niche leaders to skyrocket your domain authority (DR).',
        lv: 'Reālas publikācijas un saites vadošajos medijos, nozares portālos un uzticamos resursos, kas būtiski paaugstina jūsu domēna autoritāti.'
      },
      points: {
        en: [
          'Editorial placements in DR 50–85+ authoritative domains',
          'Data-driven digital PR campaigns & press releases',
          'Competitor backlink profile reverse engineering',
          'Anchor text ratio balancing to avoid algorithmic penalties',
          'Zero PBNs or spam directories — 100% white-hat safety'
        ],
        lv: [
          'Publikācijas DR 50–85+ autoritatīvos ziņu un nozares medijos',
          'Datu vadītas sabiedrisko attiecību un PR kampaņas',
          'Konkurentu saišu profila detalizēta analīze',
          'Droša saišu enkura tekstu struktūra bez Google sodu riska',
          'Tikai uzticamas un manuāli atlasītas saites'
        ]
      },
      metric: { label: { en: 'Avg. Domain Rating Lift', lv: 'Domēna Reitinga Pieaugums' }, value: '+24 DR' }
    },
    {
      id: 'international',
      icon: <Globe2 className="w-5 h-5" />,
      title: {
        en: 'Multilingual & International SERP Domination',
        lv: 'Starptautiskais & Daudzvalodu SEO'
      },
      badge: 'Global Reach',
      desc: {
        en: 'Flawless Hreflang technical structure, localized content optimization, and geo-targeted ranking strategies across the Baltics, Scandinavia, DACH, and the UK.',
        lv: 'Nevainojama Hreflang struktūra, lokalizēts saturs un reģionālā optimizācija Baltijā, Skandināvijā, Vācijā un citās Eiropas valstīs.'
      },
      points: {
        en: [
          'Complex Hreflang tag implementation without conflicts',
          'Subdirectory vs. ccTLD international SEO strategy',
          'Native keyword localization for European languages',
          'Local Google Business Profile & citation synchronization',
          'Multi-currency and geo-IP redirect compatibility'
        ],
        lv: [
          'Kompleksa Hreflang marķējuma ieviešana bez kļūdām',
          'Starptautiskā domēnu un apakšmapju stratēģija',
          'Vietējo atslēgvārdu un kultūras adaptācija katrā tirgū',
          'Google Business Profile un vietējo katalogu sinhronizācija',
          'Daudzvalūtu un ģeogrāfiskās pāradresācijas saskaņošana'
        ]
      },
      metric: { label: { en: 'Organic Revenue Surge', lv: 'Organiskie Ieņēmumi' }, value: '+195%' }
    }
  ];

  return (
    <section id="seo" className="py-20 md:py-28 relative bg-[#0B0813] border-t border-purple-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-950/80 border border-purple-800/50 text-xs font-bold uppercase tracking-wider text-purple-300 mb-3">
            <TrendingUp className="w-3.5 h-3.5 text-purple-400" />
            <span>{t.badge[lang]}</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            {t.title[lang]}
          </h2>
          <p className="text-purple-200/70 text-base sm:text-lg">
            {t.subtitle[lang]}
          </p>
        </div>

        {/* Pillar Tabs & Main Visual Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Navigation Buttons */}
          <div className="lg:col-span-4 space-y-3">
            {pillars.map((p, idx) => {
              const isActive = activeTab === idx;
              return (
                <button
                  key={p.id}
                  onClick={() => setActiveTab(idx)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                    isActive
                      ? 'bg-gradient-to-r from-[#1F123B] to-[#160D2C] border-purple-500 shadow-xl shadow-purple-950/80 text-white'
                      : 'bg-[#130D24] border-purple-900/40 text-purple-300/70 hover:text-white hover:bg-purple-950/40'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      isActive ? 'bg-purple-600 text-white shadow-md' : 'bg-[#1A1230] text-purple-400 border border-purple-800/40'
                    }`}>
                      {p.icon}
                    </div>
                    <div>
                      <div className="text-[10px] font-mono uppercase font-bold tracking-wider text-purple-400">
                        {p.badge}
                      </div>
                      <div className="text-sm font-bold text-white">
                        {p.title[lang]}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className={`w-4 h-4 transition-transform ${isActive ? 'text-purple-400 translate-x-1' : 'text-purple-700'}`} />
                </button>
              );
            })}

            {/* Quick SEO Audit Callout Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-b from-[#1A1230] to-[#120B24] border border-purple-800/40 text-white space-y-3 mt-6">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
                <Sparkles className="w-4 h-4" />
                <span>Free Organic Growth Audit</span>
              </div>
              <p className="text-xs text-purple-200/80 leading-relaxed">
                Discover what keywords your top 3 competitors rank for that you're missing out on.
              </p>
              <button
                onClick={onOpenAuditModal}
                className="w-full purple-gradient-btn text-white text-xs font-semibold py-3 rounded-full shadow-md transition-all cursor-pointer border border-purple-400/20"
              >
                {t.cta[lang]}
              </button>
            </div>
          </div>

          {/* Right Active Pillar Deep-Dive Card */}
          <div className="lg:col-span-8 bg-[#130D24] rounded-3xl border border-purple-800/50 p-6 sm:p-9 shadow-2xl shadow-purple-950/90 relative overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-purple-900/30">
              <div>
                <span className="text-xs font-mono font-bold text-purple-400 uppercase tracking-widest">
                  Pillar 0{activeTab + 1} • {pillars[activeTab].badge}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-display text-white mt-1">
                  {pillars[activeTab].title[lang]}
                </h3>
              </div>

              <div className="px-4 py-2 rounded-2xl bg-[#1A1230] border border-purple-800/50 text-right">
                <div className="text-[10px] uppercase font-mono text-purple-300/60 font-semibold">
                  {pillars[activeTab].metric.label[lang]}
                </div>
                <div className="text-xl font-bold font-mono text-emerald-400">
                  {pillars[activeTab].metric.value}
                </div>
              </div>
            </div>

            <p className="text-sm text-purple-200/80 leading-relaxed my-6">
              {pillars[activeTab].desc[lang]}
            </p>

            {/* Checklist */}
            <div className="space-y-3 mb-8">
              <div className="text-xs font-bold uppercase tracking-widest text-purple-300/70">
                Technical Execution Specifications:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {pillars[activeTab].points[lang].map((point, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-[#1A1230] border border-purple-900/40 flex items-start gap-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span className="text-xs text-purple-100 leading-snug">{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive SERP Simulator Box */}
            <div className="p-5 rounded-2xl bg-[#0B0813] border border-purple-900/50 space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono text-purple-400">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  Google SERP Rank Position #1
                </span>
                <span className="text-purple-400/60">Rich Product Snippet</span>
              </div>
              <div className="text-sm font-bold text-indigo-300 truncate hover:underline cursor-pointer">
                Ahead Media — Enterprise SEO & Revenue Domination
              </div>
              <div className="text-xs text-purple-200/70 line-clamp-2">
                Dominate organic search with technical Core Web Vitals perfection, commercial keyword clusters, and tier-1 authoritative editorial backlinks.
              </div>
              <div className="flex items-center gap-2 text-[11px] text-amber-400 pt-1">
                <span>★★★★★ 5.0 (48 reviews)</span>
                <span className="text-purple-400/50">•</span>
                <span className="text-purple-300">Verified Organic Client Success</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
