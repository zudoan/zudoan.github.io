import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  CheckCircle,
  Cpu,
  Database,
  ExternalLink,
  FileText,
  GraduationCap,
  HelpCircle,
  Rocket,
  Search,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { CONTENT, type Lang } from '../data/portfolioData';

interface CredentialsAndProcessProps {
  lang: Lang;
}

const PROCESS_ICONS = [HelpCircle, Search, Wrench, Cpu, ShieldCheck, Rocket];

export function CredentialsAndProcess({ lang }: CredentialsAndProcessProps) {
  const cred = CONTENT[lang].credentials;
  const proc = CONTENT[lang].process;
  const quote = CONTENT[lang].quote;

  return (
    <section
      id="credentials"
      className="py-16 sm:py-20 bg-white border-b border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* 3-Column Editorial Layout matching Reference #2 */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Column 1 (5 cols): Education, Olympiad, Publications & Skills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <div>
              <h2 className="font-display text-3xl text-slate-900 tracking-wide">
                {cred.eduHeading}
              </h2>

              {/* Education Card */}
              <div className="mt-5 rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                      <GraduationCap className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-sm font-extrabold text-slate-900">
                        {cred.eduDegree}
                      </h3>
                      <p className="text-xs font-semibold text-slate-600 mt-0.5">
                        {cred.eduSchool}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono-num text-[11px] font-bold text-[#2563EB] shrink-0">
                    {cred.eduPeriod}
                  </span>
                </div>
                <ul className="mt-4 space-y-2">
                  {cred.eduHighlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed"
                    >
                      <CheckCircle className="h-3.5 w-3.5 text-teal-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Olympiad Card */}
              <div className="mt-4 rounded-2xl border border-blue-200/80 bg-[#EFF6FF]/50 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2563EB] text-white">
                      <Award className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-sm font-extrabold text-slate-900">
                        {cred.olympiadTitle}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {cred.olympiadDesc}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono-num text-[11px] font-bold text-[#2563EB] shrink-0">
                    {cred.olympiadPeriod}
                  </span>
                </div>
              </div>
            </div>

            {/* Publications */}
            <div>
              <div className="flex items-center gap-2 text-xs font-extrabold tracking-[0.14em] text-[#2563EB] uppercase mb-3">
                <BookOpen className="h-4 w-4" />
                {cred.papersHeading}
              </div>
              <div className="space-y-3">
                {cred.papers.map((paper) => (
                  <div
                    key={paper.title}
                    className="rounded-xl border border-slate-200/90 bg-white p-4 hover:border-[#2563EB]/40 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700">
                        {paper.tag}
                      </span>
                      <span className="font-mono-num text-[10px] font-bold text-teal-600">
                        PEER-REVIEWED
                      </span>
                    </div>
                    <h4 className="text-xs font-extrabold text-slate-900 leading-snug">
                      {paper.title}
                    </h4>
                    <p className="mt-1 text-[11px] text-slate-500">
                      {paper.authors}
                    </p>
                    <p className="mt-0.5 text-[11px] font-semibold text-[#2563EB]">
                      {paper.venue}
                    </p>
                    <div className="mt-2.5 flex flex-wrap items-center gap-2">
                      <a
                        href={paper.paperUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-[#EFF6FF] px-2.5 py-1 text-[11px] font-bold text-[#2563EB] hover:bg-[#2563EB] hover:text-white transition-colors"
                      >
                        <FileText className="h-3 w-3" />
                        {lang === 'vi' ? 'Xem bài báo' : 'Read Paper'}
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                      <a
                        href={paper.conferenceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-bold text-slate-600 hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
                      >
                        <ExternalLink className="h-3 w-3" />
                        ICT 2026
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills Grid */}
            <div>
              <div className="flex items-center gap-2 text-xs font-extrabold tracking-[0.14em] text-slate-800 uppercase mb-3">
                <Database className="h-4 w-4 text-[#2563EB]" />
                {cred.skillsHeading}
              </div>
              <div className="space-y-3">
                {cred.skillGroups.map((group) => (
                  <div key={group.label}>
                    <div className="text-[11px] font-bold text-slate-400 uppercase mb-1.5">
                      {group.label}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Column 2 (4 cols): Work Process Timeline (Matching Reference #2 & #1) */}
          <motion.div
            id="process"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-4"
          >
            <h2 className="font-display text-3xl text-slate-900 tracking-wide">
              {proc.heading}
            </h2>

            <div className="mt-5 relative space-y-3.5">
              {/* Subtle vertical connector line */}
              <div className="pointer-events-none absolute top-6 bottom-6 left-[34px] w-px bg-slate-200 hidden sm:block" />

              {proc.steps.map((step, idx) => {
                const Icon = PROCESS_ICONS[idx % PROCESS_ICONS.length];
                return (
                  <motion.div
                    key={step.num}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: idx * 0.07 }}
                    className="relative flex items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4 hover:border-[#2563EB]/40 hover:bg-white transition-all"
                  >
                    <span className="font-mono-num text-xs font-extrabold text-[#2563EB] pt-2 w-5 shrink-0">
                      {step.num}
                    </span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#2563EB] shadow-2xs">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-xs font-extrabold tracking-wider text-slate-900 uppercase">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {step.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Column 3 (3 cols): Cobalt Editorial Quote Card + Cut-out Portrait #2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-3 flex flex-col"
          >
            <div className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-b from-[#2563EB] to-[#1D4ED8] p-6 pb-0 text-white shadow-xl shadow-blue-900/15">
              <div>
                <span className="font-display text-6xl leading-none text-white/30 select-none">
                  “
                </span>
                <p className="-mt-3 text-[16px] font-semibold leading-relaxed text-white">
                  {quote.text}
                </p>
                <p className="mt-5 font-script text-4xl font-bold text-blue-100">
                  Anh Vu
                </p>
                <p className="mt-2 text-[10px] font-extrabold tracking-[0.18em] text-blue-200 uppercase">
                  {quote.cta}
                </p>
              </div>

              {/* Cut-Out Portrait #2 integrated naturally at the base of the Cobalt Card */}
              <div className="relative mt-6 -mx-2 flex justify-center">
                <div className="pointer-events-none absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-[#1D4ED8] via-[#1D4ED8]/40 to-transparent z-10" />
                <img
                  src="/images/about-portrait.png"
                  alt="Doan Anh Vu portrait"
                  className="w-[240px] max-w-full h-auto object-contain drop-shadow-[0_14px_24px_rgba(15,23,42,0.35)]"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
