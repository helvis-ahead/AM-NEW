import React, { useState } from 'react';
import { translations } from '../translations';
import { Language } from '../types';
import { testimonialsData } from '../data/agencyData';
import { Star, ChevronDown, ChevronUp, Sparkles, Award } from 'lucide-react';

interface TestimonialsAndTrustProps {
  lang: Language;
}

export const TestimonialsAndTrust: React.FC<TestimonialsAndTrustProps> = ({ lang }) => {
  const tTestimonials = translations.testimonials;
  const tFaq = translations.faq;
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <section className="py-20 md:py-28 relative bg-[#0B0813] border-t border-purple-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Testimonials Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-950/80 border border-purple-800/50 text-xs font-bold uppercase tracking-wider text-purple-300 mb-3">
            <Award className="w-3.5 h-3.5 text-purple-400" />
            <span>{tTestimonials.badge[lang]}</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            {tTestimonials.title[lang]}
          </h2>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          {testimonialsData.map((item) => (
            <div
              key={item.id}
              id={`testimonial-card-${item.id}`}
              className="bg-[#130D24] rounded-3xl border border-purple-900/40 p-6 sm:p-7 flex flex-col justify-between shadow-lg hover:border-purple-700/60 hover:shadow-2xl hover:shadow-purple-950/80 transition-all"
            >
              <div>
                {/* 5-star rating & ROI highlight pill */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-950/80 px-2.5 py-0.5 rounded-full border border-emerald-700/50">
                    {item.resultsHighlight}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-purple-200/80 leading-relaxed italic mb-6">
                  "{item.content[lang]}"
                </p>
              </div>

              {/* Author info */}
              <div className="pt-4 border-t border-purple-900/30 flex items-center gap-3">
                <img
                  src={item.avatarUrl}
                  alt={item.name}
                  className="w-10 h-10 rounded-full object-cover border border-purple-800/40"
                />
                <div>
                  <div className="text-sm font-bold text-white">{item.name}</div>
                  <div className="text-xs text-purple-300/60 font-medium">
                    {item.role}, <span className="text-purple-300">{item.company}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications Bar */}
        <div className="p-8 rounded-3xl bg-[#130D24] border border-purple-900/40 mb-24 max-w-4xl mx-auto shadow-xl shadow-purple-950/50">
          <div className="text-center mb-6">
            <span className="text-xs font-bold uppercase tracking-widest text-purple-300/70">
              Official Industry Certifications & Accreditations
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div className="p-4 rounded-2xl bg-[#1A1230] border border-purple-900/40">
              <div className="text-xs font-bold text-white">Google Ads Search</div>
              <div className="text-[10px] text-emerald-400 font-semibold mt-0.5">Certified Professional</div>
            </div>
            <div className="p-4 rounded-2xl bg-[#1A1230] border border-purple-900/40">
              <div className="text-xs font-bold text-white">Google Analytics 4</div>
              <div className="text-[10px] text-emerald-400 font-semibold mt-0.5">Server-Side Tracking</div>
            </div>
            <div className="p-4 rounded-2xl bg-[#1A1230] border border-purple-900/40">
              <div className="text-xs font-bold text-white">Merchant Center</div>
              <div className="text-[10px] text-emerald-400 font-semibold mt-0.5">Feed Specialist</div>
            </div>
            <div className="p-4 rounded-2xl bg-[#1A1230] border border-purple-900/40">
              <div className="text-xs font-bold text-white">Google Shopping & Display</div>
              <div className="text-[10px] text-emerald-400 font-semibold mt-0.5">Smart Bidding Master</div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-950/80 border border-purple-800/50 text-xs font-bold uppercase tracking-wider text-purple-300 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              <span>{tFaq.badge[lang]}</span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              {tFaq.title[lang]}
            </h3>
          </div>

          <div className="space-y-3">
            {tFaq.items.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-purple-900/40 bg-[#130D24] overflow-hidden transition-all shadow-md"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-purple-950/40 transition-colors"
                  >
                    <span className="font-bold text-sm sm:text-base text-white">
                      {item.q[lang]}
                    </span>
                    <span className="text-purple-300 shrink-0">
                      {isOpen ? <ChevronUp className="w-5 h-5 text-purple-400" /> : <ChevronDown className="w-5 h-5" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-purple-200/80 leading-relaxed border-t border-purple-900/30 pt-3">
                      {item.a[lang]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
