import React, { useState } from 'react';
import { translations } from '../translations';
import { Language, ServiceItem } from '../types';
import { servicesData } from '../data/agencyData';
import { 
  Search, 
  Zap, 
  ShoppingBag, 
  BarChart3, 
  Video, 
  MapPin, 
  Check, 
  ArrowRight, 
  X, 
  Layers, 
  Code,
  Sparkles
} from 'lucide-react';

interface ServicesSectionProps {
  lang: Language;
  onOpenAuditModal: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ lang, onOpenAuditModal }) => {
  const t = translations.services;
  const [activeServiceModal, setActiveServiceModal] = useState<ServiceItem | null>(null);

  const getIcon = (name: string) => {
    switch (name) {
      case 'Search': return <Search className="w-6 h-6" />;
      case 'Zap': return <Zap className="w-6 h-6" />;
      case 'ShoppingBag': return <ShoppingBag className="w-6 h-6" />;
      case 'BarChart3': return <BarChart3 className="w-6 h-6" />;
      case 'Video': return <Video className="w-6 h-6" />;
      case 'MapPin': return <MapPin className="w-6 h-6" />;
      default: return <Layers className="w-6 h-6" />;
    }
  };

  return (
    <section id="services" className="py-20 md:py-28 relative bg-[#0B0813] border-t border-purple-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-950/80 border border-purple-800/50 text-xs font-bold uppercase tracking-wider text-purple-300 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>{t.badge[lang]}</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            {t.title[lang]}
          </h2>
          <p className="text-purple-200/70 text-base sm:text-lg">
            {t.subtitle[lang]}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service) => (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              className="bg-[#130D24] rounded-3xl border border-purple-900/40 p-7 flex flex-col justify-between hover:border-purple-600/60 hover:shadow-2xl hover:shadow-purple-950/80 transition-all duration-200 group"
            >
              <div>
                {/* Top Badge & Icon */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-purple-950/80 border border-purple-800/50 flex items-center justify-center text-purple-300 group-hover:text-white group-hover:bg-purple-600 transition-all">
                    {getIcon(service.iconName)}
                  </div>
                  <span className="text-[11px] font-mono font-bold px-3 py-1 rounded-full bg-[#1A1230] text-purple-300 border border-purple-800/40">
                    {service.badge}
                  </span>
                </div>

                {/* Service Title */}
                <h3 className="text-lg font-bold font-display text-white mb-2 group-hover:text-purple-300 transition-colors">
                  {service.title[lang]}
                </h3>

                {/* Short Description */}
                <p className="text-xs sm:text-sm text-purple-200/70 leading-relaxed mb-6">
                  {service.shortDesc[lang]}
                </p>

                {/* Key Deliverables sample */}
                <div className="space-y-2.5 mb-6">
                  {service.deliverables[lang].slice(0, 3).map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-purple-200/80">
                      <Check className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                      <span className="leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer: Metrics & Details Trigger */}
              <div className="pt-4 border-t border-purple-900/30 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {service.metrics.map((m, idx) => (
                    <div key={idx} className="text-left">
                      <div className="text-[10px] text-purple-300/60 font-medium">{m.label[lang]}</div>
                      <div className="text-xs font-bold font-mono text-emerald-400">{m.value}</div>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => setActiveServiceModal(service)}
                  className="flex items-center gap-1.5 text-xs font-bold text-purple-400 hover:text-purple-200 cursor-pointer"
                >
                  <span>Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Global Strategy CTA Banner */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-purple-950 via-[#1A1032] to-[#120B20] text-white border border-purple-800/40 shadow-2xl shadow-purple-950/80 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-lg sm:text-xl font-bold font-display text-white">
              Not sure which Google strategy fits your current growth stage?
            </h3>
            <p className="text-xs sm:text-sm text-purple-200/70">
              We provide a custom tech and campaign roadmap during our free 30-point account audit.
            </p>
          </div>
          <button
            onClick={onOpenAuditModal}
            className="shrink-0 flex items-center gap-2 purple-gradient-btn text-white font-semibold text-sm px-7 py-3.5 rounded-full shadow-lg shadow-purple-950/60 active:scale-[0.98] transition-all cursor-pointer border border-purple-400/30"
          >
            <span>{translations.hero.ctaAudit[lang]}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Service Detail Modal */}
      {activeServiceModal && (
        <div
          id="service-detail-modal-backdrop"
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setActiveServiceModal(null)}
        >
          <div
            id="service-detail-modal-content"
            className="bg-[#130D24] border border-purple-800/50 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-purple-950/80 text-purple-300 flex items-center justify-center border border-purple-800/50">
                  {getIcon(activeServiceModal.iconName)}
                </div>
                <div>
                  <span className="text-[11px] font-mono text-purple-400 font-bold uppercase tracking-widest">
                    {activeServiceModal.badge}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold font-display text-white">
                    {activeServiceModal.title[lang]}
                  </h3>
                </div>
              </div>
              <button
                onClick={() => setActiveServiceModal(null)}
                className="p-2 text-purple-300/60 hover:text-white rounded-full hover:bg-purple-900/40 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Deep Description */}
            <p className="text-sm text-purple-200/80 leading-relaxed">
              {activeServiceModal.fullDesc[lang]}
            </p>

            {/* Deliverables Checklist */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-purple-300/70 mb-3">
                Included Deliverables & Strategy Specs:
              </h4>
              <div className="space-y-2.5">
                {activeServiceModal.deliverables[lang].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-purple-100">
                    <Check className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-purple-300/70 mb-2 flex items-center gap-1.5">
                <Code className="w-3.5 h-3.5 text-purple-400" />
                <span>Technologies & Platforms:</span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {activeServiceModal.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-mono font-medium px-3 py-1 rounded-full bg-[#1A1230] text-purple-200 border border-purple-800/40"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-4 border-t border-purple-900/30 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4 text-xs font-mono text-emerald-400">
                {activeServiceModal.metrics.map((m, idx) => (
                  <span key={idx}>
                    {m.label[lang]}: <strong>{m.value}</strong>
                  </span>
                ))}
              </div>
              <button
                onClick={() => {
                  setActiveServiceModal(null);
                  onOpenAuditModal();
                }}
                className="w-full sm:w-auto flex items-center justify-center gap-2 purple-gradient-btn text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-full shadow-lg shadow-purple-950/60 transition-all cursor-pointer border border-purple-400/30"
              >
                <span>Request {activeServiceModal.badge} Audit</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
