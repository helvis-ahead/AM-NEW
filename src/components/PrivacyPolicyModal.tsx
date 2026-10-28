import React, { useState } from 'react';
import { X, ShieldCheck, Lock, FileText, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export const PrivacyPolicyModal: React.FC<PrivacyPolicyModalProps> = ({ isOpen, onClose, lang }) => {
  const [activeTab, setActiveTab] = useState<'privacy' | 'terms'>('privacy');

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#06040B]/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-[#120B22] border border-purple-800/60 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl shadow-purple-950/90 relative my-8 overflow-hidden text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-purple-900/50 pb-4 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-purple-950/80 border border-purple-800/60 text-purple-400">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-white">
                Ahead Media • Legal & Privacy
              </h3>
              <p className="text-[11px] text-purple-300/70">
                aheadmedia.lv • Riga, Latvia (EU GDPR Compliant)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-purple-300/70 hover:text-white rounded-full hover:bg-purple-950 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-2 mb-5 border-b border-purple-900/30 pb-3">
          <button
            onClick={() => setActiveTab('privacy')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'privacy'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'text-purple-300/70 hover:text-white hover:bg-purple-950/60'
            }`}
          >
            {lang === 'en' ? 'Privacy Policy (GDPR)' : 'Privātuma Politika (GDPR)'}
          </button>
          <button
            onClick={() => setActiveTab('terms')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'terms'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'text-purple-300/70 hover:text-white hover:bg-purple-950/60'
            }`}
          >
            {lang === 'en' ? 'Terms of Service' : 'Lietošanas Noteikumi'}
          </button>
        </div>

        {/* Content Body */}
        <div className="text-xs text-purple-200/80 leading-relaxed max-h-[60vh] overflow-y-auto pr-2 space-y-4">
          {activeTab === 'privacy' ? (
            lang === 'en' ? (
              <>
                <section className="space-y-1.5">
                  <h4 className="font-bold text-white text-sm">1. Data Controller</h4>
                  <p>
                    The data controller for this website (aheadmedia.lv) is Ahead Media, operating in Riga, Latvia. For any inquiries regarding personal data processing or to exercise your GDPR rights, please contact us at: <a href="mailto:info@aheadmedia.lv" className="text-purple-400 underline font-semibold">info@aheadmedia.lv</a>.
                  </p>
                </section>

                <section className="space-y-1.5">
                  <h4 className="font-bold text-white text-sm">2. Data We Collect & Purpose</h4>
                  <p>
                    When you request a Free 30-Point Audit, utilize our diagnostic tools, or get in touch, we collect:
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-purple-200/70">
                    <li>Contact Information: Name, work email address, phone number (optional).</li>
                    <li>Business Details: Website domain URL, estimated monthly ad spend, business category.</li>
                    <li>Technical Diagnostics: Selected ad channels and tracking setup data provided during diagnostic scans.</li>
                  </ul>
                  <p>
                    <strong>Legal Basis:</strong> Legitimate interest in preparing requested commercial audits and pre-contractual steps under Article 6(1)(b) of the EU General Data Protection Regulation (GDPR).
                  </p>
                </section>

                <section className="space-y-1.5">
                  <h4 className="font-bold text-white text-sm">3. Security & Data Storage</h4>
                  <p>
                    All form transmissions are conducted over encrypted HTTPS connections with HSTS enforcement. We do not sell, rent, or distribute client audit data to third parties. Data is stored solely for consulting and client relationship purposes.
                  </p>
                </section>

                <section className="space-y-1.5">
                  <h4 className="font-bold text-white text-sm">4. Your Rights Under GDPR</h4>
                  <p>
                    As an EU resident, you have the right to request access to your data, demand rectification or deletion, restrict processing, or request data portability at any time by emailing <span className="text-purple-300 font-mono">info@aheadmedia.lv</span>.
                  </p>
                </section>
              </>
            ) : (
              <>
                <section className="space-y-1.5">
                  <h4 className="font-bold text-white text-sm">1. Pārzinis un Kontakti</h4>
                  <p>
                    Vietnes (aheadmedia.lv) personas datu pārzinis ir Ahead Media (Rīga, Latvija). Jautājumu gadījumā par datu apstrādi lūdzam sazināties: <a href="mailto:info@aheadmedia.lv" className="text-purple-400 underline font-semibold">info@aheadmedia.lv</a>.
                  </p>
                </section>

                <section className="space-y-1.5">
                  <h4 className="font-bold text-white text-sm">2. Apstrādājamie Dati un Mērķis</h4>
                  <p>
                    Piesakoties bezmaksas auditam vai konsultācijai, mēs apstrādājam jūsu vārdu, e-pastu, mājaslapas adresi un reklāmas budžeta datus tikai un vienīgi audita sagatavošanai un saziņai ar jums.
                  </p>
                  <p>
                    <strong>Tiesiskais pamats:</strong> GDPR 6. panta 1. punkta b) apakšpunkts (pasākumi pirms līguma noslēgšanas pēc datu subjekta pieprasījuma).
                  </p>
                </section>

                <section className="space-y-1.5">
                  <h4 className="font-bold text-white text-sm">3. Datu Drošība</h4>
                  <p>
                    Visi dati tiek pārraidīti, izmantojot šifrētus SSL/HTTPS protokolus. Dati netiek nodoti trešajām pusēm reklāmas nolūkiem.
                  </p>
                </section>

                <section className="space-y-1.5">
                  <h4 className="font-bold text-white text-sm">4. Jūsu Tiesības</h4>
                  <p>
                    Jums ir tiesības jebkurā laikā pieprasīt savu datu labošanu, dzēšanu vai informāciju par apstrādi, rakstot uz <span className="text-purple-300 font-mono">info@aheadmedia.lv</span>.
                  </p>
                </section>
              </>
            )
          ) : (
            lang === 'en' ? (
              <>
                <section className="space-y-1.5">
                  <h4 className="font-bold text-white text-sm">1. Agency Services</h4>
                  <p>
                    Ahead Media provides digital performance marketing services, including Google Ads management, Website Development, SEO, Meta Ads, and Email Marketing retention systems.
                  </p>
                </section>

                <section className="space-y-1.5">
                  <h4 className="font-bold text-white text-sm">2. Free Audits & Projections</h4>
                  <p>
                    Audit findings, ROAS calculators, and waste estimations are provided for advisory and diagnostic purposes. Actual marketing campaign outcomes depend on individual market conditions, landing page conversion rates, and business factors.
                  </p>
                </section>

                <section className="space-y-1.5">
                  <h4 className="font-bold text-white text-sm">3. Intellectual Property</h4>
                  <p>
                    All brand elements, proprietary marketing methodologies, calculator logic, and content on aheadmedia.lv are the property of Ahead Media.
                  </p>
                </section>
              </>
            ) : (
              <>
                <section className="space-y-1.5">
                  <h4 className="font-bold text-white text-sm">1. Pakalpojumu Sniegšana</h4>
                  <p>
                    Ahead Media sniedz digitālā mārketinga, Google Ads, mājaslapu izstrādes un SEO optimizācijas pakalpojumus uzņēmumiem.
                  </p>
                </section>

                <section className="space-y-1.5">
                  <h4 className="font-bold text-white text-sm">2. Audita Noteikumi</h4>
                  <p>
                    Bezmaksas audita rezultāti un ROAS aprēķini ir informatīvi un balstīti uz nozares datiem un labāko praksi. Konkrēts kampaņu rezultāts ir atkarīgs no nozares konkurences un preču piedāvājuma.
                  </p>
                </section>
              </>
            )
          )}
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-purple-900/40 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-[11px] text-emerald-400">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Updated for 2026 production launch</span>
          </div>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-full purple-gradient-btn text-white text-xs font-semibold cursor-pointer shadow-md"
          >
            {lang === 'en' ? 'Close' : 'Aizvērt'}
          </button>
        </div>
      </div>
    </div>
  );
};
