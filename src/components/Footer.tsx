import React from 'react';
import { translations } from '../translations';
import { Language } from '../types';
import { Mail, MapPin, ArrowUpRight, Globe, ArrowRight } from 'lucide-react';

interface FooterProps {
  lang: Language;
  setLang: (l: Language) => void;
  onOpenAuditModal: () => void;
  onNavigateToService?: (serviceKey: string) => void;
  onOpenPrivacyModal?: () => void;
  onOpenHostingerAssistant?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ 
  lang, 
  setLang, 
  onOpenAuditModal,
  onNavigateToService,
  onOpenPrivacyModal,
  onOpenHostingerAssistant
}) => {
  const t = translations.footer;
  const tNav = translations.nav;

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleServiceClick = (e: React.MouseEvent, key: string) => {
    e.preventDefault();
    if (onNavigateToService) {
      onNavigateToService(key);
    }
  };

  return (
    <footer id="agency-footer" className="bg-[#08050F] border-t border-purple-950/80 pt-16 pb-12 text-purple-300/70 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-14 border-b border-purple-950/60">
          {/* Col 1 & 2: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#" onClick={scrollToTop} className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-purple-600 flex items-center justify-center font-display font-bold text-white text-base shadow-sm border border-purple-400/30">
                <span>AM</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="font-display font-bold text-lg text-white">
                  Ahead<span className="text-purple-400">Media</span>
                </span>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-purple-950 text-purple-300 border border-purple-800/60">
                  .lv
                </span>
              </div>
            </a>

            <p className="text-xs text-purple-200/80 leading-relaxed max-w-sm">
              {t.tagline[lang]}
            </p>

            <div className="flex items-center gap-2 text-xs text-purple-300/80">
              <MapPin className="w-4 h-4 text-purple-400 shrink-0" />
              <span>{t.location[lang]}</span>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-purple-200">
              <Mail className="w-4 h-4 text-purple-400 shrink-0" />
              <a href="mailto:info@aheadmedia.lv" className="hover:text-white transition-colors">
                info@aheadmedia.lv
              </a>
            </div>

            {/* Google Partner Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#130D24] border border-purple-900/50 text-[11px] font-medium text-purple-200">
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4285F4]"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#EA4335]"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#FBBC05]"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#34A853]"></span>
              </div>
              <span>Google Premier Growth Agency</span>
            </div>
          </div>

          {/* Col 3: Core Growth Triad */}
          <div className="space-y-3">
            <div className="font-bold text-white uppercase tracking-widest text-xs font-display">
              {lang === 'en' ? 'Core Growth Pillars' : 'Galvenie Pīlāri'}
            </div>
            <ul className="space-y-2">
              <li>
                <a 
                  href="#/services/google-ads" 
                  onClick={(e) => handleServiceClick(e, 'google-ads')}
                  className="hover:text-white transition-colors flex items-center justify-between group"
                >
                  <span>Google Ads & Shopping</span>
                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-purple-400" />
                </a>
              </li>
              <li>
                <a 
                  href="#/services/web-development" 
                  onClick={(e) => handleServiceClick(e, 'web-development')}
                  className="hover:text-white transition-colors flex items-center justify-between group"
                >
                  <span>Website Development & CRO</span>
                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-emerald-400" />
                </a>
              </li>
              <li>
                <a 
                  href="#/services/seo" 
                  onClick={(e) => handleServiceClick(e, 'seo')}
                  className="hover:text-white transition-colors flex items-center justify-between group"
                >
                  <span>Technical & Commercial SEO</span>
                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-indigo-400" />
                </a>
              </li>
            </ul>

            <div className="pt-2 font-bold text-white uppercase tracking-widest text-xs font-display">
              {lang === 'en' ? 'Growth Multipliers' : 'Papildu Pakalpojumi'}
            </div>
            <ul className="space-y-2">
              <li>
                <a 
                  href="#/services/meta-ads" 
                  onClick={(e) => handleServiceClick(e, 'meta-ads')}
                  className="hover:text-white transition-colors flex items-center justify-between group"
                >
                  <span>Meta Ads (FB & IG)</span>
                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-blue-400" />
                </a>
              </li>
              <li>
                <a 
                  href="#/services/email-marketing" 
                  onClick={(e) => handleServiceClick(e, 'email-marketing')}
                  className="hover:text-white transition-colors flex items-center justify-between group"
                >
                  <span>Klaviyo Email Flows</span>
                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-fuchsia-400" />
                </a>
              </li>
              <li>
                <a 
                  href="#/services/content-filming" 
                  onClick={(e) => handleServiceClick(e, 'content-filming')}
                  className="hover:text-white transition-colors flex items-center justify-between group"
                >
                  <span>Video Production & UGC</span>
                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-purple-400" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Interactive Tools & Proof */}
          <div className="space-y-3">
            <div className="font-bold text-white uppercase tracking-widest text-xs font-display">
              Growth Tools & Proof
            </div>
            <ul className="space-y-2">
              <li>
                <a href="#roas-calculator" className="hover:text-white transition-colors flex items-center gap-1">
                  <span>ROAS & Revenue Simulator</span>
                  <ArrowUpRight className="w-3 h-3 text-emerald-400" />
                </a>
              </li>
              <li>
                <a href="#audit-tool" className="hover:text-white transition-colors flex items-center gap-1">
                  <span>Google Ads Health Scanner</span>
                  <ArrowUpRight className="w-3 h-3 text-purple-400" />
                </a>
              </li>
              <li>
                <a href="#case-studies" className="hover:text-white transition-colors">
                  Client Case Studies
                </a>
              </li>
              <li>
                <a href="#methodology" className="hover:text-white transition-colors">
                  The Ahead Precision Engine
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-white transition-colors">
                  Growth Retainer Pricing
                </a>
              </li>
            </ul>
          </div>

          {/* Col 5: Free Audit CTA Box */}
          <div className="space-y-3 bg-[#130D24] p-5 rounded-2xl border border-purple-800/40 shadow-lg">
            <div className="font-bold text-white text-xs">
              Scale Your Google ROI
            </div>
            <p className="text-[11px] text-purple-200/80 leading-relaxed">
              Get a forensic manual review of your Google Ads account, bidding architectures & tracking leaks.
            </p>
            <button
              onClick={onOpenAuditModal}
              className="w-full flex items-center justify-center gap-1.5 purple-gradient-btn text-white font-semibold py-2.5 rounded-full transition-all cursor-pointer text-xs shadow-md shadow-purple-950/80 border border-purple-400/20"
            >
              <span>{tNav.bookCall[lang]}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4 text-[11px] text-purple-300/60">
            <span>{t.rights[lang]}</span>
            <span className="text-purple-800">•</span>
            {onOpenPrivacyModal && (
              <button
                onClick={onOpenPrivacyModal}
                className="hover:text-white transition-colors cursor-pointer underline underline-offset-4 decoration-purple-800"
              >
                {lang === 'en' ? 'Privacy Policy & GDPR' : 'Privātuma Politika & GDPR'}
              </button>
            )}
            <span className="text-purple-800">•</span>
            {onOpenHostingerAssistant && (
              <button
                onClick={onOpenHostingerAssistant}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-purple-950/80 border border-purple-700/50 text-purple-200 hover:text-white hover:border-purple-500 transition-all cursor-pointer font-semibold"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Hostinger Launch Hub</span>
              </button>
            )}
          </div>

          {/* Language toggle at bottom */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 text-[11px] text-purple-300/60">
              <Globe className="w-3.5 h-3.5" />
              <span>Language:</span>
            </div>
            <div className="flex items-center bg-[#130D24] p-1 rounded-full border border-purple-900/50 text-[11px] font-semibold">
              <button
                onClick={() => setLang('en')}
                className={`px-3 py-1 rounded-full transition-all cursor-pointer ${lang === 'en' ? 'bg-purple-600 text-white shadow-sm' : 'text-purple-300/70 hover:text-white'}`}
              >
                English
              </button>
              <button
                onClick={() => setLang('lv')}
                className={`px-3 py-1 rounded-full transition-all cursor-pointer ${lang === 'lv' ? 'bg-purple-600 text-white shadow-sm' : 'text-purple-300/70 hover:text-white'}`}
              >
                Latviešu
              </button>
            </div>
          </div>
        </div>

        <div className="pt-4 text-center text-[10px] text-purple-400/40">
          {t.googlePartnerDisclaimer[lang]}
        </div>
      </div>
    </footer>
  );
};
