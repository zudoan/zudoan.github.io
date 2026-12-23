import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  ExternalLink,
  FileText,
  Github,
  Layers,
  Lightbulb,
} from 'lucide-react';
import { CONTENT, type Lang } from '../data/portfolioData';

interface ProofDeckProps {
  lang: Lang;
  activeProjectId: string;
  onSelectProject: (id: string) => void;
}

export function ProofDeck({
  lang,
  activeProjectId,
  onSelectProject,
}: ProofDeckProps) {
  const t = CONTENT[lang].proofDeck;
  const projects = CONTENT[lang].projects;
  const activeProject =
    projects.find((p) => p.id === activeProjectId) ?? projects[0];

  return (
    <section
      id="proof"
      className="relative py-16 sm:py-20 bg-[#F8FAFC] border-b border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* ProofKit-inspired Analytical Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-[#EFF6FF] px-3 py-1 text-[11px] font-extrabold tracking-[0.14em] text-[#2563EB] uppercase">
              <BarChart3 className="h-3.5 w-3.5" />
              {t.eyebrow}
            </div>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl text-slate-900 leading-[1.02]">
              {t.heading}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
              {t.subheading}
            </p>
          </div>

          {/* Interactive Case Study Tabs (01 / 03, 02 / 03, 03 / 03) */}
          <div className="flex flex-wrap gap-2">
            {projects.map((project) => {
              const isSelected = project.id === activeProject.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject(project.id)}
                  className={`inline-flex items-center gap-2.5 rounded-xl border px-4 py-2.5 text-sm font-bold transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#2563EB] bg-[#2563EB] text-white shadow-md shadow-blue-600/20'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-[#2563EB]/40 hover:text-[#2563EB]'
                  }`}
                >
                  <span
                    className={`font-mono-num text-xs ${
                      isSelected ? 'text-blue-100' : 'text-[#2563EB]'
                    }`}
                  >
                    {project.index}/03
                  </span>
                  <span>{project.shortName}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Analytical Proof Card (Inspired by Reference #1 Slide Grid) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.id + lang}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xl shadow-slate-900/[0.03]"
          >
            {/* Card Top Bar */}
            <div className="flex flex-col gap-4 border-b border-slate-100 pb-6 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold">
                  <span className="font-mono-num rounded-md bg-[#EFF6FF] px-2.5 py-1 text-[#2563EB]">
                    CASE {activeProject.index} / 03
                  </span>
                  <span className="text-slate-400">•</span>
                  <span className="text-slate-600 uppercase tracking-wider">
                    {activeProject.category}
                  </span>
                  <span className="text-slate-400">•</span>
                  <span className="font-mono-num text-slate-500">
                    {activeProject.year}
                  </span>
                </div>
                <h3 className="mt-2.5 text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  {activeProject.shortName} — {activeProject.title}
                </h3>
                <p className="mt-1.5 text-sm font-semibold text-[#2563EB]">
                  {activeProject.role}
                </p>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">
                  {activeProject.summary}
                </p>
              </div>

              {/* Project Action Links */}
              <div className="flex flex-wrap gap-2.5 shrink-0">
                {activeProject.links.github && (
                  <a
                    href={activeProject.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold text-slate-800 hover:border-[#2563EB] hover:bg-white hover:text-[#2563EB] transition-all"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                {activeProject.links.demo && (
                  <a
                    href={activeProject.links.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#1D4ED8] transition-all"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                )}
                {activeProject.links.paper && (
                  <a
                    href={activeProject.links.paper}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#1D4ED8] transition-all"
                  >
                    <FileText className="h-4 w-4" />
                    {lang === 'vi' ? 'Đọc bài báo (PDF)' : 'Read Paper (PDF)'}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                {activeProject.links.conference && (
                  <a
                    href={activeProject.links.conference}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-[#EFF6FF] px-4 py-2.5 text-xs font-bold text-[#2563EB] hover:bg-blue-100/70 transition-all"
                  >
                    <ExternalLink className="h-4 w-4" />
                    ICT 2026
                  </a>
                )}
              </div>
            </div>

            {/* 4 KPI Metric Cards Row (Matching Reference #1 Dashboard KPIs) */}
            <div className="mt-6 grid grid-cols-2 gap-3.5 lg:grid-cols-4">
              {activeProject.metrics.map((m, idx) => (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.06 }}
                  className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4"
                >
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    {m.label}
                  </div>
                  <div className="mt-1.5 font-display text-3xl sm:text-4xl text-slate-900 leading-none">
                    {m.value}
                  </div>
                  <div className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-teal-600">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                    <span>{m.delta}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* 2-Column Analytical Proof: Chart + Architecture Pipeline */}
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Left: Animated Benchmark Chart */}
              <div className="lg:col-span-5 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-800">
                    <BarChart3 className="h-4 w-4 text-[#2563EB]" />
                    {activeProject.chartTitle}
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    {activeProject.chartSubtitle}
                  </p>

                  <div className="mt-6 space-y-5">
                    {activeProject.chartBars.map((bar, i) => (
                      <div key={bar.label}>
                        <div className="flex items-baseline justify-between gap-2 mb-1.5">
                          <span className="text-xs font-bold text-slate-700">
                            {bar.label}
                          </span>
                          <span
                            className={`font-mono-num text-sm font-extrabold ${
                              bar.highlight ? 'text-[#2563EB]' : 'text-slate-600'
                            }`}
                          >
                            {bar.displayValue}
                          </span>
                        </div>
                        <div className="h-3.5 w-full rounded-full bg-slate-200/80 overflow-hidden p-0.5">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.max(bar.value, 8)}%` }}
                            transition={{
                              duration: 0.7,
                              delay: 0.15 + i * 0.12,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className={`h-full rounded-full ${
                              bar.highlight
                                ? 'bg-gradient-to-r from-[#2563EB] to-[#3B82F6]'
                                : 'bg-slate-400'
                            }`}
                          />
                        </div>
                        {bar.note && (
                          <p className="mt-1 text-[11px] font-medium text-slate-500">
                            {bar.note}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack Pills */}
                <div className="mt-6 pt-5 border-t border-slate-200/80">
                  <div className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-slate-400 mb-2.5">
                    {t.stackLabel}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: System Architecture / Engineering Pipeline */}
              <div className="lg:col-span-7 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-5">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-800 mb-4">
                  <Layers className="h-4 w-4 text-[#2563EB]" />
                  {activeProject.pipelineTitle}
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {activeProject.pipeline.map((stage, idx) => (
                    <motion.div
                      key={stage.step}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: 0.1 + idx * 0.08 }}
                      className="rounded-xl border border-slate-200/90 bg-white p-4 hover:border-[#2563EB]/40 transition-colors"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono-num flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#EFF6FF] text-[11px] font-extrabold text-[#2563EB]">
                          {stage.step}
                        </span>
                        <h4 className="text-xs font-extrabold text-slate-900">
                          {stage.title}
                        </h4>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600">
                        {stage.detail}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* ProofKit Insight Strip */}
            <div className="mt-6 rounded-2xl border border-blue-200/80 bg-[#EFF6FF]/75 px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-1 text-[10px] font-extrabold tracking-[0.14em] text-white uppercase shrink-0 w-fit">
                <Lightbulb className="h-3.5 w-3.5" />
                {t.insightLabel}
              </span>
              <p className="text-xs sm:text-[13.5px] font-semibold leading-relaxed text-slate-800">
                {activeProject.insight}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
