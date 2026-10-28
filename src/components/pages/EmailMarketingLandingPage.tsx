import React, { useState } from 'react';
import { translations } from '../../translations';
import { Language } from '../../types';
import { 
  Mail, 
  Send, 
  Repeat, 
  Users, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  TrendingUp, 
  Percent, 
  Clock, 
  ArrowLeft,
  HeartHandshake
} from 'lucide-react';

interface EmailMarketingLandingPageProps {
  lang: Language;
  onOpenAuditModal: (serviceName?: string) => void;
  onNavigateHome: () => void;
  onNavigateToService: (serviceKey: string) => void;
}

export const EmailMarketingLandingPage: React.FC<EmailMarketingLandingPageProps> = ({
  lang,
  onOpenAuditModal,
  onNavigateHome,
  onNavigateToService,
}) => {
  const [selectedFlowIndex, setSelectedFlowIndex] = useState<number>(0);

  const flows = [
    {
      id: 'welcome',
      name: { en: 'High-Converting Welcome Series', lv: 'Jauno Klientu Iepazīstināšanas Sērija' },
      trigger: 'Trigger: New Subscriber Opt-In',
      timing: '3-4 emails across 7 days',
      expectedRevenueShare: '18-24% of email revenue',
      icon: <Send className="w-5 h-5 text-purple-400" />,
      desc: {
        en: 'Indoctrinate new prospects into your brand ethos, address primary objections, highlight bestsellers, and deliver an irresistible first-time purchase hook.',
        lv: 'Iepazīstiniet jaunos apmeklētājus ar zīmola vērtībām, top produktiem un pirmo īpašo piedāvājumu, panākot pirmo pasūtījumu jau pirmajās dienās.'
      },
      steps: {
        en: [
          'Email 1 (Immediate): Warm welcome + instant discount code delivery',
          'Email 2 (+24h): The founder story & why our materials/service outclass competitors',
          'Email 3 (+48h): Curated top-rated community favorites with verified photo reviews',
          'Email 4 (+72h): Last chance coupon reminder with urgency countdown'
        ],
        lv: [
          '1. E-pasts (Uzreiz): Sirsnīgs sveiciens un solītās atlaides kods',
          '2. E-pasts (+24h): Zīmola stāsts un kāpēc klienti izvēlas tieši mūs',
          '3. E-pasts (+48h): Populārākie produkti ar reālām klientu atsauksmēm',
          '4. E-pasts (+72h): Atgādinājums par atlaides koda derīguma termiņu'
        ]
      }
    },
    {
      id: 'abandoned-checkout',
      name: { en: 'Dynamic Abandoned Checkout Recovery', lv: 'Pamestā Groza Glābšanas Piltuve' },
      trigger: 'Trigger: Started Checkout without Purchase',
      timing: '3 dynamic emails (1hr, 12hr, 24hr)',
      expectedRevenueShare: '30-40% of email revenue',
      icon: <Repeat className="w-5 h-5 text-emerald-400" />,
      desc: {
        en: 'Automatically recover high-intent shoppers with item thumbnails, real-time stock scarcity badges, free-shipping threshold reminders, and targeted objection solvers.',
        lv: 'Automātiski atgūstiet pircējus, kuri jau ievadīja datus, bet nepabeidza pirkumu, parādot groza preces, atsauksmes un piegādes garantijas.'
      },
      steps: {
        en: [
          'Email 1 (+1h): "Did you leave something behind?" with 1-click cart restore',
          'Email 2 (+12h): Overcoming shipping & returns fears + 5-star customer review highlights',
          'Email 3 (+24h): Limited-time free shipping or dynamic 5% incentive for checkout completion'
        ],
        lv: [
          '1. E-pasts (+1h): "Vai aizmirsāt savu grozu?" ar 1-klikšķa atjaunošanu',
          '2. E-pasts (+12h): Piegādes un atgriešanas garantijas, drošu norēķinu apliecinājums',
          '3. E-pasts (+24h): Neliels papildu bonuss vai bezmaksas piegāde pirkuma pabeigšanai'
        ]
      }
    },
    {
      id: 'post-purchase',
      name: { en: 'Post-Purchase VIP & Cross-Sell', lv: 'Pēc-Pirkuma Lojalitātes & Papildpārdošanas Plūsma' },
      trigger: 'Trigger: Order Placed / Delivered',
      timing: 'Triggered across 14-45 days post-delivery',
      expectedRevenueShare: '15-22% of email revenue',
      icon: <HeartHandshake className="w-5 h-5 text-fuchsia-400" />,
      desc: {
        en: 'Turn 1-time buyers into repeat brand evangelists with care instructions, automated replenishment triggers, and personalized complementary product recommendations.',
        lv: 'Pārvērtiet vienreizēju pircēju pastāvīgā klientā ar lietošanas padomiem, personalizētiem papildproduktiem un atlaidi nākamajam pasūtījumam.'
      },
      steps: {
        en: [
          'Email 1 (Post-Delivery): "How to get the most out of your new order"',
          'Email 2 (+10 days): Smart cross-sell for complementary accessories based on purchased SKU',
          'Email 3 (+25 days): Automated replenishment reminder before consumables run out'
        ],
        lv: [
          '1. E-pasts (Pēc saņemšanas): Noderīgi padomi un lietošanas instrukcija',
          '2. E-pasts (+10 dienas): Papildinošie aksesuāri un preces ar īpašu atlaidi',
          '3. E-pasts (+25 dienas): Atgādinājums par krājumu papildināšanu pirms tie beidzas'
        ]
      }
    },
    {
      id: 'winback',
      name: { en: 'Lapsed Customer Win-Back', lv: 'Neaktīvo Klientu Atgriešanas Sērija' },
      trigger: 'Trigger: 60-90 Days Since Last Purchase',
      timing: '2 high-impact incentive emails',
      expectedRevenueShare: '10-15% of email revenue',
      icon: <Users className="w-5 h-5 text-blue-400" />,
      desc: {
        en: 'Reactivate dormant customers before they churn forever with personalized new arrival showcases and exclusive VIP reactivation incentives.',
        lv: 'Atgrieziet pircējus, kuri nav iepirkušies pēdējos 2–3 mēnešus, parādot jaunumus un piedāvājot īpašu VIP atgriešanās bonusu.'
      },
      steps: {
        en: [
          'Email 1 (Day 60): "We miss you — see what’s new since your last visit"',
          'Email 2 (Day 75): "Exclusive €10 VIP voucher just for you (expires in 48h)"'
        ],
        lv: [
          '1. E-pasts (60. diena): "Mēs jūs gaidām — apskatiet sezonas jaunumus"',
          '2. E-pasts (75. diena): "Ekskluzīvs VIP kupons jūsu nākamajam pasūtījumam"'
        ]
      }
    }
  ];

  const current = flows[selectedFlowIndex] || flows[0];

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
            <span className="text-white font-bold">Lifecycle Email Marketing (Klaviyo)</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-20">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-950/80 border border-purple-800/50 text-xs font-bold uppercase tracking-wider text-purple-300 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>Zero Ad Spend Retention Engine</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12] mb-6">
            <span>{lang === 'en' ? 'Generate 25%–40% of Store Revenue ' : 'Nodrošiniet 25%–40% No Apgrozījuma '}</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 via-purple-300 to-indigo-200">
              {lang === 'en' ? 'On Pure Autopilot' : 'Pilnīgā Autopilotā'}
            </span>
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-purple-200/80 leading-relaxed mb-8 max-w-3xl mx-auto">
            {lang === 'en'
              ? 'Acquiring a customer via paid ads once is expensive. Turning them into a 3x repeat buyer with automated Klaviyo flows is pure profit. We build custom-designed email systems that print revenue 24/7.'
              : 'Iegūt jaunu pircēju ar reklāmu kļūst dārgāk. Pārvērst viņu par pastāvīgu klientu ar automatizētām Klaviyo e-pastu piltuvēm ir tīrā peļņa bez papildu reklāmas izmaksām.'}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <button
              onClick={() => onOpenAuditModal('Email Marketing (Klaviyo)')}
              className="purple-gradient-btn text-white font-semibold text-sm px-8 py-4 rounded-full shadow-xl shadow-purple-950/80 active:scale-[0.98] transition-all cursor-pointer border border-purple-400/30 flex items-center gap-2"
            >
              <span>{lang === 'en' ? 'Request Free Klaviyo Flow Audit' : 'Pieteikt E-pastu Auditu'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#130D24] border border-purple-800/40 text-xs font-mono text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>100% Deliverability & Spam Filter Safeguard</span>
            </div>
          </div>

          {/* 4 Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-[#130D24] border border-purple-900/40 text-center">
              <div className="text-xs uppercase font-mono text-purple-300/70 font-semibold">{lang === 'en' ? 'Email Revenue Share' : 'E-pastu Ieņēmumu Daļa'}</div>
              <div className="text-3xl font-extrabold font-display text-emerald-400 mt-1">32.4%</div>
              <div className="text-[11px] text-purple-300/60 mt-0.5">{lang === 'en' ? 'Average client revenue' : 'Vidēji no kopējā e-veikala'}</div>
            </div>

            <div className="p-5 rounded-2xl bg-[#130D24] border border-purple-900/40 text-center">
              <div className="text-xs uppercase font-mono text-purple-300/70 font-semibold">{lang === 'en' ? 'Average Open Rate' : 'Atvēršanas Rādītājs'}</div>
              <div className="text-3xl font-extrabold font-display text-fuchsia-300 mt-1">48.6%</div>
              <div className="text-[11px] text-purple-300/60 mt-0.5">{lang === 'en' ? 'On automated flows' : 'Automatizētajās plūsmās'}</div>
            </div>

            <div className="p-5 rounded-2xl bg-[#130D24] border border-purple-900/40 text-center">
              <div className="text-xs uppercase font-mono text-purple-300/70 font-semibold">{lang === 'en' ? 'Placed Order Rate' : 'Pirkumu Konversija'}</div>
              <div className="text-3xl font-extrabold font-display text-white mt-1">4.2%</div>
              <div className="text-[11px] text-purple-300/60 mt-0.5">Abandoned Cart Recovery</div>
            </div>

            <div className="p-5 rounded-2xl bg-[#130D24] border border-purple-900/40 text-center">
              <div className="text-xs uppercase font-mono text-purple-300/70 font-semibold">{lang === 'en' ? 'Platform Partner' : 'Platformas Partneris'}</div>
              <div className="text-3xl font-extrabold font-display text-purple-300 mt-1">Klaviyo</div>
              <div className="text-[11px] text-purple-300/60 mt-0.5">Certified Agency Partner</div>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Flow Simulator Showcase */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mb-3">
            {lang === 'en' ? 'The Core Automated Flow Stack' : 'Galvenās E-pastu Automatizācijas Plūsmas'}
          </h2>
          <p className="text-purple-200/70 text-sm sm:text-base">
            {lang === 'en'
              ? 'Every flow is designed with responsive mobile layouts, dynamic cart rebuild buttons, and segmentation logic.'
              : 'Katra plūsma tiek veidota ar responsīvu dizainu, automātiskajām atlaidēm un precīzu pircēju segmentāciju.'}
          </p>
        </div>

        {/* Tab Selectors */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          {flows.map((flow, idx) => {
            const isActive = selectedFlowIndex === idx;
            return (
              <button
                key={flow.id}
                onClick={() => setSelectedFlowIndex(idx)}
                className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold border transition-all cursor-pointer flex items-center gap-2 ${
                  isActive
                    ? 'bg-fuchsia-700 border-fuchsia-400 text-white shadow-xl shadow-fuchsia-950/90 scale-105'
                    : 'bg-[#130D24] border-purple-900/40 text-purple-300/80 hover:text-white hover:bg-purple-950/40'
                }`}
              >
                <span>{flow.icon}</span>
                <span>{flow.name[lang]}</span>
              </button>
            );
          })}
        </div>

        {/* Deep Dive Card */}
        <div className="bg-[#130D24] rounded-3xl border border-fuchsia-900/50 p-6 sm:p-10 shadow-2xl shadow-purple-950/90">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-fuchsia-950/80 text-fuchsia-300 border border-fuchsia-800/50">
                  {current.trigger}
                </span>
                <span className="text-xs text-purple-300/80 font-mono">
                  {current.timing}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-white">
                {current.name[lang]}
              </h3>

              <p className="text-sm sm:text-base text-purple-200/80 leading-relaxed">
                {current.desc[lang]}
              </p>

              <div className="space-y-3 pt-2">
                <div className="text-xs font-bold uppercase tracking-widest text-fuchsia-300/80">
                  {lang === 'en' ? 'Automated Flow Sequence:' : 'Plūsmas Soļi & E-pasti:'}
                </div>
                {current.steps[lang].map((step, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-purple-100">
                    <CheckCircle2 className="w-4 h-4 text-fuchsia-400 shrink-0 mt-0.5" />
                    <span className="leading-snug">{step}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <button
                  onClick={() => onOpenAuditModal(`Email Marketing (${current.name.en})`)}
                  className="purple-gradient-btn text-white font-semibold text-xs sm:text-sm px-7 py-3.5 rounded-full shadow-xl shadow-purple-950/80 active:scale-[0.98] transition-all cursor-pointer border border-purple-400/30 flex items-center gap-2"
                >
                  <span>{lang === 'en' ? `Build This ${current.name.en} Flow` : `Ieviest Šo Plūsmu E-veikalā`}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Metric Card */}
            <div className="lg:col-span-5 bg-[#0B0813] border border-fuchsia-900/60 rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-purple-900/30">
                <span className="text-xs font-mono text-fuchsia-300 font-bold uppercase">
                  Expected Impact
                </span>
                <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-800/40">
                  Automated Revenue
                </span>
              </div>

              <div className="bg-[#1A1230] rounded-2xl p-5 border border-fuchsia-900/40 text-center">
                <div className="text-xs uppercase font-mono text-purple-300/70 mb-1">
                  {lang === 'en' ? 'Revenue Contribution' : 'Ieguldījums E-pastu Ieņēmumos'}
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold font-display text-fuchsia-300">
                  {current.expectedRevenueShare}
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-[11px] font-mono uppercase text-fuchsia-300/80 font-bold">
                  {lang === 'en' ? 'Klaviyo Technologies & Integrations:' : 'Integrācijas:'}
                </div>
                <div className="flex flex-wrap gap-2">
                  {['Klaviyo E-Commerce Engine', 'Shopify Customer Sync', 'Dynamic Discount Generator', 'Smart Sending & Throttling', 'DKIM & DMARC Setup'].map((tool, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-xl bg-[#1A1230] border border-purple-800/40 text-xs font-mono text-purple-200"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-fuchsia-950/30 border border-fuchsia-800/30 text-xs text-purple-200/80 flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-fuchsia-400 shrink-0" />
                <span>
                  {lang === 'en'
                    ? 'Includes full DKIM/DMARC inbox deliverability audit & spam testing.'
                    : 'Ietver pilnu domēna reputācijas, DKIM/DMARC un spama filtru auditu.'}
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
            {lang === 'en' ? 'Drive High-Intent Visitors into Your Email System' : 'Piesaistiet Jaunus Pircējus E-pastu Piltuvēm'}
          </h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {[
            { id: 'google-ads', name: { en: 'Google Ads & Shopping', lv: 'Google Ads Reklāmas' }, desc: '5.4x average ROAS & high intent' },
            { id: 'web-development', name: { en: 'Website Dev & CRO', lv: 'Mājaslapu Izstrāde' }, desc: '98/100 PageSpeed & 1-step checkout' },
            { id: 'seo', name: { en: 'SEO Domination', lv: 'SEO Optimizācija' }, desc: 'Core Web Vitals & organic rankings' },
            { id: 'meta-ads', name: { en: 'Meta Ads (FB & IG)', lv: 'Meta Ads Reklāmas' }, desc: 'Advantage+ & creative testing' },
            { id: 'content-filming', name: { en: 'Video Filming & UGC', lv: 'Video Filmēšana' }, desc: 'Direct-response 4K shoots & UGC' },
          ].map((srv) => (
            <div
              key={srv.id}
              onClick={() => onNavigateToService(srv.id)}
              className="p-4 rounded-2xl bg-[#130D24] border border-purple-900/40 hover:border-fuchsia-600/70 hover:bg-[#1A1230] transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="text-xs font-bold text-white mb-0.5">{srv.name[lang]}</div>
                <div className="text-[11px] text-purple-300/70">{srv.desc}</div>
              </div>
              <div className="mt-3 text-[10px] font-mono text-fuchsia-400 flex items-center gap-1 font-bold">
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
