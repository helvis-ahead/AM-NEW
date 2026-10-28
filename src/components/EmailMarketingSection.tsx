import React, { useState } from 'react';
import { translations } from '../translations';
import { Language } from '../types';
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
  HeartHandshake
} from 'lucide-react';

interface EmailMarketingSectionProps {
  lang: Language;
  onOpenAuditModal: () => void;
}

export const EmailMarketingSection: React.FC<EmailMarketingSectionProps> = ({ lang, onOpenAuditModal }) => {
  const t = translations.email;
  const [selectedFlowIndex, setSelectedFlowIndex] = useState<number>(0);

  const flows = [
    {
      id: 'welcome',
      name: { en: 'High-Converting Welcome Series', lv: 'Jauno Klientu Iepazīstināšanas Sērija' },
      trigger: 'Trigger: New Subscriber Opt-In',
      timing: '3-4 emails across 7 days',
      expectedRevenueShare: '18-24% of email revenue',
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
      desc: {
        en: 'Recover high-intent buyers with dynamic item injection, personalized sizing advice, live customer support links, and progressive incentive unlocks.',
        lv: 'Atgrieziet pircējus, kuri pameta grozu, parādot tieši viņu izvēlētās preces, atbildot uz šaubām un piedāvājot palīdzību noformēšanā.'
      },
      steps: {
        en: [
          'Email 1 (+1 hour): "Did you leave something behind?" with dynamic product cards',
          'Email 2 (+12 hours): Overcoming doubts — warranty, fast shipping & customer support',
          'Email 3 (+24 hours): Free shipping or extra 5% incentive to close the order now'
        ],
        lv: [
          '1. E-pasts (+1 stunda): "Vai kaut ko aizmirsi?" ar pamestajām precēm',
          '2. E-pasts (+12 stundas): Garantijas, ātrā piegāde un atbildes uz jautājumiem',
          '3. E-pasts (+24 stundas): Bezmaksas piegāde vai papildu bonuss pirkuma pabeigšanai'
        ]
      }
    },
    {
      id: 'post-purchase',
      name: { en: 'Post-Purchase VIP Loyalty & Cross-Sell', lv: 'Pēcpārdošanas Lojalitāte un Papildpārdošana' },
      trigger: 'Trigger: Order Placed / Delivered',
      timing: 'Post-delivery trigger (+3 to +14 days)',
      expectedRevenueShare: '15-20% of email revenue',
      desc: {
        en: 'Maximize Customer Lifetime Value (LTV). Educate on how to use their purchase, request reviews, and trigger complementary product recommendations.',
        lv: 'Palieliniet klienta mūža vērtību (LTV) ar padomiem par preces lietošanu, aicinājumu iesniegt atsauksmi un saistīto preču piedāvājumiem.'
      },
      steps: {
        en: [
          'Email 1 (Upon Delivery): Care instructions, unboxing guide & how-to-use',
          'Email 2 (+5 days): Photo review request linked directly to Judge.me / Loox',
          'Email 3 (+14 days): VIP replenishment or cross-category recommendation with loyalty points'
        ],
        lv: [
          '1. E-pasts (Piegādes dienā): Lietošanas pamācība un noderīgi padomi',
          '2. E-pasts (+5 dienas): Aicinājums atstāt foto atsauksmi par nelielu bonusu',
          '3. E-pasts (+14 dienas): Papildinošo preču piedāvājums ar VIP atlaidi'
        ]
      }
    },
    {
      id: 'winback',
      name: { en: '60/90-Day Customer Winback Sequence', lv: 'Klientu Atgriešanas (Winback) Sērija' },
      trigger: 'Trigger: 60+ Days Since Last Order',
      timing: '3 timed reactivation emails',
      expectedRevenueShare: '10-15% of email revenue',
      desc: {
        en: 'Automatically re-engage lapsed customers before they churn forever with new collection teasers and exclusive "We Miss You" VIP savings.',
        lv: 'Atgrieziet klientus, kuri nav veikuši pasūtījumu 60–90 dienas, iepazīstinot ar jaunumiem un piedāvājot ekskluzīvu atgriešanās bonusu.'
      },
      steps: {
        en: [
          'Email 1 (+60 days): "Here is what you have missed" — new arrivals showcase',
          'Email 2 (+75 days): Exclusive reactivation credit (€10/€15 off)',
          'Email 3 (+90 days): Final sunset notice & preference center update'
        ],
        lv: [
          '1. E-pasts (+60 dienas): "Lūk, kas jauns mūsu klāstā" – populārākie jaunumi',
          '2. E-pasts (+75 dienas): Ekskluzīvs dāvanu kods nākamajam pasūtījumam',
          '3. E-pasts (+90 dienas): Pēdējais paziņojums un jaunumu vēlmju pielāgošana'
        ]
      }
    }
  ];

  const activeFlow = flows[selectedFlowIndex];

  return (
    <section id="email-marketing" className="py-20 md:py-28 relative bg-[#0B0813] border-t border-purple-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-950/80 border border-purple-800/50 text-xs font-bold uppercase tracking-wider text-purple-300 mb-3">
            <Mail className="w-3.5 h-3.5 text-purple-400" />
            <span>{t.badge[lang]}</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            {t.title[lang]}
          </h2>
          <p className="text-purple-200/70 text-base sm:text-lg">
            {t.subtitle[lang]}
          </p>
        </div>

        {/* Global Key Stats Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {[
            { label: { en: 'Total Store Revenue from Email', lv: 'E-veikala Ieņēmumi no E-pastiem' }, val: '28% – 42%' },
            { label: { en: 'Average Campaign Open Rate', lv: 'Vidējais Atvēršanas Rādītājs' }, val: '46.8%' },
            { label: { en: 'Abandoned Checkout Recovery', lv: 'Atgūto Grozu Īpatsvars' }, val: '14.2%' },
            { label: { en: 'Inbox Placement / Deliverability', lv: 'Iesūtnes Sasniedzamība' }, val: '99.2%' },
          ].map((stat, idx) => (
            <div key={idx} className="bg-[#130D24] border border-purple-900/40 rounded-2xl p-4 sm:p-5 text-center">
              <div className="text-xl sm:text-2xl font-bold font-mono text-emerald-400 mb-1">{stat.val}</div>
              <div className="text-[11px] text-purple-300/70">{stat.label[lang]}</div>
            </div>
          ))}
        </div>

        {/* Interactive Automated Flows Visualizer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Flow Selector */}
          <div className="lg:col-span-4 space-y-3">
            <div className="text-xs font-mono uppercase font-bold text-purple-400 px-1 mb-2">
              Automated Retention Flows:
            </div>
            {flows.map((flow, idx) => (
              <button
                key={flow.id}
                onClick={() => setSelectedFlowIndex(idx)}
                className={`w-full text-left p-4.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                  selectedFlowIndex === idx
                    ? 'bg-gradient-to-r from-[#1F123B] to-[#160D2C] border-purple-500 shadow-xl shadow-purple-950/80 text-white'
                    : 'bg-[#130D24] border-purple-900/40 text-purple-300/70 hover:text-white hover:bg-purple-950/40'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-mono font-bold text-purple-400 uppercase">
                    Flow 0{idx + 1}
                  </span>
                  <span className="text-[10px] text-emerald-400 font-mono">
                    {flow.expectedRevenueShare}
                  </span>
                </div>
                <div className="text-sm font-bold text-white mb-1">
                  {flow.name[lang]}
                </div>
                <div className="text-[11px] text-purple-300/60 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-purple-400" />
                  <span>{flow.timing}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Right Flow Breakdown Container */}
          <div className="lg:col-span-8 bg-[#130D24] rounded-3xl border border-purple-800/50 p-6 sm:p-9 shadow-2xl shadow-purple-950/90 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-purple-900/30">
              <div>
                <span className="text-xs font-mono font-bold text-purple-400 uppercase tracking-wider">
                  {activeFlow.trigger}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-display text-white mt-0.5">
                  {activeFlow.name[lang]}
                </h3>
              </div>
              <div className="px-3.5 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-800/50 text-emerald-400 text-xs font-mono font-bold">
                {activeFlow.expectedRevenueShare}
              </div>
            </div>

            <p className="text-sm text-purple-200/80 leading-relaxed">
              {activeFlow.desc[lang]}
            </p>

            {/* Sequence steps */}
            <div className="space-y-3">
              <div className="text-xs font-bold uppercase tracking-widest text-purple-300/70">
                Multi-Touch Sequence Logic:
              </div>
              {activeFlow.steps[lang].map((st, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-2xl bg-[#1A1230] border border-purple-900/40 flex items-start gap-3 text-xs sm:text-sm text-purple-100"
                >
                  <span className="w-6 h-6 rounded-full bg-purple-950 text-purple-400 border border-purple-800/50 text-xs font-bold flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <span className="mt-0.5">{st}</span>
                </div>
              ))}
            </div>

            {/* Platforms Supported & CTA */}
            <div className="pt-4 border-t border-purple-900/30 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs font-mono text-purple-300/80">
                <span>Integrated with:</span>
                <span className="px-2 py-0.5 rounded bg-[#1A1230] border border-purple-800/40 text-white">Klaviyo Elite</span>
                <span className="px-2 py-0.5 rounded bg-[#1A1230] border border-purple-800/40 text-white">Omnisend</span>
              </div>

              <button
                onClick={onOpenAuditModal}
                className="w-full sm:w-auto purple-gradient-btn text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-full shadow-lg shadow-purple-950/80 transition-all cursor-pointer border border-purple-400/30 flex items-center justify-center gap-2"
              >
                <span>{t.cta[lang]}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
