import { useState, useEffect } from 'react';
import Introduction from './components/Introduction';
import OptimalSubstructure from './components/OptimalSubstructure';
import SimplifiedPerspective from './components/SimplifiedPerspective';
import RecurrenceRelation from './components/RecurrenceRelation';
import RecursionTreeSection from './components/RecursionTreeSection';
import SubproblemGraphSection from './components/SubproblemGraphSection';
import MemoizedAlgorithm from './components/MemoizedAlgorithm';
import BottomUpAlgorithm from './components/BottomUpAlgorithm';
import ExtendedAlgorithm from './components/ExtendedAlgorithm';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';

const SECTION_IDS = [
  { id: 'intro',                number: '01', labelKey: 'sectionIntro' as const },
  { id: 'optimal-substructure', number: '02', labelKey: 'sectionOptimalSubstructure' as const },
  { id: 'simplified',           number: '03', labelKey: 'sectionSimplified' as const },
  { id: 'recurrence',           number: '04', labelKey: 'sectionRecurrence' as const },
  { id: 'recursion-tree',       number: '05', labelKey: 'sectionRecursionTree' as const },
  { id: 'subproblem-graph',     number: '06', labelKey: 'sectionSubproblemGraph' as const },
  { id: 'memoized',             number: '07', labelKey: 'sectionMemoized' as const },
  { id: 'bottom-up',            number: '08', labelKey: 'sectionBottomUp' as const },
  { id: 'extended',             number: '09', labelKey: 'sectionExtended' as const },
];

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function AppInner() {
  const { lang, setLang, t } = useLanguage();
  const [activeSection, setActiveSection] = useState('intro');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: '-20% 0px -70% 0px', threshold: 0 }
    );
    SECTION_IDS.forEach(s => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-sm border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-sm font-bold">DP</div>
            <div>
              <h1 className="text-sm font-bold text-slate-100">{t.appTitle}</h1>
              <p className="text-xs text-slate-500">{t.appSubtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Language toggle */}
            <div className="flex items-center bg-slate-800 rounded-full p-0.5 border border-slate-700">
              <button
                onClick={() => setLang('en')}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                  lang === 'en'
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang('es')}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                  lang === 'es'
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                ES
              </button>
            </div>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-slate-200"
            >
              {sidebarOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto flex">
        {/* Sidebar */}
        <aside className={`
          fixed lg:sticky top-[53px] h-[calc(100vh-53px)] lg:h-auto
          w-64 bg-slate-950 border-r border-slate-800 overflow-y-auto
          transition-transform duration-200 ease-in-out z-40
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          lg:flex flex-col gap-0.5 p-4 flex-shrink-0
        `}>
          <p className="text-xs font-semibold text-slate-600 uppercase tracking-widest mb-3 px-2">{t.contentsLabel}</p>
          {SECTION_IDS.map(section => (
            <button
              key={section.id}
              onClick={() => {
                scrollToSection(section.id);
                setSidebarOpen(false);
              }}
              className={`sidebar-link text-left flex items-center gap-3 ${activeSection === section.id ? 'active' : ''}`}
            >
              <span className="font-mono text-xs text-slate-600 flex-shrink-0 w-6">{section.number}</span>
              <span>{t[section.labelKey]}</span>
            </button>
          ))}

          <div className="mt-6 px-3 pt-4 border-t border-slate-800">
            <p className="text-xs text-slate-600">{t.adaLabel}</p>
            <p className="text-xs text-slate-700 mt-1">{t.basedOn}</p>
          </div>
        </aside>

        {/* Mobile overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main content */}
        <main className="flex-1 min-w-0">
          <Introduction />
          <OptimalSubstructure />
          <SimplifiedPerspective />
          <RecurrenceRelation />
          <RecursionTreeSection />
          <SubproblemGraphSection />
          <MemoizedAlgorithm />
          <BottomUpAlgorithm />
          <ExtendedAlgorithm />

          {/* Footer */}
          <footer className="border-t border-slate-800 py-8 px-6 text-center">
            <p className="text-slate-600 text-sm">{t.footerTitle}</p>
            <p className="text-slate-700 text-xs mt-1">{t.footerSub}</p>
          </footer>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppInner />
    </LanguageProvider>
  );
}
