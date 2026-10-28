import React, { useState } from 'react';
import { translations } from '../../translations';
import { Language } from '../../types';
import { 
  Video, 
  Camera, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  TrendingUp, 
  Eye, 
  Layers, 
  Scissors, 
  Film, 
  ArrowLeft,
  Tv
} from 'lucide-react';

interface ContentFilmingLandingPageProps {
  lang: Language;
  onOpenAuditModal: (serviceName?: string) => void;
  onNavigateHome: () => void;
  onNavigateToService: (serviceKey: string) => void;
}

export const ContentFilmingLandingPage: React.FC<ContentFilmingLandingPageProps> = ({
  lang,
  onOpenAuditModal,
  onNavigateHome,
  onNavigateToService,
}) => {
  const [activeFormat, setActiveFormat] = useState<string>('ugc');

  const formats = [
    {
      id: 'ugc',
      name: { en: 'Direct-Response UGC & Reels', lv: 'Direct-Response UGC & Reels' },
      icon: <Tv className="w-5 h-5 text-purple-400" />,
      tag: '44%+ 3-Second Hook Retention',
      headline: {
        en: 'High-Converting Native UGC Video Creatives for TikTok, Meta & Shorts',
        lv: 'Autentiski UGC Video ar Augstu Skatītāju Noturību'
      },
      desc: {
        en: 'Overly polished TV commercials get skipped instantly on social feeds. We cast vetted creators, script psychologically proven 3-second hooks, and edit native vertical videos built specifically to stop thumbs and drive checkout clicks.',
        lv: 'Mākslīgi nopulētas reklāmas sociālajos tīklos vairs nestrādā. Mēs piesaistām reālus satura veidotājus, izstrādājam āķīgus scenārijus un montējam vertikālos video, kas rada tūlītēju vēlmi iegādāties.'
      },
      deliverables: {
        en: [
          'Direct-response scriptwriting focusing on the first 3-second hook & problem-solution arc',
          'Vetted creator casting & authentic unboxing / testimonial production',
          'Fast-paced editing with sound effects, dynamic captions, and clear CTA overlays',
          'Batch production delivering 10–15 ad angles per shoot for systematic testing'
        ],
        lv: [
          'Pārdošanas scenāriju izstrāde ar uzsvaru uz pirmajām 3 sekundēm',
          'Pārbaudītu satura veidotāju atlase un reālu emociju iemūžināšana',
          'Dinamiska video montāža ar subtitriem, skaņas efektiem un aicinājumiem uz rīcību',
          'Satura sērijas filmēšana (10–15 dažādi video varianti no vienas sesijas)'
        ]
      },
      metric: { label: { en: 'Thumbstop Rate', lv: '3s Skatījumu Noturība' }, value: '44.8%' }
    },
    {
      id: 'studio',
      name: { en: '4K E-Commerce Product Studio', lv: '4K E-veikala Produktu Video' },
      icon: <Camera className="w-5 h-5 text-emerald-400" />,
      tag: 'Studio Master Quality',
      headline: {
        en: 'High-End 4K Product Cinematography & Macro Showcase Shoots',
        lv: 'Augstas Izšķirtspējas 4K Produktu Studijas Video'
      },
      desc: {
        en: 'Elevate your brand perception with crisp 4K macro product shots, motorized turntable sequences, cinematic lighting, and lifestyle staging that justify premium price points.',
        lv: 'Radiet zīmola uzticamību ar profesionāliem 4K produktu video, makro kadriem, rotējošiem demonstrējumiem un studijas gaismām, kas pamato augstāku preces cenu.'
      },
      deliverables: {
        en: [
          'Professional 4K cinema camera recording (Sony FX3 / RED / anamorphic lenses)',
          'Controlled studio lighting, motorized turntable 360 showcases, and color grading',
          'Macro texture details showcasing materials, craftsmanship, and build quality',
          'Multiple aspect ratio deliverables (9:16 vertical, 1:1 feed, 16:9 desktop)'
        ],
        lv: [
          'Filmēšana ar profesionālām 4K kino kamerām un studijas gaismām',
          '360 grādu rotējošie demonstrējumi un krāsu korekcija (color grading)',
          'Makro kadri, kas parāda produkta materiālu kvalitāti un detaļas',
          'Gatavo materiālu adaptācija visiem formātiem (9:16, 1:1, 16:9)'
        ]
      },
      metric: { label: { en: 'Conversion Rate Lift', lv: 'Lapas Konversiju Pieaugums' }, value: '+38%' }
    },
    {
      id: 'corporate',
      name: { en: 'B2B & Founder Authority', lv: 'B2B & Vadības Reprezentācija' },
      icon: <Film className="w-5 h-5 text-blue-400" />,
      tag: 'High-Ticket Trust',
      headline: {
        en: 'Authority-Building Founder Interviews, Podcasts & Case Study Films',
        lv: 'Uzņēmumu Reprezentācijas & Klientu Atsauksmju Video'
      },
      desc: {
        en: 'For B2B companies closing high-ticket deals, video builds instant enterprise credibility. We shoot on-site case studies with real clients and produce thought-leadership clips for LinkedIn.',
        lv: 'B2B uzņēmumiem video ir ātrākais veids, kā radīt uzticamību. Mēs filmējam reālus klientu veiksmes stāstus un vadītāju ekspertīzes video LinkedIn tīklam.'
      },
      deliverables: {
        en: [
          'Multi-camera 4K on-site shoots with wireless lavalier audio capture',
          'Documentary-style client testimonial & transformation case study films',
          'Short-form vertical video cutdowns optimized for founder personal branding',
          'Interactive video player embeds for high-converting landing pages'
        ],
        lv: [
          'Daudzkameru 4K filmēšana ar profesionālu bezvadu audio ierakstu',
          'Dokumentālā stila klientu atsauksmju un rezultātu veiksmes stāsti',
          'Īso video izgriezumi vadītāju personīgā zīmola veidošanai',
          'Video integrācija mājaslapā bez lēnas ielādes'
        ]
      },
      metric: { label: { en: 'Lead Quality Lift', lv: 'Pieteikumu Kvalitāte' }, value: '+55%' }
    }
  ];

  const current = formats.find(f => f.id === activeFormat) || formats[0];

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
            <span className="text-white font-bold">Video Production & Creator UGC</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-20">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-950/80 border border-purple-800/50 text-xs font-bold uppercase tracking-wider text-purple-300 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>Direct-Response Creative Studio</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12] mb-6">
            <span>{lang === 'en' ? 'Direct-Response Video Production ' : 'Pārdošanas Video & Satura Filmēšana, '}</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-300 to-indigo-200">
              {lang === 'en' ? 'Built to Stop Thumbs & Sell' : 'Kas Piesaista Uzmanību'}
            </span>
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-purple-200/80 leading-relaxed mb-8 max-w-3xl mx-auto">
            {lang === 'en'
              ? 'Great ads and landing pages need compelling visual storytelling. We handle the entire creative pipeline in-house: scriptwriting, vetted creator casting, 4K studio shoots, and high-tempo direct-response editing.'
              : 'Efektīvām reklāmām un mājaslapām nepieciešams pārliecinošs vizuālais saturs. Mēs nodrošinām pilnu ciklu: no pārdošanas scenārijiem un satura veidotāju atlases līdz 4K studijas filmēšanai un dinamiskai montāžai.'}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <button
              onClick={() => onOpenAuditModal('Video Production & Creator UGC')}
              className="purple-gradient-btn text-white font-semibold text-sm px-8 py-4 rounded-full shadow-xl shadow-purple-950/80 active:scale-[0.98] transition-all cursor-pointer border border-purple-400/30 flex items-center gap-2"
            >
              <span>{lang === 'en' ? 'Book Video Production Session' : 'Pieteikt Video Filmēšanu'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#130D24] border border-purple-800/40 text-xs font-mono text-purple-300">
              <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse"></span>
              <span>Fast 5-Day Delivery Turnaround</span>
            </div>
          </div>

          {/* 4 Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-[#130D24] border border-purple-900/40 text-center">
              <div className="text-xs uppercase font-mono text-purple-300/70 font-semibold">{lang === 'en' ? '3s Hook Retention' : '3s Skatījumu Noturība'}</div>
              <div className="text-3xl font-extrabold font-display text-emerald-400 mt-1">44.8%</div>
              <div className="text-[11px] text-purple-300/60 mt-0.5">{lang === 'en' ? 'Top 5% social benchmark' : 'Sociālo tīklu tops'}</div>
            </div>

            <div className="p-5 rounded-2xl bg-[#130D24] border border-purple-900/40 text-center">
              <div className="text-xs uppercase font-mono text-purple-300/70 font-semibold">{lang === 'en' ? 'Produced Creatives' : 'Saražotie Video'}</div>
              <div className="text-3xl font-extrabold font-display text-purple-200 mt-1">1,200+</div>
              <div className="text-[11px] text-purple-300/60 mt-0.5">{lang === 'en' ? 'Tested across ad channels' : 'Testēti reklāmās'}</div>
            </div>

            <div className="p-5 rounded-2xl bg-[#130D24] border border-purple-900/40 text-center">
              <div className="text-xs uppercase font-mono text-purple-300/70 font-semibold">{lang === 'en' ? 'Resolution Quality' : 'Filmēšanas Kvalitāte'}</div>
              <div className="text-3xl font-extrabold font-display text-white mt-1">4K 10-Bit</div>
              <div className="text-[11px] text-purple-300/60 mt-0.5">Sony Cinema Line</div>
            </div>

            <div className="p-5 rounded-2xl bg-[#130D24] border border-purple-900/40 text-center">
              <div className="text-xs uppercase font-mono text-purple-300/70 font-semibold">{lang === 'en' ? 'Turnaround Time' : 'Izstrādes Laiks'}</div>
              <div className="text-3xl font-extrabold font-display text-pink-300 mt-1">5-7 Days</div>
              <div className="text-[11px] text-purple-300/60 mt-0.5">{lang === 'en' ? 'From shoot to delivery' : 'No filmēšanas līdz failiem'}</div>
            </div>
          </div>
        </div>
      </div>

      {/* 3 Formats Deep Dive */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mb-3">
            {lang === 'en' ? 'Choose Your Production Format' : 'Izvēlieties Video Formātu'}
          </h2>
          <p className="text-purple-200/70 text-sm sm:text-base">
            {lang === 'en'
              ? 'From direct-response UGC to cinematic 4K studio commercials and corporate B2B authority clips.'
              : 'No autentiskiem UGC un TikTok formātiem līdz 4K studijas produktu video un uzņēmumu reprezentācijai.'}
          </p>
        </div>

        {/* Tab Selectors */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          {formats.map((fmt) => {
            const isActive = activeFormat === fmt.id;
            return (
              <button
                key={fmt.id}
                onClick={() => setActiveFormat(fmt.id)}
                className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold border transition-all cursor-pointer flex items-center gap-2 ${
                  isActive
                    ? 'bg-purple-600 border-purple-400 text-white shadow-xl shadow-purple-950/90 scale-105'
                    : 'bg-[#130D24] border-purple-900/40 text-purple-300/80 hover:text-white hover:bg-purple-950/40'
                }`}
              >
                <span>{fmt.icon}</span>
                <span>{fmt.name[lang]}</span>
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
                <span className="text-xs text-purple-300 font-mono flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Full In-House Production
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-white">
                {current.headline[lang]}
              </h3>

              <p className="text-sm sm:text-base text-purple-200/80 leading-relaxed">
                {current.desc[lang]}
              </p>

              <div className="space-y-3 pt-2">
                <div className="text-xs font-bold uppercase tracking-widest text-purple-300/70">
                  {lang === 'en' ? 'Included In Every Shoot:' : 'Iekļauts Katrā Filmēšanas Sesijā:'}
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
                  onClick={() => onOpenAuditModal(`Content Filming (${current.name.en})`)}
                  className="purple-gradient-btn text-white font-semibold text-xs sm:text-sm px-7 py-3.5 rounded-full shadow-xl shadow-purple-950/80 active:scale-[0.98] transition-all cursor-pointer border border-purple-400/30 flex items-center gap-2"
                >
                  <span>{lang === 'en' ? `Book ${current.name.en} Package` : `Pieteikt ${current.name.lv} Sesiju`}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Metric Box */}
            <div className="lg:col-span-5 bg-[#0B0813] border border-purple-900/60 rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-purple-900/30">
                <span className="text-xs font-mono text-purple-300 font-bold uppercase">
                  Audience Retention Benchmark
                </span>
                <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-800/40">
                  Engineered Hooks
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
                  {lang === 'en' ? 'Compared to standard commercial ads' : 'Salīdzinājumā ar parastām reklāmām'}
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-[11px] font-mono uppercase text-purple-400/80 font-bold">
                  {lang === 'en' ? 'Hardware & Production Suite:' : 'Filmēšanas Tehnika:'}
                </div>
                <div className="flex flex-wrap gap-2">
                  {['Sony FX3 Cinema Cameras', 'Aputure Studio Lighting', 'DJI Wireless Audio', 'DaVinci Resolve Color', 'Final Cut & Premiere Pro'].map((tool, idx) => (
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
                    ? 'All raw 4K footage and multi-format cutdowns handed over with commercial usage rights.'
                    : 'Visi 4K izejmateriāli un gatavie video tiek nodoti ar pilnām komerciālās izmantošanas tiesībām.'}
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
            {lang === 'en' ? 'Growth Stack' : 'Citi Pakalpojumi'}
          </div>
          <h4 className="text-lg font-bold text-white">
            {lang === 'en' ? 'Deploy Your New Videos In High-Performance Ad Campaigns' : 'Palaidiet Jaunos Video Reklāmās'}
          </h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {[
            { id: 'google-ads', name: { en: 'Google Ads & Shopping', lv: 'Google Ads Reklāmas' }, desc: 'YouTube Shorts & Demand Gen VAC' },
            { id: 'meta-ads', name: { en: 'Meta Ads (FB & IG)', lv: 'Meta Ads Reklāmas' }, desc: 'Reels ads & Advantage+ scaling' },
            { id: 'web-development', name: { en: 'Website Dev & CRO', lv: 'Mājaslapu Izstrāde' }, desc: 'High-converting video landing pages' },
            { id: 'seo', name: { en: 'SEO Domination', lv: 'SEO Optimizācija' }, desc: 'Organic traffic & video rich snippets' },
            { id: 'email-marketing', name: { en: 'Klaviyo Email Flows', lv: 'E-pastu Mārketings' }, desc: 'Engaging GIF & video email campaigns' },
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
