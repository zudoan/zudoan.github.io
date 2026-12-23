import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Download,
  Github,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { CONTENT, PROFILE, type Lang } from '../data/portfolioData';

interface ContactFooterProps {
  lang: Lang;
}

export function ContactFooter({ lang }: ContactFooterProps) {
  const t = CONTENT[lang].contact;
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = (value: string, field: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1800);
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#F8FAFC] pt-16 pb-10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-10 shadow-xl shadow-slate-900/[0.03] overflow-hidden">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left: Giant CTA Headline + CV Download */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-4"
            >
              <h2 className="font-display text-4xl sm:text-5xl text-slate-900 leading-[0.98]">
                {t.heading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                {t.sub}
              </p>

              <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-teal-50 border border-teal-200/80 px-3.5 py-1.5 text-xs font-bold text-teal-700">
                <span className="h-2 w-2 rounded-full bg-teal-500" />
                {t.availability}
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <a
                  href="/cv/Doan_Anh_Vu_AI_Engineer_EN.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#1D4ED8] transition-all"
                >
                  <Download className="h-4 w-4" />
                  {t.downloadEn}
                </a>
                <a
                  href="/cv/Doan_Anh_Vu_AI_Engineer_VI.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 hover:border-[#2563EB] hover:text-[#2563EB] transition-all"
                >
                  <Download className="h-4 w-4" />
                  {t.downloadVi}
                </a>
              </div>
            </motion.div>

            {/* Middle: Direct Contact Rows */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-5 space-y-3"
            >
              {/* Email */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-[#F8FAFC] px-4 py-3.5 hover:border-[#2563EB]/40 transition-colors">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3 min-w-0"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-slate-800 truncate">
                    {PROFILE.email}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-bold text-slate-600 hover:text-[#2563EB] cursor-pointer shrink-0"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-teal-600" />
                      <span className="text-teal-600">{t.copied}</span>
                    </>
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* GitHub */}
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-[#F8FAFC] px-4 py-3.5 hover:border-[#2563EB]/40 transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                    <Github className="h-4 w-4" />
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-[#2563EB] truncate transition-colors">
                    {PROFILE.githubHandle}
                  </span>
                </div>
                <span className="text-[11px] font-bold text-slate-400 group-hover:text-[#2563EB]">
                  ↗
                </span>
              </a>

              {/* Phone */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-[#F8FAFC] px-4 py-3.5 hover:border-[#2563EB]/40 transition-colors">
                <a
                  href={`tel:${PROFILE.phoneRaw}`}
                  className="flex items-center gap-3 min-w-0"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span className="font-mono-num text-xs sm:text-sm font-bold text-slate-800">
                    {PROFILE.phone}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phoneRaw, 'phone')}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-bold text-slate-600 hover:text-[#2563EB] cursor-pointer shrink-0"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-teal-600" />
                      <span className="text-teal-600">{t.copied}</span>
                    </>
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200/90 bg-[#F8FAFC] px-4 py-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                  <MapPin className="h-4 w-4" />
                </span>
                <span className="text-xs sm:text-sm font-bold text-slate-800">
                  {PROFILE.location[lang]}
                </span>
              </div>
            </motion.div>

            {/* Right: Cut-Out Portrait #3 (Pointing playfully toward the contact details!) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.15 }}
              className="lg:col-span-3 flex justify-center lg:justify-end"
            >
              <div className="relative flex items-end justify-center rounded-3xl bg-gradient-to-b from-[#EFF6FF] to-[#DBEAFE]/60 border border-blue-100 px-4 pt-4 pb-0 w-[230px] sm:w-[250px] overflow-hidden">
                <img
                  src="/images/contact-portrait.png"
                  alt="Doan Anh Vu pointing to contact"
                  className="w-full h-auto object-contain -scale-x-100 drop-shadow-[0_12px_20px_rgba(15,23,42,0.16)]"
                />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="mt-8 flex flex-col items-center justify-between gap-2 text-xs font-medium text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Doan Anh Vu. Built with real metrics & clean engineering.</p>
          <p className="font-mono-num text-[11px] text-slate-400">
            AI & DATA SCIENCE • THUYLOI UNIVERSITY
          </p>
        </div>
      </div>
    </footer>
  );
}
