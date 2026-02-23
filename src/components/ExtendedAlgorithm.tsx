import { useCallback } from 'react';
import SectionWrapper from './shared/SectionWrapper';
import PseudocodeBlock from './shared/PseudocodeBlock';
import TypescriptCode from './shared/TypescriptCode';
import AlgorithmExecutor from './shared/AlgorithmExecutor';
import {
  generateExtendedSteps,
  generatePrintSteps,
  EXTENDED_PSEUDOCODE,
  PRINT_PSEUDOCODE,
  EXTENDED_BOTTOM_UP_TS_CODE,
} from '../algorithms/extended';
import { useLanguage } from '../i18n/LanguageContext';

export default function ExtendedAlgorithm() {
  const { t, lang } = useLanguage();

  const stableGenerate = useCallback((p: number[], rod: number) => {
    return generateExtendedSteps(p, rod, lang);
  }, [lang]);

  const stablePrintGenerate = useCallback((p: number[], rod: number) => {
    return generatePrintSteps(p, rod, lang);
  }, [lang]);

  return (
    <SectionWrapper
      id="extended"
      sectionNumber={t.extSectionNum}
      title={t.extTitle}
      subtitle={t.extSubtitle}
      accent="rose"
    >
      <div className="space-y-6">
        {/* The Big Idea */}
        <div className="bg-rose-900/20 border border-rose-700/30 rounded-xl p-5">
          <h3 className="text-rose-300 font-semibold mb-3">{t.extBigIdeaTitle}</h3>
          <p className="text-slate-300 text-sm leading-relaxed">{t.extBigIdeaText1}</p>
          <div className="mt-3 bg-slate-900/50 rounded-lg px-4 py-3 font-mono text-sm">
            <span className="text-rose-300">{t.extBigIdeaS}</span>
          </div>
          <p className="text-slate-300 text-sm leading-relaxed mt-3">{t.extBigIdeaText2}</p>
        </div>

        {/* Key difference */}
        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
          <h3 className="text-slate-200 font-semibold mb-4">{t.extDiffTitle}</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 font-mono text-sm">
            <div>
              <p className="text-slate-500 mb-2">{t.extDiffBefore}</p>
              <div className="bg-slate-900 rounded-lg p-3 text-slate-400">
                <div>q = max(q, p[i] + r[j-i])</div>
              </div>
            </div>
            <div>
              <p className="text-slate-500 mb-2">{t.extDiffAfter}</p>
              <div className="bg-slate-900 rounded-lg p-3 text-slate-300">
                <div><span className="text-rose-400">if</span> p[i] + r[j-i] &gt; q</div>
                <div className="pl-4">q = p[i] + r[j-i]</div>
                <div className="pl-4"><span className="text-emerald-400">s[j] = i</span>  <span className="text-slate-600">← store the cut!</span></div>
              </div>
            </div>
          </div>
        </div>

        {/* How PRINT works */}
        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
          <h3 className="text-slate-200 font-semibold mb-3">{t.extPrintTitle}</h3>
          <p className="text-slate-300 text-sm mb-3">{t.extPrintText}</p>
          <div className="bg-slate-900 rounded-lg p-4 border border-slate-700 font-mono text-sm space-y-1">
            <div className="text-slate-400">For n=4:</div>
            <div className="text-slate-300">n=4: print s[4]=<span className="text-emerald-400">2</span>, n = 4−2 = 2</div>
            <div className="text-slate-300">n=2: print s[2]=<span className="text-emerald-400">2</span>, n = 2−2 = 0</div>
            <div className="text-slate-300">n=0: stop</div>
            <div className="text-emerald-400 font-bold mt-2">{t.extPrintExample}</div>
          </div>
        </div>

        {/* Both pseudocodes side by side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <PseudocodeBlock
            title="EXTENDED-BOTTOM-UP-CUT-ROD(p, n)"
            lines={EXTENDED_PSEUDOCODE}
          />
          <PseudocodeBlock
            title="PRINT-CUT-ROD-SOLUTION(p, n)"
            lines={PRINT_PSEUDOCODE}
          />
        </div>

        {/* TypeScript code */}
        <TypescriptCode code={EXTENDED_BOTTOM_UP_TS_CODE} title="TypeScript Implementation" />

        {/* Step-by-step executor */}
        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
          <h3 className="text-lg font-semibold text-slate-200 mb-4">{t.extExecutorTitle}</h3>
          <AlgorithmExecutor
            title="Extended Bottom-Up Rod Cut"
            pseudocodeLines={EXTENDED_PSEUDOCODE}
            pseudocodeTitle="EXTENDED-BOTTOM-UP-CUT-ROD(p, n)"
            generateSteps={stableGenerate}
            showCallStack={false}
            showSTable={true}
            extraPseudocode={{ lines: PRINT_PSEUDOCODE, title: 'PRINT-CUT-ROD-SOLUTION(p, n)' }}
            extraGenerateSteps={stablePrintGenerate}
          />
        </div>

        {/* Summary comparison */}
        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
          <h3 className="text-slate-200 font-semibold mb-4">{t.extComparisonTitle}</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm font-mono">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left py-2 px-3 text-slate-500">Algorithm</th>
                  <th className="text-center py-2 px-3 text-slate-500">Time</th>
                  <th className="text-center py-2 px-3 text-slate-500">Space</th>
                  <th className="text-center py-2 px-3 text-slate-500">Recursion</th>
                  <th className="text-center py-2 px-3 text-slate-500">Value?</th>
                  <th className="text-center py-2 px-3 text-slate-500">Cuts?</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: 'Naive recursive', time: 'O(2ⁿ)', space: 'O(n)', rec: 'Yes', val: '✓', cuts: '✗', color: 'text-red-400' },
                  { name: 'Memoized', time: 'O(n²)', space: 'O(n)', rec: 'Yes', val: '✓', cuts: '✗', color: 'text-indigo-400' },
                  { name: 'Bottom-Up', time: 'O(n²)', space: 'O(n)', rec: 'No', val: '✓', cuts: '✗', color: 'text-emerald-400' },
                  { name: 'Extended Bottom-Up', time: 'O(n²)', space: 'O(n)', rec: 'No', val: '✓', cuts: '✓', color: 'text-rose-400' },
                ].map(row => (
                  <tr key={row.name} className="border-b border-slate-800">
                    <td className={`py-2 px-3 ${row.color}`}>{row.name}</td>
                    <td className="py-2 px-3 text-center text-slate-300">{row.time}</td>
                    <td className="py-2 px-3 text-center text-slate-300">{row.space}</td>
                    <td className="py-2 px-3 text-center text-slate-300">{row.rec}</td>
                    <td className="py-2 px-3 text-center text-emerald-400">{row.val}</td>
                    <td className={`py-2 px-3 text-center ${row.cuts === '✓' ? 'text-emerald-400' : 'text-slate-600'}`}>{row.cuts}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
