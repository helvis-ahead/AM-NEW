import React, { useState, useEffect, useRef } from 'react';
import { translations } from '../translations';
import { Language } from '../types';
import { 
  Sparkles, 
  Menu, 
  X, 
  ArrowRight, 
  ChevronDown,
  Search,
  Code,
  TrendingUp,
  Target,
  Mail,
  Camera,
  ArrowLeft
} from 'lucide-react';

interface NavbarProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenAuditModal: () => void;
  currentView?: string;
  onNavigateHome?: () => void;
  onNavigateToService?: (serviceKey: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onLanguageChange,
  onOpenAuditModal,
  currentView = 'home',
  onNavigateHome,
  onNavigateToService,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const t = translations;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const coreServices = [
    {
      id: 'google-ads',
      name: { en: 'Google Ads & Shopping', lv: 'Google Ads & Shopping' },
      desc: { en: 'STAG Search, Performance Max & 99.8% GA4 tracking', lv: 'Search, PMax un 99.8% precīza GA4 uzskaite' },
      icon: <Search className="w-4 h-4 text-purple-400" />,
      badge: 'Core Pillar'
    },
    {
      id: 'web-development',
      name: { en: 'Website Development & CRO', lv: 'Mājaslapu Izstrāde & CRO' },
      desc: { en: 'Custom Shopify & Webflow, 1-step checkout, Omniva', lv: 'Shopify, Webflow ar 1-soļa apmaksu un Omniva' },
      icon: <Code className="w-4 h-4 text-emerald-400" />,
      badge: 'Core Pillar'
    },
    {
      id: 'seo',
      name: { en: 'SEO & Organic Authority', lv: 'SEO & Organiskā Meklēšana' },
      desc: { en: 'Core Web Vitals 95+, commercial keywords, backlinks', lv: '95+ lapas ātrums, komerciālie atslēgvārdi un saites' },
      icon: <TrendingUp className="w-4 h-4 text-indigo-400" />,
      badge: 'Core Pillar'
    }
  ];

  const extendedServices = [
    {
      id: 'meta-ads',
      name: { en: 'Meta Ads (FB & IG)', lv: 'Meta Ads (FB & IG)' },
      desc: { en: 'Advantage+ Shopping (ASC+) & creative testing', lv: 'Advantage+ kampaņas un video satura testi' },
      icon: <Target className="w-4 h-4 text-blue-400" />
    },
    {
      id: 'email-marketing',
      name: { en: 'Klaviyo Email Flows', lv: 'Klaviyo E-pastu Mārketings' },
      desc: { en: 'Abandoned checkout recovery & welcome flows', lv: 'Pamestie grozi un jauno klientu piltuves' },
      icon: <Mail className="w-4 h-4 text-fuchsia-400" />
    },
    {
      id: 'content-filming',
      name: { en: 'Video Filming & UGC Studio', lv: 'Video Filmēšana & UGC' },
      desc: { en: 'Direct-response creator UGC & 4K studio shoots', lv: 'Pārdošanas UGC video un 4K studijas filmēšana' },
      icon: <Camera className="w-4 h-4 text-purple-400" />
    }
  ];

  const handleSelectService = (serviceKey: string) => {
    setServicesDropdownOpen(false);
    setMobileMenuOpen(false);
    if (onNavigateToService) {
      onNavigateToService(serviceKey);
    }
  };

  const handleGoHome = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onNavigateHome) {
      onNavigateHome();
    }
  };

  const isLandingPage = currentView !== 'home';

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-[#0B0813]/95 backdrop-blur-md border-b border-purple-950/80 py-3 shadow-lg shadow-purple-950/40'
          : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Agency Positioning */}
          <div className="flex items-center gap-3">
            <a
              href="#"
              onClick={handleGoHome}
              className="flex items-center gap-2 text-white font-display text-xl sm:text-2xl font-black tracking-tight"
            >
              <span>AHEAD</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-purple-900/60 border border-purple-600/50 text-purple-200 font-mono font-bold uppercase tracking-wider">
                MEDIA
              </span>
            </a>

            {/* Google Growth Agency Badge */}
            <span className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-950/80 border border-purple-800/40 text-[11px] font-mono text-purple-300 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
              <span>Google Growth Agency</span>
            </span>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {/* Services Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
                className={`text-xs sm:text-sm font-medium transition-colors flex items-center gap-1 cursor-pointer py-1 ${
                  servicesDropdownOpen || isLandingPage
                    ? 'text-white font-bold'
                    : 'text-purple-200/80 hover:text-white'
                }`}
              >
                <span>{t.nav.services[lang]}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${servicesDropdownOpen ? 'rotate-180 text-purple-400' : ''}`} />
              </button>

              {/* Dropdown Menu */}
              {servicesDropdownOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[480px] bg-[#100B1E] border border-purple-800/50 rounded-3xl p-4 shadow-2xl shadow-purple-950/90 z-50">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-purple-400 font-bold px-3 pb-2 border-b border-purple-900/40 mb-2">
                    {lang === 'en' ? 'Core Pillars (Google Growth Triad)' : 'Galvenie Pīlāri'}
                  </div>

                  <div className="space-y-1 mb-3">
                    {coreServices.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => handleSelectService(item.id)}
                        className={`p-2.5 rounded-2xl flex items-start gap-3 transition-colors cursor-pointer ${
                          currentView === item.id ? 'bg-purple-900/40 border border-purple-700/50' : 'hover:bg-[#1A1230]'
                        }`}
                      >
                        <div className="p-2 rounded-xl bg-purple-950/80 border border-purple-800/40 shrink-0 mt-0.5">
                          {item.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-white truncate">{item.name[lang]}</span>
                            <span className="text-[9px] font-mono text-purple-300 bg-purple-950 px-2 py-0.5 rounded-full border border-purple-800/40">
                              {item.badge}
                            </span>
                          </div>
                          <p className="text-[11px] text-purple-300/70 truncate">{item.desc[lang]}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="text-[10px] font-mono uppercase tracking-wider text-blue-400 font-bold px-3 pb-2 border-b border-purple-900/40 mb-2">
                    {lang === 'en' ? 'Growth Multipliers' : 'Papildu Pakalpojumi'}
                  </div>

                  <div className="space-y-1">
                    {extendedServices.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => handleSelectService(item.id)}
                        className={`p-2.5 rounded-2xl flex items-start gap-3 transition-colors cursor-pointer ${
                          currentView === item.id ? 'bg-blue-900/40 border border-blue-700/50' : 'hover:bg-[#1A1230]'
                        }`}
                      >
                        <div className="p-2 rounded-xl bg-[#140E26] border border-purple-800/40 shrink-0 mt-0.5">
                          {item.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="text-xs font-bold text-white block truncate">{item.name[lang]}</span>
                          <p className="text-[11px] text-purple-300/70 truncate">{item.desc[lang]}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Standard Nav Anchors */}
            <a
              href="#case-studies"
              onClick={() => {
                if (isLandingPage && onNavigateHome) {
                  onNavigateHome();
                  setTimeout(() => {
                    document.getElementById('case-studies')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }
              }}
              className="text-xs sm:text-sm font-medium text-purple-200/80 hover:text-white transition-colors"
            >
              {t.nav.caseStudies[lang]}
            </a>

            <a
              href="#roas-calculator"
              onClick={() => {
                if (isLandingPage && onNavigateHome) {
                  onNavigateHome();
                  setTimeout(() => {
                    document.getElementById('roas-calculator')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }
              }}
              className="text-xs sm:text-sm font-medium text-purple-200/80 hover:text-white transition-colors"
            >
              {t.nav.calculator[lang]}
            </a>

            <a
              href="#pricing"
              onClick={() => {
                if (isLandingPage && onNavigateHome) {
                  onNavigateHome();
                  setTimeout(() => {
                    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }
              }}
              className="text-xs sm:text-sm font-medium text-purple-200/80 hover:text-white transition-colors"
            >
              {t.nav.pricing[lang]}
            </a>
          </div>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            {/* If on a landing page, show "Back to Front" button */}
            {isLandingPage && (
              <button
                onClick={onNavigateHome}
                className="flex items-center gap-1.5 text-xs font-semibold text-purple-300 hover:text-white px-3 py-1.5 rounded-full bg-[#130D24] border border-purple-800/40 hover:bg-purple-900/30 transition-all cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{t.nav.backToHome[lang]}</span>
              </button>
            )}

            {/* Language Switcher */}
            <div className="flex items-center bg-[#130D24] rounded-full p-1 border border-purple-900/50 text-xs font-bold font-mono">
              <button
                onClick={() => onLanguageChange('en')}
                className={`px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                  lang === 'en'
                    ? 'bg-purple-600 text-white shadow-xs'
                    : 'text-purple-300/70 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => onLanguageChange('lv')}
                className={`px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                  lang === 'lv'
                    ? 'bg-purple-600 text-white shadow-xs'
                    : 'text-purple-300/70 hover:text-white'
                }`}
              >
                LV
              </button>
            </div>

            {/* Primary CTA Button */}
            <button
              onClick={onOpenAuditModal}
              className="flex items-center gap-2 purple-gradient-btn text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full shadow-lg shadow-purple-950/60 active:scale-[0.98] transition-all cursor-pointer border border-purple-400/30"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.nav.ctaAudit[lang]}</span>
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex sm:hidden items-center gap-2">
            <div className="flex items-center bg-[#130D24] rounded-full p-0.5 border border-purple-900/50 text-[11px] font-bold font-mono">
              <button
                onClick={() => onLanguageChange('en')}
                className={`px-2 py-0.5 rounded-full ${
                  lang === 'en' ? 'bg-purple-600 text-white' : 'text-purple-300/70'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => onLanguageChange('lv')}
                className={`px-2 py-0.5 rounded-full ${
                  lang === 'lv' ? 'bg-purple-600 text-white' : 'text-purple-300/70'
                }`}
              >
                LV
              </button>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-[#130D24] text-purple-300 border border-purple-900/40"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[#0B0813]/98 border-b border-purple-900/60 px-4 pt-3 pb-6 space-y-3 max-h-[85vh] overflow-y-auto">
          {isLandingPage && (
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                if (onNavigateHome) onNavigateHome();
              }}
              className="w-full text-left px-3 py-2 rounded-xl text-xs font-bold text-purple-300 bg-purple-950/60 border border-purple-800/40 flex items-center gap-2 mb-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t.nav.backToHome[lang]}</span>
            </button>
          )}

          <div className="text-[10px] font-mono text-purple-400 uppercase font-bold px-3 pt-1">
            {lang === 'en' ? 'Core Growth Services' : 'Galvenie Pakalpojumi'}
          </div>

          <div className="space-y-1">
            {coreServices.map((srv) => (
              <button
                key={srv.id}
                onClick={() => handleSelectService(srv.id)}
                className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-white hover:bg-[#1A1230] flex items-center gap-2"
              >
                {srv.icon}
                <span>{srv.name[lang]}</span>
              </button>
            ))}
          </div>

          <div className="text-[10px] font-mono text-blue-400 uppercase font-bold px-3 pt-2">
            {lang === 'en' ? 'Growth Multipliers' : 'Papildu Pakalpojumi'}
          </div>

          <div className="space-y-1">
            {extendedServices.map((srv) => (
              <button
                key={srv.id}
                onClick={() => handleSelectService(srv.id)}
                className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-white hover:bg-[#1A1230] flex items-center gap-2"
              >
                {srv.icon}
                <span>{srv.name[lang]}</span>
              </button>
            ))}
          </div>

          <div className="border-t border-purple-900/40 pt-3 space-y-1">
            <a
              href="#case-studies"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-xs font-medium text-purple-100 hover:bg-[#1A1230]"
            >
              {t.nav.caseStudies[lang]}
            </a>
            <a
              href="#roas-calculator"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-xs font-medium text-purple-100 hover:bg-[#1A1230]"
            >
              {t.nav.calculator[lang]}
            </a>
            <a
              href="#pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-xs font-medium text-purple-100 hover:bg-[#1A1230]"
            >
              {t.nav.pricing[lang]}
            </a>
          </div>

          <div className="pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAuditModal();
              }}
              className="w-full purple-gradient-btn text-white text-xs font-semibold py-3 rounded-full shadow-lg text-center"
            >
              {t.nav.ctaAudit[lang]}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
