import { useState } from 'react';
import SectionWrapper from './shared/SectionWrapper';
import { useLanguage } from '../i18n/LanguageContext';

export default function SimplifiedPerspective() {
  const { t } = useLanguage();
  const [i, setI] = useState(2);
  const n = 4;
  const totalWidth = 480;
  const unitW = totalWidth / n;
  const rodH = 52;

  return (
    <SectionWrapper
      id="simplified"
      sectionNumber={t.simpSectionNum}
      title={t.simpTitle}
      subtitle={t.simpSubtitle}
      accent="cyan"
    >
      <div className="space-y-6">
        {/* Main explanation */}
        <div className="bg-cyan-900/20 border border-cyan-700/30 rounded-xl p-5">
          <p className="text-slate-300 text-sm leading-relaxed">{t.simpMainText1}</p>
          <p className="text-slate-300 text-sm leading-relaxed mt-3">
            {t.simpMainText2} <strong className="text-cyan-300">{t.simpMainHighlight}</strong>{' '}
            {t.simpMainText3}
          </p>
          <p className="text-slate-300 text-sm leading-relaxed mt-3">
            {t.simpMainText4} <strong className="text-cyan-300">{t.simpMainHighlight2}</strong>{' '}
            {t.simpMainText5}
          </p>
        </div>

        {/* Comparison: two vs one subproblem */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-slate-800/50 rounded-xl p-5 border border-red-900/30">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-red-400 text-lg">✗</span>
              <h4 className="font-semibold text-slate-200">{t.simpComparisonOldTitle}</h4>
            </div>
            <p className="text-slate-400 text-sm mb-3">{t.simpComparisonOldDesc}</p>
            <div className="bg-slate-900 rounded-lg p-3 font-mono text-sm text-center">
              <div className="text-slate-300">r<sub>n</sub> = max<sub>0≤i≤n</sub>(r<sub>i</sub> + r<sub>n−i</sub>)</div>
              <div className="text-slate-600 text-xs mt-2">{t.simpComparisonOldNote}</div>
            </div>
          </div>

          <div className="bg-slate-800/50 rounded-xl p-5 border border-cyan-900/30">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-cyan-400 text-lg">✓</span>
              <h4 className="font-semibold text-slate-200">{t.simpComparisonNewTitle}</h4>
            </div>
            <p className="text-slate-400 text-sm mb-3">{t.simpComparisonNewDesc}</p>
            <div className="bg-slate-900 rounded-lg p-3 font-mono text-sm text-center">
              <div className="text-slate-300">r<sub>n</sub> = max<sub>1≤i≤n</sub>(p<sub>i</sub> + r<sub>n−i</sub>)</div>
              <div className="text-slate-600 text-xs mt-2">{t.simpComparisonNewNote}</div>
            </div>
          </div>
        </div>

        {/* Why i starts at 1 */}
        <div className="bg-amber-900/20 border border-amber-700/30 rounded-xl p-5">
          <h4 className="text-amber-300 font-semibold mb-2">{t.simpWhyRangeTitle}</h4>
          <p className="text-slate-300 text-sm leading-relaxed">{t.simpWhyRangeText}</p>
        </div>

        {/* Why p[i] not r[i] */}
        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
          <h4 className="text-slate-200 font-semibold mb-2">{t.simpWhyPTitle}</h4>
          <p className="text-slate-300 text-sm leading-relaxed">{t.simpWhyPText}</p>
        </div>

        {/* Interactive diagram */}
        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-200">{t.simpInteractiveTitle}</h3>
            <label className="flex items-center gap-2 text-sm text-slate-400">
              <span className="font-mono">{t.simpTakePiece}</span>
              <select
                value={i}
                onChange={e => setI(Number(e.target.value))}
                className="bg-slate-700 border border-slate-600 text-slate-200 text-sm rounded px-2 py-1"
              >
                {[1, 2, 3, 4].map(v => <option key={v} value={v}>{v}</option>)}
              </select>
            </label>
          </div>

          <div className="overflow-x-auto">
            <svg width={totalWidth + 60} height={rodH + 100} className="overflow-visible">
              {/* Left piece — FINAL, sold directly for p[i] */}
              <rect x={0} y={10} width={i * unitW - 2} height={rodH}
                fill="#0e7490" fillOpacity={0.4} stroke="#06b6d4" strokeWidth="2" rx="3" />
              <text x={i * unitW / 2} y={10 + rodH / 2 - 8} textAnchor="middle"
                dominantBaseline="central" fill="#67e8f9" fontSize="12" fontFamily="monospace" fontWeight="bold">
                {t.simpSoldLabel}
              </text>
              <text x={i * unitW / 2} y={10 + rodH / 2 + 10} textAnchor="middle"
                dominantBaseline="central" fill="#a5f3fc" fontSize="11" fontFamily="monospace">
                p[{i}]
              </text>

              {/* Right piece — sub-rod to recurse on */}
              {n - i > 0 && (
                <>
                  <rect x={i * unitW + 2} y={10} width={(n - i) * unitW - 2} height={rodH}
                    fill="#7c3aed" fillOpacity={0.3} stroke="#7c3aed" strokeWidth="2" rx="3" />
                  <text x={i * unitW + 2 + (n - i) * unitW / 2} y={10 + rodH / 2 - 8} textAnchor="middle"
                    dominantBaseline="central" fill="#c4b5fd" fontSize="12" fontFamily="monospace" fontWeight="bold">
                    {t.simpRecurseLabel}
                  </text>
                  <text x={i * unitW + 2 + (n - i) * unitW / 2} y={10 + rodH / 2 + 10} textAnchor="middle"
                    dominantBaseline="central" fill="#ddd6fe" fontSize="11" fontFamily="monospace">
                    r[{n - i}]
                  </text>
                </>
              )}

              {/* Cut line */}
              <line x1={i * unitW} y1={0} x2={i * unitW} y2={rodH + 20}
                stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="5 3" />

              {/* Revenue labels */}
              <text x={i * unitW / 2} y={rodH + 45} textAnchor="middle"
                fill="#67e8f9" fontSize="12" fontFamily="monospace">
                +p[{i}]
              </text>
              {n - i > 0 && (
                <text x={i * unitW + 2 + (n - i) * unitW / 2} y={rodH + 45} textAnchor="middle"
                  fill="#a78bfa" fontSize="12" fontFamily="monospace">
                  +r[{n - i}]
                </text>
              )}
            </svg>
          </div>

          <div className="mt-4 bg-slate-900 rounded-lg p-4 border border-slate-700 font-mono text-sm">
            <div className="text-slate-400">{t.simpRevenueFormula}</div>
            <div className="text-lg mt-1 text-slate-200">
              p[{i}] + r[{n - i}]
            </div>
            <div className="text-slate-500 text-xs mt-2">
              {t.simpTryAll.replace('{n}', String(n)).replace('{n}', String(n))}
            </div>
          </div>
        </div>

        {/* Equivalence */}
        <div className="bg-cyan-900/20 border border-cyan-700/30 rounded-xl p-4">
          <p className="text-cyan-300 text-sm font-semibold">{t.simpEquivalenceTitle}</p>
          <p className="text-slate-300 text-sm mt-1">{t.simpEquivalenceText}</p>
        </div>
      </div>
    </SectionWrapper>
  );
}
