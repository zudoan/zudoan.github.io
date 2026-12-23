import { motion } from 'framer-motion';
import { ArrowDownRight, Download, MapPin } from 'lucide-react';
import { CONTENT, PROFILE, type Lang } from '../data/portfolioData';

interface HeroProps {
  lang: Lang;
}

export function Hero({ lang }: HeroProps) {
  const t = CONTENT[lang].hero;

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-white via-[#F8FAFC] to-[#F1F5F9]/70 pt-6 pb-10 sm:pt-10 sm:pb-14"
    >
      {/* Subtle daylight dot texture */}
      <div className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-70" />
      {/* Soft fresh sky halo behind portrait */}
      <div className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-[#2563EB]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Giant Editorial PORTFOLIO Wordmark (Inspired by Reference #2, Bright Light Palette) */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none select-none text-center"
          aria-hidden="true"
        >
          <h2 className="font-display text-[21vw] sm:text-[17vw] lg:text-[196px] leading-[0.82] tracking-tight bg-gradient-to-b from-[#2563EB] via-[#3B82F6] to-[#2563EB]/20 bg-clip-text text-transparent">
            PORTFOLIO
          </h2>
        </motion.div>

        {/* Main 3-Column Editorial Stage overlapping the wordmark */}
        <div className="relative -mt-10 sm:-mt-24 lg:-mt-32 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          {/* Left Column: Greeting, Name, Bio, CTAs */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 lg:order-1 lg:col-span-4 pb-2 lg:pb-8"
          >
            <p className="font-script text-3xl sm:text-4xl font-bold text-[#2563EB] -mb-1">
              {t.greeting}
            </p>
            <h1 className="font-display text-5xl sm:text-6xl xl:text-[68px] leading-[0.94] text-slate-900 uppercase">
              {lang === 'vi' ? PROFILE.vietnameseName : PROFILE.name}
            </h1>
            <p className="mt-3 text-sm font-extrabold tracking-[0.14em] text-[#2563EB] uppercase">
              {t.subtitle}
            </p>

            <p className="mt-4 text-[14.5px] leading-relaxed text-slate-600 max-w-md">
              {t.bio}
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-600 border border-slate-200/90 shadow-xs">
              <MapPin className="h-3.5 w-3.5 text-[#2563EB]" />
              <span>{PROFILE.location[lang]}</span>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#proof"
                className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-bold text-white shadow-md shadow-blue-600/20 hover:bg-[#1D4ED8] hover:-translate-y-0.5 transition-all"
              >
                {t.ctaPrimary}
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href={lang === 'vi' ? '/cv/Doan_Anh_Vu_AI_Engineer_VI.pdf' : '/cv/Doan_Anh_Vu_AI_Engineer_EN.pdf'}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 hover:border-[#2563EB] hover:text-[#2563EB] hover:-translate-y-0.5 transition-all"
              >
                <Download className="h-4 w-4" />
                {t.ctaSecondary}
              </a>
            </div>
          </motion.div>

          {/* Center Column: Clean Cut-Out Hero Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2 lg:col-span-5 flex justify-center relative"
          >
            <div className="relative w-[290px] sm:w-[360px] lg:w-[410px]">
              {/* Subtle daylight ring behind subject */}
              <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 h-[78%] w-[86%] rounded-[40px] bg-gradient-to-tr from-[#DBEAFE]/70 via-white/70 to-[#EFF6FF]/60 border border-white/80 shadow-xl shadow-blue-900/5 -z-10" />
              <img
                src="/images/hero-portrait.png"
                alt="Doan Anh Vu"
                className="w-full h-auto object-contain portrait-mask-bottom drop-shadow-[0_20px_30px_rgba(15,23,42,0.14)]"
              />
            </div>
          </motion.div>

          {/* Right Column: 3 Stacked KPI Stats (Matching Reference #2) */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="order-3 lg:col-span-3 flex flex-col justify-end gap-6 pb-2 lg:pb-8"
          >
            <div className="grid grid-cols-3 gap-3 lg:grid-cols-1 lg:gap-4">
              {t.stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.35 + idx * 0.1 }}
                  className="flex flex-col lg:flex-row lg:items-center lg:justify-between rounded-2xl border border-slate-200/80 bg-white px-4 py-3.5 shadow-xs hover:border-[#2563EB]/40 transition-colors"
                >
                  <span className="font-display text-3xl sm:text-4xl text-[#2563EB] leading-none">
                    {stat.value}
                  </span>
                  <div className="mt-1.5 lg:mt-0 lg:text-right">
                    <div className="text-xs font-extrabold uppercase tracking-wide text-slate-900">
                      {stat.label}
                    </div>
                    <div className="text-[11px] font-medium text-slate-500">
                      {stat.sub}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
