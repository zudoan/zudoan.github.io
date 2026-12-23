import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SelectedProjects } from './components/SelectedProjects';
import { ProofDeck } from './components/ProofDeck';
import { CredentialsAndProcess } from './components/CredentialsAndProcess';
import { ContactFooter } from './components/ContactFooter';
import type { Lang } from './data/portfolioData';

export function App() {
  const [lang, setLang] = useState<Lang>('vi');
  const [activeProjectId, setActiveProjectId] = useState<string>('vietirr-rag');

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Navbar lang={lang} onToggleLang={setLang} />
      <main>
        <Hero lang={lang} />
        <SelectedProjects
          lang={lang}
          activeProjectId={activeProjectId}
          onSelectProject={setActiveProjectId}
        />
        <ProofDeck
          lang={lang}
          activeProjectId={activeProjectId}
          onSelectProject={setActiveProjectId}
        />
        <CredentialsAndProcess lang={lang} />
      </main>
      <ContactFooter lang={lang} />
    </div>
  );
}

export default App;
