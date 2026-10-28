import React, { useState } from 'react';
import { translations } from '../../translations';
import { Language } from '../../types';
import { 
  TrendingUp, 
  Search, 
  Globe2, 
  Link2, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Gauge, 
  Database,
  ArrowLeft,
  Award,
  Layers
} from 'lucide-react';

interface SeoLandingPageProps {
  lang: Language;
  onOpenAuditModal: (serviceName?: string) => void;
  onNavigateHome: () => void;
  onNavigateToService: (serviceKey: string) => void;
}

export const SeoLandingPage: React.FC<SeoLandingPageProps> = ({
  lang,
  onOpenAuditModal,
  onNavigateHome,
  onNavigateToService,
}) => {
  const [activeTab, setActiveTab] = useState<string>('technical');

  const pillars = [
    {
      id: 'technical',
      name: { en: 'Technical SEO & Core Web Vitals', lv: 'Tehniskais SEO & Lapas Ātrums' },
      icon: <Gauge className="w-5 h-5 text-purple-400" />,
      tag: 'Infrastructure Authority',
      title: {
        en: 'Eliminate Crawl Bottlenecks & Achieve 95+ Mobile PageSpeed Scores',
        lv: 'Novērsiet Koda Kļūdas un Panāciet 95+ Lapas Ielādes Ātrumu'
      },
      desc: {
        en: 'Search engine bots must be able to index your catalog without friction. We resolve render-blocking scripts, faceted navigation duplicate content, and inject rich Schema.org JSON-LD structured data.',
        lv: 'Meklētājprogrammu robotiem ir jāspēj indeksēt jūsu e-veikals bez aiztures. Mēs novēršam JavaScript kļūdas, filtru dublēšanos un ieviešam Schema.org JSON-LD strukturētos datus.'
      },
      deliverables: {
        en: [
          'Core Web Vitals green scores (LCP < 1.8s, CLS < 0.05, INP < 150ms)',
          'Schema.org / JSON-LD rich snippet architecture (Product, Offer, Review, FAQ)',
          'Faceted navigation canonicalization & automated pagination cleanup',
          'Automated crawl budget audit & 404/redirect chain resolution'
        ],
        lv: [
          'Core Web Vitals zaļā zona (LCP < 1.8s, CLS < 0.05, INP < 150ms)',
          'Schema.org / JSON-LD preču un vērtējumu strukturēto datu ieviešana',
          'Filtru un preču lapu kanonisko saišu (canonical) sakārtošana',
          'Indeksēšanas budžeta audits un 404/novirzīšanas kļūdu labošana'
        ]
      },
      metric: { label: { en: 'Crawl Efficiency', lv: 'Indeksēšanas Ātrums' }, value: '99.4%' }
    },
    {
      id: 'commercial',
      name: { en: 'Commercial Keyword Mapping', lv: 'Komerciālo Atslēgvārdu Mapēšana' },
      icon: <Search className="w-5 h-5 text-emerald-400" />,
      tag: 'High-Intent Ranking',
      title: {
        en: 'Dominate High-Value Commercial Intent Queries That Drive Revenue',
        lv: 'Ieņemiet Pirmās Pozīcijas Atslēgvārdiem ar Augstu Pirkšanas Nodomu'
      },
      desc: {
        en: 'Ranking for vanity keywords is meaningless. We map transactional search queries to high-margin collection pages, product categories, and buying guides with semantic topical authority.',
        lv: 'Augstas pozīcijas vispārīgos vārdos bez pirkumiem nedod labumu. Mēs optimizējam kategoriju lapas tieši tiem vārdiem, kurus pircēji ievada pirms pasūtījuma veikšanas.'
      },
      deliverables: {
        en: [
          'High-intent commercial keyword clustering & search volume mapping',
          'E-commerce category content optimization with semantic LSI coverage',
          'Search intent alignment (Transactional vs. Commercial Investigation)',
          'Internal linking architecture channeling PageRank to high-margin products'
        ],
        lv: [
          'Pirkšanas atslēgvārdu klasterizācija un pieprasījuma analīze',
          'E-veikala kategoriju un preču aprakstu semantiskā optimizācija',
          'Meklēšanas nodoma saskaņošana ar atbilstošām mērķlapām',
          'Iekšējo saišu struktūra autoritātes novirzīšanai uz pelnošākajām precēm'
        ]
      },
      metric: { label: { en: 'Top 3 Keyword Lift', lv: 'Top 3 Pozīciju Pieaugums' }, value: '+310%' }
    },
    {
      id: 'digitalpr',
      name: { en: 'Editorial Link Building & PR', lv: 'Saites & Starptautiskais SEO' },
      icon: <Link2 className="w-5 h-5 text-blue-400" />,
      tag: 'Domain Rating 50-85+',
      title: {
        en: 'High-Authority Editorial Backlinks & Multi-Country Hreflang SEO',
        lv: 'Augstas Autoritātes Saites un Starptautiskais Hreflang SEO'
      },
      desc: {
        en: 'We build clean, white-hat editorial backlinks from tier-1 Baltic, Nordic, and European media outlets to skyrocket your domain authority, paired with flawless multi-language hreflang setups.',
        lv: 'Mēs nodrošinām kvalitatīvas publikācijas un saites vadošajos nozares medijos un ziņu portālos, apvienojumā ar pareizu daudzvalodu hreflang struktūru eksportam.'
      },
      deliverables: {
        en: [
          'White-hat editorial link placements in verified industry publications (DR 50–85+)',
          'Digital PR campaigns creating organic press citations and brand mentions',
          'Multilingual hreflang and ccTLD international SEO architecture',
          'Toxic backlink disavowal & link velocity monitoring'
        ],
        lv: [
          'Kvalitatīvas publikācijas autoritatīvos ziņu portālos un nozares medijos',
          'Digitālais PR un zīmola pieminējumu piesaiste dabiskai autoritātei',
          'Daudzvalodu Hreflang un starptautisko domēnu struktūras ieviešana',
          'Regulāra saišu profila uzraudzība un kaitīgo saišu noraidīšana'
        ]
      },
      metric: { label: { en: 'Organic Revenue Lift', lv: 'Organisko Ieņēmumu Pieaugums' }, value: '+195%' }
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
            <span>Google Growth Agency</span>
            <span>/</span>
            <span className="text-white font-bold">SEO & Organic Authority</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-20">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-950/80 border border-purple-800/50 text-xs font-bold uppercase tracking-wider text-purple-300 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>Core Growth Pillar: Organic Authority</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12] mb-6">
            <span>{lang === 'en' ? 'Dominate Google Rankings with ' : 'Ieņemiet Top Pozīcijas Google ar '}</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-300 to-purple-200">
              {lang === 'en' ? 'Compounding Organic Traffic' : 'Organisko Apmeklētāju Plūsmu'}
            </span>
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-purple-200/80 leading-relaxed mb-8 max-w-3xl mx-auto">
            {lang === 'en'
              ? 'Stop relying solely on paid ads. We engineer high-ranking category architectures, sub-second Core Web Vitals, and authoritative editorial backlinks that turn organic search into your most profitable revenue channel.'
              : 'Nepaļaujieties tikai uz maksas reklāmām. Mēs veidojam tehniski nevainojamu vietnes struktūru, 95+ lapas ielādes ātrumu un autoritatīvas atpakaļsaites, kas padara Google meklēšanu par jūsu ienesīgāko kanālu.'}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <button
              onClick={() => onOpenAuditModal('SEO & Organic Authority')}
              className="purple-gradient-btn text-white font-semibold text-sm px-8 py-4 rounded-full shadow-xl shadow-purple-950/80 active:scale-[0.98] transition-all cursor-pointer border border-purple-400/30 flex items-center gap-2"
            >
              <span>{lang === 'en' ? 'Request Free Technical SEO Audit' : 'Pieteikt Bezmaksas SEO Auditu'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#130D24] border border-purple-800/40 text-xs font-mono text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Full SERP & Backlink Audit in 24h</span>
            </div>
          </div>

          {/* 4 Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-[#130D24] border border-purple-900/40 text-center">
              <div className="text-xs uppercase font-mono text-purple-300/70 font-semibold">{lang === 'en' ? 'Top 3 Keyword Lift' : 'Top 3 Pozīcijas'}</div>
              <div className="text-3xl font-extrabold font-display text-emerald-400 mt-1">+310%</div>
              <div className="text-[11px] text-purple-300/60 mt-0.5">{lang === 'en' ? 'In first 6 months' : 'Pirmo 6 mēnešu laikā'}</div>
            </div>

            <div className="p-5 rounded-2xl bg-[#130D24] border border-purple-900/40 text-center">
              <div className="text-xs uppercase font-mono text-purple-300/70 font-semibold">{lang === 'en' ? 'Organic Revenue' : 'Organiskie Ieņēmumi'}</div>
              <div className="text-3xl font-extrabold font-display text-purple-200 mt-1">+195%</div>
              <div className="text-[11px] text-purple-300/60 mt-0.5">{lang === 'en' ? 'Compounding YoY' : 'Gada pieaugums'}</div>
            </div>

            <div className="p-5 rounded-2xl bg-[#130D24] border border-purple-900/40 text-center">
              <div className="text-xs uppercase font-mono text-purple-300/70 font-semibold">{lang === 'en' ? 'Core Web Vitals' : 'Lapas Ātrums'}</div>
              <div className="text-3xl font-extrabold font-display text-white mt-1">98/100</div>
              <div className="text-[11px] text-purple-300/60 mt-0.5">Google PageSpeed Green</div>
            </div>

            <div className="p-5 rounded-2xl bg-[#130D24] border border-purple-900/40 text-center">
              <div className="text-xs uppercase font-mono text-purple-300/70 font-semibold">{lang === 'en' ? 'Editorial Backlinks' : 'Mediju Saites'}</div>
              <div className="text-3xl font-extrabold font-display text-indigo-300 mt-1">DR 50–85</div>
              <div className="text-[11px] text-purple-300/60 mt-0.5">Baltic & EU Media</div>
            </div>
          </div>
        </div>
      </div>

      {/* 3 Pillars Deep Dive */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mb-3">
            {lang === 'en' ? 'How We Build Organic Dominance' : 'Kā Mēs Nodrošinām Ilgtermiņa Pozīcijas'}
          </h2>
          <p className="text-purple-200/70 text-sm sm:text-base">
            {lang === 'en'
              ? 'A 3-pronged approach combining technical infrastructure, commercial query targeting, and tier-1 backlinks.'
              : 'Visaptveroša pieeja: tehniskais ātrums, precīzi pirkšanas atslēgvārdi un uzticamas saites.'}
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

        {/* Content Box */}
        <div className="bg-[#130D24] rounded-3xl border border-purple-800/50 p-6 sm:p-10 shadow-2xl shadow-purple-950/90">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-purple-950/80 text-purple-300 border border-purple-800/50">
                  {current.tag}
                </span>
                <span className="text-xs text-emerald-400 font-mono flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Sustainable Growth
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-white">
                {current.title[lang]}
              </h3>

              <p className="text-sm sm:text-base text-purple-200/80 leading-relaxed">
                {current.desc[lang]}
              </p>

              <div className="space-y-3 pt-2">
                <div className="text-xs font-bold uppercase tracking-widest text-purple-300/70">
                  {lang === 'en' ? 'Core Deliverables:' : 'Iekļautie Risinājumi:'}
                </div>
                {current.deliverables[lang].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-purple-100">
                    <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span className="leading-snug">{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <button
                  onClick={() => onOpenAuditModal(`SEO (${current.name.en})`)}
                  className="purple-gradient-btn text-white font-semibold text-xs sm:text-sm px-7 py-3.5 rounded-full shadow-xl shadow-purple-950/80 active:scale-[0.98] transition-all cursor-pointer border border-purple-400/30 flex items-center gap-2"
                >
                  <span>{lang === 'en' ? `Get Free ${current.name.en} Plan` : `Pieteikt ${current.name.lv} Auditu`}</span>
                  <ArrowRight className="w-4 h-4" />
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
                  White-Hat Standard
                </span>
              </div>

              <div className="bg-[#1A1230] rounded-2xl p-5 border border-purple-800/40 text-center">
                <div className="text-xs uppercase font-mono text-purple-300/70 mb-1">
                  {current.metric.label[lang]}
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold font-display text-emerald-400">
                  {current.metric.value}
                </div>
                <div className="text-[11px] text-purple-300/60 mt-1">
                  {lang === 'en' ? 'Average lift across portfolio' : 'Vidējais pieaugums klientu vietnēs'}
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-[11px] font-mono uppercase text-purple-400/80 font-bold">
                  {lang === 'en' ? 'Specialized Tooling:' : 'Izmantotie Rīki:'}
                </div>
                <div className="flex flex-wrap gap-2">
                  {['Google Search Console', 'Ahrefs Enterprise', 'Screaming Frog SEO Spider', 'Schema.org JSON-LD', 'PageSpeed Insights'].map((tool, idx) => (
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
                    ? '100% white-hat techniques compliant with all Google helpful content algorithms.'
                    : '100% drošas metodes, kas atbilst visām jaunākajām Google algoritmu prasībām.'}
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
            {lang === 'en' ? 'Full Growth Stack' : 'Citi Pakalpojumi'}
          </div>
          <h4 className="text-lg font-bold text-white">
            {lang === 'en' ? 'Pair Organic SEO with Paid Channels' : 'Apvienojiet SEO ar Maksas Reklāmām'}
          </h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {[
            { id: 'google-ads', name: { en: 'Google Ads & Shopping', lv: 'Google Ads Reklāmas' }, desc: '5.4x average ROAS & high intent' },
            { id: 'web-development', name: { en: 'Website Dev & CRO', lv: 'Mājaslapu Izstrāde' }, desc: '98/100 PageSpeed & 1-step checkout' },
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
