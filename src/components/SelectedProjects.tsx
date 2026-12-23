import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CONTENT, type Lang } from '../data/portfolioData';

interface SelectedProjectsProps {
  lang: Lang;
  activeProjectId: string;
  onSelectProject: (id: string) => void;
}

function ProjectThumbnail({ id }: { id: string }) {
  if (id === 'vietirr-rag') {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-xl border border-slate-200/90 bg-gradient-to-br from-white via-[#F8FAFC] to-[#EFF6FF] p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="rounded-md bg-[#2563EB]/10 px-2 py-0.5 font-mono-num text-[10px] font-bold text-[#2563EB]">
            CORPUS V5 • LOCAL GPU
          </span>
          <span className="font-mono-num text-[10px] font-bold text-teal-600">
            0 HALLUCINATIONS
          </span>
        </div>
        {/* Mini latency reduction visual */}
        <div className="space-y-2 my-1">
          <div>
            <div className="flex justify-between text-[10px] font-semibold text-slate-500 mb-0.5">
              <span>Baseline</span>
              <span className="font-mono-num">1,070 ms</span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
              <div className="h-full w-full rounded-full bg-slate-400" />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-[10px] font-semibold text-slate-700 mb-0.5">
              <span>Optimized Hybrid RAG</span>
              <span className="font-mono-num text-[#2563EB] font-bold">163 ms (6.5×)</span>
            </div>
            <div className="h-2 w-full rounded-full bg-blue-100 overflow-hidden">
              <div className="h-full w-[16%] rounded-full bg-[#2563EB]" />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-[10px] font-semibold text-slate-700 mb-0.5">
              <span>Unseen Queries</span>
              <span className="font-mono-num text-teal-600 font-bold">59.9 ms</span>
            </div>
            <div className="h-2 w-full rounded-full bg-teal-50 overflow-hidden">
              <div className="h-full w-[8%] rounded-full bg-teal-500" />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] font-mono-num text-slate-500">
          <span className="rounded bg-white px-1.5 py-0.5 border border-slate-200">BM25+BGE-M3</span>
          <span>→</span>
          <span className="rounded bg-white px-1.5 py-0.5 border border-slate-200">Qwen2.5:7B</span>
          <span>→</span>
          <span className="rounded bg-blue-50 px-1.5 py-0.5 border border-blue-200 text-[#2563EB] font-bold">Guard</span>
        </div>
      </div>
    );
  }

  if (id === 'st-topokan') {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-xl border border-slate-200/90 bg-gradient-to-br from-white via-[#F8FAFC] to-[#EFF6FF] p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="rounded-md bg-[#2563EB]/10 px-2 py-0.5 font-mono-num text-[10px] font-bold text-[#2563EB]">
            ICT 2026 • SCADA
          </span>
          <span className="font-mono-num text-[10px] font-bold text-teal-600">
            -24.6% WAPE
          </span>
        </div>
        {/* Clean SVG time-series forecast curve */}
        <svg viewBox="0 0 260 84" className="w-full h-24 overflow-visible">
          <defs>
            <linearGradient id="loadFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M4,62 Q30,28 56,42 T108,34 T160,20 T212,30 T256,14 L256,80 L4,80 Z"
            fill="url(#loadFill)"
          />
          <path
            d="M4,65 Q30,36 56,48 T108,42 T160,30 T212,38 T256,22"
            fill="none"
            stroke="#94A3B8"
            strokeWidth="1.75"
            strokeDasharray="4 3"
          />
          <path
            d="M4,62 Q30,28 56,42 T108,34 T160,20 T212,30 T256,14"
            fill="none"
            stroke="#2563EB"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="160" cy="20" r="3.5" fill="#2563EB" />
          <circle cx="256" cy="14" r="3.5" fill="#0D9488" />
        </svg>
        <div className="flex items-center justify-between text-[10px] font-mono-num text-slate-500">
          <span>103,344 SCADA records</span>
          <span className="font-bold text-[#2563EB]">WAPE 10.10%</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-48 w-full overflow-hidden rounded-xl border border-slate-200/90 bg-gradient-to-br from-white via-[#F8FAFC] to-[#EFF6FF] p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="rounded-md bg-[#2563EB]/10 px-2 py-0.5 font-mono-num text-[10px] font-bold text-[#2563EB]">
          ICT 2026 • NLP
        </span>
        <span className="font-mono-num text-[10px] font-bold text-teal-600">
          F1-MACRO 0.832
        </span>
      </div>
      {/* Dual-stream visual */}
      <div className="grid grid-cols-2 gap-2 my-1">
        <div className="rounded-lg border border-slate-200 bg-white p-2.5">
          <div className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
            Stream A
          </div>
          <div className="text-xs font-bold text-slate-800 mt-0.5">PhoBERT Comment</div>
          <div className="text-[10px] text-slate-500 mt-0.5">Teencode + Emoji</div>
        </div>
        <div className="rounded-lg border border-blue-200 bg-[#EFF6FF]/60 p-2.5">
          <div className="text-[9px] font-bold uppercase tracking-wider text-[#2563EB]">
            Stream B
          </div>
          <div className="text-xs font-bold text-slate-800 mt-0.5">Context Thread</div>
          <div className="text-[10px] text-slate-500 mt-0.5">Multi-Vector Attn</div>
        </div>
      </div>
      <div className="flex items-center justify-between text-[10px] font-mono-num text-slate-500">
        <span>20,765 VN comments</span>
        <span className="font-bold text-[#2563EB]">Dual-Stream + KAN</span>
      </div>
    </div>
  );
}

export function SelectedProjects({
  lang,
  activeProjectId,
  onSelectProject,
}: SelectedProjectsProps) {
  const t = CONTENT[lang].selectedProjects;
  const projects = CONTENT[lang].projects;

  const handleCardClick = (id: string) => {
    onSelectProject(id);
    const el = document.getElementById('proof');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="projects" className="py-14 sm:py-16 bg-white border-b border-slate-200/80">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex items-end justify-between gap-4 mb-8">
          <h2 className="font-display text-3xl sm:text-4xl text-slate-900 tracking-wide">
            {t.heading}
          </h2>
          <a
            href="#proof"
            className="inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.14em] text-slate-500 hover:text-[#2563EB] uppercase transition-colors"
          >
            {t.viewAll}
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {projects.map((project, idx) => {
            const isActive = project.id === activeProjectId;
            return (
              <motion.button
                key={project.id}
                type="button"
                onClick={() => handleCardClick(project.id)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className={`group text-left rounded-2xl border p-4 transition-all cursor-pointer ${
                  isActive
                    ? 'border-[#2563EB] bg-[#F8FAFC] shadow-lg shadow-blue-900/5 ring-1 ring-[#2563EB]/20'
                    : 'border-slate-200/90 bg-white hover:border-[#2563EB]/50 hover:shadow-md'
                }`}
              >
                <ProjectThumbnail id={project.id} />

                <div className="mt-4 flex items-center justify-between gap-3">
                  <div className="flex items-baseline gap-3 min-w-0">
                    <span className="font-display text-2xl text-[#2563EB] shrink-0">
                      {project.index}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-extrabold text-slate-900 truncate group-hover:text-[#2563EB] transition-colors">
                        {project.shortName}
                      </div>
                      <div className="text-[11px] font-semibold tracking-wider text-slate-500 truncate uppercase">
                        {project.category}
                      </div>
                    </div>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 group-hover:border-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white transition-all">
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
