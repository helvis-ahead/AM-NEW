/**
 * Ahead Media - Google Growth Agency
 * https://aheadmedia.lv | rihards@aheadmedia.lv
 */

import React, { useState, useEffect } from 'react';
import { Language } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CorePillarsSection } from './components/CorePillarsSection';
import { GrowthMultipliersSection } from './components/GrowthMultipliersSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { RoasCalculator } from './components/RoasCalculator';
import { InstantAuditTool } from './components/InstantAuditTool';
import { MethodologySection } from './components/MethodologySection';
import { PricingSection } from './components/PricingSection';
import { TestimonialsAndTrust } from './components/TestimonialsAndTrust';
import { Footer } from './components/Footer';
import { AuditBookingModal } from './components/AuditBookingModal';
import { PrivacyPolicyModal } from './components/PrivacyPolicyModal';
import { HostingerLaunchAssistantModal } from './components/HostingerLaunchAssistantModal';

// Dedicated Service Landing Pages
import { GoogleAdsLandingPage } from './components/pages/GoogleAdsLandingPage';
import { WebDevLandingPage } from './components/pages/WebDevLandingPage';
import { SeoLandingPage } from './components/pages/SeoLandingPage';
import { MetaAdsLandingPage } from './components/pages/MetaAdsLandingPage';
import { EmailMarketingLandingPage } from './components/pages/EmailMarketingLandingPage';
import { ContentFilmingLandingPage } from './components/pages/ContentFilmingLandingPage';

