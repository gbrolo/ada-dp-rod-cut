import React from 'react';

type AccentColor = 'indigo' | 'violet' | 'cyan' | 'emerald' | 'amber' | 'rose';

const accentClasses: Record<AccentColor, { badge: string; title: string; border: string }> = {
  indigo: { badge: 'text-indigo-400 bg-indigo-400/10', title: 'text-indigo-300', border: 'border-indigo-800/50' },
  violet: { badge: 'text-violet-400 bg-violet-400/10', title: 'text-violet-300', border: 'border-violet-800/50' },
  cyan:   { badge: 'text-cyan-400 bg-cyan-400/10',     title: 'text-cyan-300',   border: 'border-cyan-800/50' },
  emerald:{ badge: 'text-emerald-400 bg-emerald-400/10', title: 'text-emerald-300', border: 'border-emerald-800/50' },
  amber:  { badge: 'text-amber-400 bg-amber-400/10',   title: 'text-amber-300',  border: 'border-amber-800/50' },
  rose:   { badge: 'text-rose-400 bg-rose-400/10',     title: 'text-rose-300',   border: 'border-rose-800/50' },
};

type Props = {
  id: string;
  sectionNumber: string;
  title: string;
  subtitle?: string;
  accent?: AccentColor;
  children: React.ReactNode;
};

export default function SectionWrapper({ id, sectionNumber, title, subtitle, accent = 'indigo', children }: Props) {
  const cls = accentClasses[accent];
  return (
    <section id={id} className={`py-16 px-6 lg:px-12 border-t ${cls.border}`}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-mono font-semibold tracking-widest uppercase mb-3 ${cls.badge}`}>
            {sectionNumber}
          </span>
          <h2 className={`text-3xl lg:text-4xl font-bold mb-2 ${cls.title}`}>{title}</h2>
          {subtitle && <p className="text-slate-400 text-lg">{subtitle}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
