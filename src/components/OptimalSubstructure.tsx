import { useState } from 'react';
import SectionWrapper from './shared/SectionWrapper';
import { useLanguage } from '../i18n/LanguageContext';

export default function OptimalSubstructure() {
  const { t } = useLanguage();
  const [cutPos, setCutPos] = useState(2);
  const n = 4;
  const totalWidth = 480;
  const unitW = totalWidth / n;
  const rodH = 50;

  return (
    <SectionWrapper
      id="optimal-substructure"
      sectionNumber={t.optSubSectionNum}
      title={t.optSubTitle}
      subtitle={t.optSubSubtitle}
      accent="violet"
    >
      <div className="space-y-6">
        {/* Key insight box */}
        <div className="bg-violet-900/20 border border-violet-700/30 rounded-xl p-5">
          <h3 className="text-violet-300 font-semibold mb-2">{t.optSubMainBox}</h3>
          <p className="text-slate-300 text-sm leading-relaxed">
            {t.optSubMainText1}
          </p>
          <p className="text-slate-300 text-sm leading-relaxed mt-3">
            {t.optSubMainText2}{' '}
            <strong className="text-violet-300">{t.optSubMainHighlight}</strong>{' '}
            {t.optSubMainText3}
          </p>
        </div>

        {/* Interactive rod diagram */}
        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-200">{t.optSubInteractiveTitle}</h3>
            <label className="flex items-center gap-2 text-sm text-slate-400">
              <span className="font-mono">{t.optSubCutAt}</span>
              <select
                value={cutPos}
                onChange={e => setCutPos(Number(e.target.value))}
                className="bg-slate-700 border border-slate-600 text-slate-200 text-sm rounded px-2 py-1 focus:outline-none focus:border-violet-500"
              >
                {[1, 2, 3].map(v => <option key={v} value={v}>{v}</option>)}
              </select>
            </label>
          </div>

          <div className="overflow-x-auto">
            <svg width={totalWidth + 60} height={rodH + 120} className="overflow-visible">
              {/* Left sub-rod */}
              <rect x={0} y={10} width={cutPos * unitW - 2} height={rodH}
                fill="#7c3aed" fillOpacity={0.3} stroke="#7c3aed" strokeWidth="1.5" rx="3" />
              <text x={cutPos * unitW / 2} y={10 + rodH / 2} textAnchor="middle"
                dominantBaseline="central" fill="#a78bfa" fontSize="13" fontFamily="monospace" fontWeight="bold">
                length {cutPos}
              </text>

              {/* Right sub-rod */}
              <rect x={cutPos * unitW + 2} y={10} width={(n - cutPos) * unitW - 2} height={rodH}
                fill="#0e7490" fillOpacity={0.3} stroke="#06b6d4" strokeWidth="1.5" rx="3" />
              <text x={cutPos * unitW + 2 + (n - cutPos) * unitW / 2} y={10 + rodH / 2} textAnchor="middle"
                dominantBaseline="central" fill="#67e8f9" fontSize="13" fontFamily="monospace" fontWeight="bold">
                length {n - cutPos}
              </text>

              {/* Cut line */}
              <line x1={cutPos * unitW} y1={0} x2={cutPos * unitW} y2={rodH + 20}
                stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="6 3" />
              <text x={cutPos * unitW} y={rodH + 36} textAnchor="middle"
                fill="#fbbf24" fontSize="12" fontFamily="monospace">
                cut at i={cutPos}
              </text>

              {/* Labels below */}
              <text x={cutPos * unitW / 2} y={rodH + 70} textAnchor="middle"
                fill="#a78bfa" fontSize="11" fontFamily="monospace">
                p[{cutPos}] or r[{cutPos}]
              </text>
              <text x={cutPos * unitW + 2 + (n - cutPos) * unitW / 2} y={rodH + 70} textAnchor="middle"
                fill="#67e8f9" fontSize="11" fontFamily="monospace">
                r[{n - cutPos}]
              </text>
            </svg>
          </div>

          <div className="mt-4 bg-slate-900 rounded-lg p-4 border border-slate-700">
            <p className="text-slate-400 text-sm font-mono">
              {t.optSubCutAt} <span className="text-amber-300">i = {cutPos}</span>:
            </p>
            <div className="mt-2 text-sm font-mono space-y-2">
              <div className="flex items-start gap-2">
                <span className="text-violet-400 flex-shrink-0">•</span>
                <div>
                  <span className="text-violet-300">{t.optSubLeftPiece} {cutPos}:</span>{' '}
                  <span className="text-slate-300">{t.optSubLeftInfo.replace('{i}', String(cutPos))}</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-cyan-400 flex-shrink-0">•</span>
                <div>
                  <span className="text-cyan-300">{t.optSubRightPiece} {n - cutPos}:</span>{' '}
                  <span className="text-slate-300">{t.optSubRightInfo.replace('{n}', String(n - cutPos))}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Two subproblems formula + why it works */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
            <h4 className="font-semibold text-slate-200 mb-3">{t.optSubFormulaSectionTitle}</h4>
            <p className="text-slate-400 text-xs mb-3">{t.optSubFormulaNote}</p>
            <div className="bg-slate-900 rounded-lg p-4 text-center">
              <p className="font-mono text-lg text-slate-200">r<sub>n</sub> = max</p>
              <p className="font-mono text-sm text-slate-400 mt-1">
                (no cuts: p[n],<br/>
                i=1: p[1] + r[n−1],<br/>
                i=2: p[2] + r[n−2],<br/>
                ...)
              </p>
            </div>
          </div>
          <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
            <h4 className="font-semibold text-slate-200 mb-3">{t.optSubWhyTitle}</h4>
            <p className="text-slate-300 text-sm leading-relaxed">{t.optSubWhyText}</p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