type ViewState = 
  | 'home'
  | 'google-ads'
  | 'web-development'
  | 'seo'
  | 'meta-ads'
  | 'email-marketing'
  | 'content-filming';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [isAuditModalOpen, setIsAuditModalOpen] = useState<boolean>(false);
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState<boolean>(false);
  const [isHostingerModalOpen, setIsHostingerModalOpen] = useState<boolean>(false);
  const [modalInitialDomain, setModalInitialDomain] = useState<string>('');
  const [modalInitialSpend, setModalInitialSpend] = useState<string>('');

  // Handle URL hash routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace(/^#\/?/, '');
      if (hash.startsWith('services/')) {
        const serviceKey = hash.replace('services/', '') as ViewState;
        if (isValidService(serviceKey)) {
          setCurrentView(serviceKey);
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
      }
      
      // If hash matches a direct service key
      if (isValidService(hash as ViewState)) {
        setCurrentView(hash as ViewState);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (!hash || hash === 'home' || hash === '#') {
        setCurrentView('home');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Remember language preference in localStorage
  useEffect(() => {
    const savedLang = localStorage.getItem('aheadmedia_lang') as Language;
    if (savedLang === 'en' || savedLang === 'lv') {
      setLang(savedLang);
    }
  }, []);

  const isValidService = (key: string): boolean => {
    return ['google-ads', 'web-development', 'seo', 'meta-ads', 'email-marketing', 'content-filming'].includes(key);
  };

  const handleSetLang = (newLang: Language) => {
    setLang(newLang);
    try {
      localStorage.setItem('aheadmedia_lang', newLang);
    } catch {
      // ignore
    }
  };

  const handleNavigateToService = (serviceKey: string) => {
    if (isValidService(serviceKey)) {
      setCurrentView(serviceKey as ViewState);
      window.location.hash = `/services/${serviceKey}`;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateHome = () => {
    setCurrentView('home');
    window.location.hash = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAuditModal = (serviceOrSpend?: string) => {
    if (serviceOrSpend) {
      setModalInitialSpend(serviceOrSpend);
    }
    setIsAuditModalOpen(true);
  };

  const handleOpenAuditWithData = (domain?: string, spend?: string) => {
    if (domain) setModalInitialDomain(domain);
    if (spend) setModalInitialSpend(spend);
    setIsAuditModalOpen(true);
  };

  const serviceMap = {
    'google-ads': (
      <GoogleAdsLandingPage
        lang={lang}
        onOpenAuditModal={handleOpenAuditModal}
        onNavigateHome={handleNavigateHome}
        onNavigateToService={handleNavigateToService}
      />
    ),
    'web-development': (
      <WebDevLandingPage
        lang={lang}
        onOpenAuditModal={handleOpenAuditModal}
        onNavigateHome={handleNavigateHome}
        onNavigateToService={handleNavigateToService}
      />
    ),
    'seo': (
      <SeoLandingPage
        lang={lang}
        onOpenAuditModal={handleOpenAuditModal}
        onNavigateHome={handleNavigateHome}
        onNavigateToService={handleNavigateToService}
      />
    ),
    'meta-ads': (
      <MetaAdsLandingPage
        lang={lang}
        onOpenAuditModal={handleOpenAuditModal}
        onNavigateHome={handleNavigateHome}
        onNavigateToService={handleNavigateToService}
      />
    ),
    'email-marketing': (
      <EmailMarketingLandingPage
        lang={lang}
        onOpenAuditModal={handleOpenAuditModal}
        onNavigateHome={handleNavigateHome}
        onNavigateToService={handleNavigateToService}
      />
    ),
    'content-filming': (
      <ContentFilmingLandingPage
        lang={lang}
        onOpenAuditModal={handleOpenAuditModal}
        onNavigateHome={handleNavigateHome}
        onNavigateToService={handleNavigateToService}
      />
    ),
  };

  return (
    <div id="ahead-media-app" className="min-h-screen bg-[#06040B] text-white flex flex-col antialiased selection:bg-purple-600 selection:text-white">
      {/* Navigation Header with Service Switcher */}
      <Navbar
        lang={lang}
        onLanguageChange={handleSetLang}
        onOpenAuditModal={() => handleOpenAuditModal()}
        currentView={currentView}
        onNavigateHome={handleNavigateHome}
        onNavigateToService={handleNavigateToService}
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        {currentView === 'home' ? (
          <>
            {/* Google Growth Agency Hero */}
            <Hero
              lang={lang}
              onOpenAuditModal={() => handleOpenAuditModal()}
            />

            {/* Core Growth Triad: 3 Main Services Emphasized (Google Ads, Web Dev, SEO) */}
            <CorePillarsSection
              lang={lang}
              onOpenAuditModal={(service) => handleOpenAuditModal(service)}
              onNavigateToService={handleNavigateToService}
            />

            {/* Proven Case Studies & Client Results */}
            <CaseStudiesSection
              lang={lang}
              onOpenAuditModal={() => handleOpenAuditModal()}
            />

            {/* Interactive ROAS & Scaling Calculator */}
            <RoasCalculator
              lang={lang}
              onOpenAuditModal={handleOpenAuditModal}
            />

            {/* 60-Second Instant Google Ads Health Scanner */}
            <InstantAuditTool
              lang={lang}
              onOpenFullAuditModal={handleOpenAuditWithData}
            />

            {/* Lower Parts: Extended Growth Multipliers (Meta Ads, Klaviyo Email, Video UGC Studio) */}
            <GrowthMultipliersSection
              lang={lang}
              onOpenAuditModal={(service) => handleOpenAuditModal(service)}
              onNavigateToService={handleNavigateToService}
            />

            {/* The 4-Step Growth Architecture */}
            <MethodologySection
              lang={lang}
            />

            {/* Transparent Growth Retainers & Pricing */}
            <PricingSection
              lang={lang}
              onOpenAuditModal={(planName) => handleOpenAuditModal(planName)}
            />

            {/* Social Proof, Certifications & Objection FAQs */}
            <TestimonialsAndTrust
              lang={lang}
            />
          </>
        ) : (
          /* Dedicated Service Landing Page View */
          <div className="pt-16">
            {serviceMap[currentView as keyof typeof serviceMap]}
          </div>
        )}
      </main>

      {/* Global Agency Footer */}
      <Footer
        lang={lang}
        setLang={handleSetLang}
        onOpenAuditModal={() => handleOpenAuditModal()}
        onNavigateToService={handleNavigateToService}
        onOpenPrivacyModal={() => setIsPrivacyModalOpen(true)}
        onOpenHostingerAssistant={() => setIsHostingerModalOpen(true)}
      />

      {/* Global Free Audit Booking Modal */}
      <AuditBookingModal
        isOpen={isAuditModalOpen}
        onClose={() => setIsAuditModalOpen(false)}
        lang={lang}
        initialDomain={modalInitialDomain}
        initialSpend={modalInitialSpend}
      />

      {/* Privacy Policy & GDPR Modal */}
      <PrivacyPolicyModal
        isOpen={isPrivacyModalOpen}
        onClose={() => setIsPrivacyModalOpen(false)}
        lang={lang}
      />

      {/* Hostinger Launch Hub & Security Assistant Modal */}
      <HostingerLaunchAssistantModal
        isOpen={isHostingerModalOpen}
        onClose={() => setIsHostingerModalOpen(false)}
        lang={lang}
      />
    </div>
  );
}
