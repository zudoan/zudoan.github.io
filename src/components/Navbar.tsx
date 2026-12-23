import { motion } from 'framer-motion';
import { CONTENT, type Lang } from '../data/portfolioData';

interface NavbarProps {
  lang: Lang;
  onToggleLang: (lang: Lang) => void;
}

export function Navbar({ lang, onToggleLang }: NavbarProps) {
  const t = CONTENT[lang].nav;

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 border-b border-slate-200/80 bg-[#F8FAFC]/85 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
        <a href="#top" className="flex flex-col leading-tight group">
          <span className="text-[11px] font-bold tracking-[0.18em] text-[#2563EB] uppercase">
            {t.role}
          </span>
          <span className="text-xs font-semibold text-slate-500 group-hover:text-slate-900 transition-colors">
            DOAN ANH VU
          </span>
        </a>

        <nav className="hidden items-center gap-7 text-[13px] font-semibold text-slate-600 md:flex">
          <a href="#projects" className="hover:text-[#2563EB] transition-colors">
            {t.projects}
          </a>
          <a href="#proof" className="hover:text-[#2563EB] transition-colors">
            {t.caseStudies}
          </a>
          <a href="#credentials" className="hover:text-[#2563EB] transition-colors">
            {t.credentials}
          </a>
          <a href="#process" className="hover:text-[#2563EB] transition-colors">
            {t.process}
          </a>
          <a href="#contact" className="hover:text-[#2563EB] transition-colors">
            {t.contact}
          </a>
        </nav>

        <div className="flex items-center gap-3">
          {/* Language Switcher */}
          <div className="inline-flex items-center rounded-full border border-slate-200 bg-white p-0.5 text-[11px] font-bold shadow-xs">
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`rounded-full px-2.5 py-1 transition-all cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#2563EB] text-white shadow-xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('vi')}
              className={`rounded-full px-2.5 py-1 transition-all cursor-pointer ${
                lang === 'vi'
                  ? 'bg-[#2563EB] text-white shadow-xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              VI
            </button>
          </div>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-[11px] font-bold tracking-wider text-slate-700 shadow-xs hover:border-[#2563EB]/40 hover:text-[#2563EB] transition-all"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-500" />
            </span>
            {t.status}
          </a>
        </div>
      </div>
    </motion.header>
  );
}
