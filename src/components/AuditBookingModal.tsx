import React, { useState, useEffect } from 'react';
import { translations } from '../translations';
import { Language } from '../types';
import { X, CheckCircle2, Send, Mail, ShieldCheck, Sparkles, Copy, Check } from 'lucide-react';

interface AuditBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  initialDomain?: string;
  initialSpend?: string;
}

export const AuditBookingModal: React.FC<AuditBookingModalProps> = ({
  isOpen,
  onClose,
  lang,
  initialDomain = '',
  initialSpend = ''
}) => {
  const t = translations.modal;
  const [domain, setDomain] = useState(initialDomain);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [spend, setSpend] = useState(initialSpend || '€1,500 - €5,000 / month');
  const [selectedService, setSelectedService] = useState('Google Ads');
  const [notes, setNotes] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialDomain) setDomain(initialDomain);
    if (initialSpend) setSpend(initialSpend);
  }, [initialDomain, initialSpend]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleCopySummary = () => {
    const text = `Ahead Media Audit Request:\nDomain: ${domain}\nService: ${selectedService}\nName: ${name}\nEmail: ${email}\nSpend: ${spend}\nGoals: ${notes}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      id="audit-modal-backdrop"
      className="fixed inset-0 z-50 bg-[#06040B]/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="audit-modal-dialog"
        className="bg-[#130D24] border border-purple-800/50 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl shadow-purple-950/90 relative my-8 overflow-hidden text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="close-audit-modal-btn"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-purple-300/60 hover:text-white rounded-full hover:bg-purple-950/60 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSubmitted ? (
          <div>
            {/* Modal Header */}
            <div className="mb-6 pr-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-950/80 border border-purple-800/50 text-xs font-bold uppercase tracking-wider text-purple-300 mb-2">
                <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                <span>Free Performance Diagnostic</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {t.title[lang]}
              </h3>
              <p className="text-xs sm:text-sm text-purple-200/70 mt-1.5">
                {t.subtitle[lang]}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-purple-200 uppercase tracking-wider mb-1.5">
                  {t.websiteLabel[lang]} *
                </label>
                <input
                  type="text"
                  required
                  placeholder={t.websitePlaceholder[lang]}
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  className="w-full bg-[#1A1230] border border-purple-800/40 focus:border-purple-500 focus:bg-[#20153D] rounded-2xl px-4 py-3 text-white placeholder-purple-300/40 outline-none text-sm transition-all shadow-inner"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-purple-200 uppercase tracking-wider mb-1.5">
                    {t.nameLabel[lang]} *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#1A1230] border border-purple-800/40 focus:border-purple-500 focus:bg-[#20153D] rounded-2xl px-4 py-3 text-white placeholder-purple-300/40 outline-none text-sm transition-all shadow-inner"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-purple-200 uppercase tracking-wider mb-1.5">
                    {t.emailLabel[lang]} *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="john@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#1A1230] border border-purple-800/40 focus:border-purple-500 focus:bg-[#20153D] rounded-2xl px-4 py-3 text-white placeholder-purple-300/40 outline-none text-sm transition-all shadow-inner"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-purple-200 uppercase tracking-wider mb-1.5">
                    Service of Interest
                  </label>
                  <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full bg-[#1A1230] border border-purple-800/40 focus:border-purple-500 focus:bg-[#20153D] rounded-2xl px-4 py-3 text-white outline-none text-sm transition-all cursor-pointer shadow-inner"
                  >
                    <option value="Google Ads" className="bg-[#130D24]">Google Ads (Search & Shopping)</option>
                    <option value="SEO" className="bg-[#130D24]">SEO (Technical & Content)</option>
                    <option value="Website Development" className="bg-[#130D24]">Website Development (Shopify/Webflow)</option>
                    <option value="Email Marketing" className="bg-[#130D24]">Email Marketing (Klaviyo)</option>
                    <option value="Content Filming" className="bg-[#130D24]">Content Filming & UGC Studio</option>
                    <option value="Full Growth Stack" className="bg-[#130D24]">Full Performance Growth Stack</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-purple-200 uppercase tracking-wider mb-1.5">
                    {t.spendLabel[lang]}
                  </label>
                  <select
                    value={spend}
                    onChange={(e) => setSpend(e.target.value)}
                    className="w-full bg-[#1A1230] border border-purple-800/40 focus:border-purple-500 focus:bg-[#20153D] rounded-2xl px-4 py-3 text-white outline-none text-sm transition-all cursor-pointer shadow-inner"
                  >
                    <option value="Under €1,500" className="bg-[#130D24]">{t.spendOption1[lang]}</option>
                    <option value="€1,500 - €5,000" className="bg-[#130D24]">{t.spendOption2[lang]}</option>
                    <option value="€5,000 - €20,000" className="bg-[#130D24]">{t.spendOption3[lang]}</option>
                    <option value="€20,000+" className="bg-[#130D24]">{t.spendOption4[lang]}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-purple-200 uppercase tracking-wider mb-1.5">
                  {t.notesLabel[lang]}
                </label>
                <textarea
                  rows={3}
                  placeholder={t.notesPlaceholder[lang]}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-[#1A1230] border border-purple-800/40 focus:border-purple-500 focus:bg-[#20153D] rounded-2xl p-3 text-white placeholder-purple-300/40 outline-none text-sm transition-all shadow-inner"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 purple-gradient-btn text-white font-bold text-sm py-4 rounded-full shadow-lg shadow-purple-950/80 active:scale-[0.98] transition-all cursor-pointer border border-purple-400/30"
                >
                  <Send className="w-4 h-4" />
                  <span>{t.submitBtn[lang]}</span>
                </button>
                <div className="flex items-center justify-center gap-2 text-[11px] text-purple-300/60 mt-2.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>100% Confidential. No password access required.</span>
                </div>
              </div>
            </form>
          </div>
        ) : (
          /* Submission Success State */
          <div className="text-center py-6 space-y-6 animate-in zoom-in-95 duration-300">
            <div className="w-16 h-16 rounded-full bg-emerald-950/80 border border-emerald-700/50 flex items-center justify-center mx-auto text-emerald-400">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h3 className="font-display text-2xl font-extrabold text-white">
                {t.submittedSuccessTitle[lang]}
              </h3>
              <p className="text-sm text-purple-200/70 max-w-md mx-auto leading-relaxed">
                {t.submittedSuccessDesc[lang]}
              </p>
            </div>

            {/* Direct Contact info box */}
            <div className="p-5 rounded-2xl bg-[#1A1230] border border-purple-800/40 text-left space-y-3">
              <div className="text-xs font-bold text-purple-300/70 uppercase tracking-widest">
                Direct Contact with Senior Partner:
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono">
                <a
                  href="mailto:rihards@aheadmedia.lv"
                  className="flex items-center gap-2 text-purple-300 hover:underline font-bold"
                >
                  <Mail className="w-4 h-4 text-purple-400" />
                  rihards@aheadmedia.lv
                </a>
                <span className="text-purple-300/60">Office: Riga, Latvia</span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={handleCopySummary}
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#1A1230] border border-purple-800/40 text-xs font-semibold text-purple-200 hover:text-white hover:bg-purple-950 transition-all shadow-sm"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-purple-400" />}
                <span>{copied ? 'Copied to clipboard' : 'Copy request info'}</span>
              </button>

              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-full purple-gradient-btn text-white text-xs font-semibold shadow-md transition-all cursor-pointer border border-purple-400/20"
              >
                {t.closeBtn[lang]}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
