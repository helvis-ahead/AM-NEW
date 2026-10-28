import React, { useState } from 'react';
import { translations } from '../translations';
import { Language } from '../types';
import { 
  Video, 
  Film, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Play, 
  Zap, 
  Sliders, 
  Camera, 
  Tv, 
  Layers,
  Flame
} from 'lucide-react';

interface ContentFilmingSectionProps {
  lang: Language;
  onOpenAuditModal: () => void;
}

export const ContentFilmingSection: React.FC<ContentFilmingSectionProps> = ({ lang, onOpenAuditModal }) => {
  const t = translations.content;
  const [activeCreativeTab, setActiveCreativeTab] = useState<string>('ugc');

  const creativeFormats = [
    {
      id: 'ugc',
      name: { en: 'Direct-Response UGC & Creator Ads', lv: 'UGC Saturs & Pārdošanas Video' },
      badge: 'Native & High-Converting',
      desc: {
        en: 'Authentic, native content filmed by vetted Baltic and European creators. Scripted with direct-response psychological triggers, problem agitation, and undeniable social proof.',
        lv: 'Autentisks saturs, ko filmē profesionāli satura veidotāji. Izstrādāts ar skaidru mērķi – pārliecināt skatītāju un panākt tūlītēju pirkumu.'
      },
      deliverables: {
        en: [
          'Vetted creator casting matched to your ideal demographic',
          'Psychology-driven hook, body, and CTA scriptwriting',
          'Native 9:16 vertical filming tailored for TikTok & Reels',
          'Dynamic caption overlays, sound effects & pacing cuts',
          '3-5 distinct hook variations per creator video'
        ],
        lv: [
          'Atbilstošu satura veidotāju atlase jūsu mērķauditorijai',
          'Pārdomātu scenāriju izstrāde ar spēcīgiem āķiem',
          'Vertikālais 9:16 formāts TikTok, Reels un Shorts reklāmām',
          'Dinamiski subtitri, skaņas efekti un ritmiska montāža',
          '3–5 dažādu sākuma āķu (hooks) variācijas katram video'
        ]
      },
      stats: { thumbstop: '42.8%', cpaDrop: '-38%' }
    },
    {
      id: 'studio',
      name: { en: '4K Studio Product Cinematography', lv: '4K Studijas Produktu Filmēšana' },
      badge: 'Premium Cinematic Quality',
      desc: {
        en: 'High-end studio lighting, macro texture close-ups, dynamic 60fps slow-motion unboxings, and 3D motion graphics that establish immediate luxury brand authority.',
        lv: 'Augstākās klases studijas apgaismojums, makro detaļas, 60fps palēninājuma kadri un 3D animācijas, kas piešķir produktam premium vērtību.'
      },
      deliverables: {
        en: [
          '4K cinema camera filming with motorized sliders & macro lenses',
          'Custom studio set styling and high-contrast atmospheric lighting',
          'Product texture, unboxing, and functional application shots',
          'Color grading matched precisely to your brand guidelines',
          'Delivered in both 9:16 vertical and 16:9 widescreen formats'
        ],
        lv: [
          '4K kinematogrāfiska filmēšana ar makro objektīviem',
          'Pielāgota studijas vide un profesionāls apgaismojums',
          'Tekstūru, iepakojuma un produkta lietošanas demonstrācija',
          'Krāsu korekcija saskaņā ar jūsu zīmola vizuālo identitāti',
          'Gatavi materiāli gan vertikālajā (9:16), gan horizontālajā (16:9) formātā'
        ]
      },
      stats: { thumbstop: '48.5%', cpaDrop: '-44%' }
    },
    {
      id: 'hooks',
      name: { en: 'High-Velocity Ad Creative Testing Matrix', lv: 'Radošo Materiālu A/B Testēšanas Sistēma' },
      badge: 'Scale & Fatigue Defense',
      desc: {
        en: 'We systematically iterate and test 10–20 creative angles each month (Problem-Solution, Us vs Them, ASMR, Green Screen Reactions) to outpace ad fatigue on Meta & TikTok.',
        lv: 'Mēs katru mēnesi izstrādājam un testējam 10–20 dažādus reklāmas leņķus, lai novērstu reklāmu nogurumu un nepārtraukti atrastu jaunus uzvarētājus.'
      },
      deliverables: {
        en: [
          'Weekly creative sprint cycles based on live ad performance data',
          'Hook rate and hold rate forensic video analytics',
          'Iterative voiceover & soundtrack split testing',
          'High-converting static carousels & video end-cards',
          'Full commercial rights and raw asset access'
        ],
        lv: [
          'Iknedēļas jaunu video materiālu piegāde pēc reklāmu datiem',
          'Skatījumu noturības (Hook & Hold Rate) precīza analīze',
          'Balsu un fona mūzikas A/B variācijas',
          'Konversijām veidoti statiskie un karuseļa formāti',
          'Pilnas komerciālās tiesības un izejmateriālu pieejamība'
        ]
      },
      stats: { thumbstop: '52.1%', cpaDrop: '-49%' }
    }
  ];

  const activeCreative = creativeFormats.find(c => c.id === activeCreativeTab) || creativeFormats[0];

  return (
    <section id="content-filming" className="py-20 md:py-28 relative bg-[#06040B] border-t border-purple-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-950/80 border border-purple-800/50 text-xs font-bold uppercase tracking-wider text-purple-300 mb-3">
            <Camera className="w-3.5 h-3.5 text-purple-400" />
            <span>{t.badge[lang]}</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            {t.title[lang]}
          </h2>
          <p className="text-purple-200/70 text-base sm:text-lg">
            {t.subtitle[lang]}
          </p>
        </div>

        {/* Creative Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {creativeFormats.map(c => (
            <button
              key={c.id}
              onClick={() => setActiveCreativeTab(c.id)}
              className={`px-6 py-3 rounded-full text-xs sm:text-sm font-bold border transition-all cursor-pointer flex items-center gap-2.5 ${
                activeCreativeTab === c.id
                  ? 'bg-purple-600 border-purple-400 text-white shadow-lg shadow-purple-950/90'
                  : 'bg-[#130D24] border-purple-900/40 text-purple-300/70 hover:text-white hover:bg-purple-950/40'
              }`}
            >
              <Film className="w-3.5 h-3.5" />
              <span>{c.name[lang]}</span>
            </button>
          ))}
        </div>

        {/* Active Creative Feature Box */}
        <div className="bg-[#130D24] rounded-3xl border border-purple-900/50 p-6 sm:p-10 shadow-2xl shadow-purple-950/90 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-[#1A1230] text-purple-300 border border-purple-800/40">
                  {activeCreative.badge}
                </span>
                <span className="text-xs text-amber-400 font-mono font-bold flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5" /> High Retention Framework
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold font-display text-white">
                {activeCreative.name[lang]}
              </h3>

              <p className="text-sm text-purple-200/80 leading-relaxed">
                {activeCreative.desc[lang]}
              </p>

              <div className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-widest text-purple-300/70">
                  Included Production Specifications:
                </div>
                {activeCreative.deliverables[lang].map((d, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-purple-100">
                    <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span>{d}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex items-center gap-4">
                <button
                  onClick={onOpenAuditModal}
                  className="purple-gradient-btn text-white font-semibold text-xs sm:text-sm px-7 py-3.5 rounded-full shadow-lg shadow-purple-950/80 transition-all cursor-pointer border border-purple-400/30 flex items-center gap-2"
                >
                  <span>{t.cta[lang]}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Video Performance HUD Visualizer */}
            <div className="lg:col-span-5 bg-[#0B0813] border border-purple-900/60 rounded-2xl p-6 space-y-5">
              <div className="flex items-center justify-between pb-4 border-b border-purple-900/30">
                <div className="flex items-center gap-2 text-xs font-mono text-purple-300">
                  <Video className="w-4 h-4 text-purple-400" />
                  <span>Video Retention & Ad Metrics</span>
                </div>
                <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/40">
                  Direct Response
                </span>
              </div>

              {/* Stat 1: 3-Second Hook Rate */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-purple-200">
                  <span>Avg. 3-Second Hook Stop Rate</span>
                  <span className="font-mono font-bold text-emerald-400">{activeCreative.stats.thumbstop}</span>
                </div>
                <div className="h-2 w-full bg-[#1A1230] rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-purple-500 to-emerald-400 w-[84%] rounded-full"></div>
                </div>
              </div>

              {/* Stat 2: CAC Reduction */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-purple-200">
                  <span>Paid Ad CAC Reduction</span>
                  <span className="font-mono font-bold text-purple-300">{activeCreative.stats.cpaDrop}</span>
                </div>
                <div className="h-2 w-full bg-[#1A1230] rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-violet-600 to-purple-400 w-[78%] rounded-full"></div>
                </div>
              </div>

              {/* Output Formats */}
              <div className="p-3.5 rounded-xl bg-[#1A1230] border border-purple-900/40 space-y-2">
                <div className="text-[10px] uppercase font-mono text-purple-300/70 font-semibold">
                  Multi-Platform Export Matrix:
                </div>
                <div className="flex flex-wrap gap-1.5 text-[11px] font-mono text-white">
                  <span className="px-2 py-0.5 rounded bg-purple-950/80 border border-purple-800/50">TikTok (9:16)</span>
                  <span className="px-2 py-0.5 rounded bg-purple-950/80 border border-purple-800/50">Meta Reels & Stories</span>
                  <span className="px-2 py-0.5 rounded bg-purple-950/80 border border-purple-800/50">YouTube Shorts</span>
                  <span className="px-2 py-0.5 rounded bg-purple-950/80 border border-purple-800/50">4K Widescreen (16:9)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
