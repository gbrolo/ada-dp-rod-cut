import { useCallback } from 'react';
import SectionWrapper from './shared/SectionWrapper';
import PseudocodeBlock from './shared/PseudocodeBlock';
import TypescriptCode from './shared/TypescriptCode';
import AlgorithmExecutor from './shared/AlgorithmExecutor';
import { generateBottomUpSteps, BOTTOM_UP_PSEUDOCODE, BOTTOM_UP_TS_CODE } from '../algorithms/bottomUp';
import { useLanguage } from '../i18n/LanguageContext';

export default function BottomUpAlgorithm() {
  const { t, lang } = useLanguage();

  const stableGenerate = useCallback((p: number[], rod: number) => {
    return generateBottomUpSteps(p, rod, lang);
  }, [lang]);

  return (
    <SectionWrapper
      id="bottom-up"
      sectionNumber={t.bottomUpSectionNum}
      title={t.bottomUpTitle}
      subtitle={t.bottomUpSubtitle}
      accent="emerald"
    >
      <div className="space-y-6">
        {/* The Big Idea */}
        <div className="bg-emerald-900/20 border border-emerald-700/30 rounded-xl p-5">
          <h3 className="text-emerald-300 font-semibold mb-3">{t.bottomUpBigIdeaTitle}</h3>
          <p className="text-slate-300 text-sm leading-relaxed mb-3">{t.bottomUpBigIdeaText1}</p>
          <div className="space-y-2">
            {[t.bottomUpBigIdeaStep1, t.bottomUpBigIdeaStep2, t.bottomUpBigIdeaStep3, t.bottomUpBigIdeaStep4].map((step, idx) => (
              <div key={idx} className="flex items-start gap-2 bg-slate-900/50 rounded-lg px-3 py-2">
                <span className="text-emerald-400 font-bold flex-shrink-0 font-mono">{idx + 1}.</span>
                <span className="text-slate-300 text-sm">{step.replace(/^\d+\.\s/, '')}</span>
              </div>
            ))}
          </div>
          <p className="text-slate-300 text-sm mt-3">{t.bottomUpBigIdeaText2}</p>
        </div>

        {/* Understanding the loops */}
        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
          <h4 className="text-emerald-300 font-semibold mb-3">{t.bottomUpLoopTitle}</h4>
          <div className="space-y-2 text-sm">
            {[
              { label: 'j', color: 'text-emerald-400', desc: t.bottomUpOuterLoop },
              { label: 'i', color: 'text-cyan-400', desc: t.bottomUpInnerLoop },
              { label: 'q', color: 'text-amber-400', desc: t.bottomUpQVar },
            ].map(item => (
              <div key={item.label} className="flex items-start gap-3 bg-slate-900/50 rounded-lg px-3 py-2">
                <span className={`font-mono font-bold flex-shrink-0 ${item.color}`}>{item.label} =</span>
                <span className="text-slate-300">{item.desc.replace(/^[jiq]: /, '')}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Loop invariant */}
        <div className="bg-amber-900/20 border border-amber-700/30 rounded-xl p-5">
          <h4 className="text-amber-300 font-semibold mb-2">{t.bottomUpInvariant}</h4>
          <p className="text-slate-300 text-sm">{t.bottomUpInvariantText}</p>
        </div>

        {/* Pseudocode */}
        <PseudocodeBlock
          title="BOTTOM-UP-CUT-ROD(p, n)"
          lines={BOTTOM_UP_PSEUDOCODE}
        />

        {/* TypeScript code */}
        <TypescriptCode code={BOTTOM_UP_TS_CODE} title="TypeScript Implementation" />

        {/* Comparison table */}
        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
          <h4 className="text-slate-200 font-semibold mb-3">{t.bottomUpVsMemoTitle}</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-xs font-mono text-slate-300">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left py-1.5 px-2 text-slate-500">Aspect</th>
                  <th className="text-center py-1.5 px-2 text-indigo-400">Memoized</th>
                  <th className="text-center py-1.5 px-2 text-emerald-400">Bottom-Up</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Direction', 'n → 0', '0 → n'],
                  ['Recursion', 'Yes', 'No'],
                  ['Call stack', 'O(n) depth', 'None'],
                  ['Time', 'O(n²)', 'Θ(n²)'],
                  ['Space', 'O(n)', 'O(n)'],
                ].map(([aspect, mem, bu]) => (
                  <tr key={aspect} className="border-b border-slate-800">
                    <td className="py-1.5 px-2 text-slate-500">{aspect}</td>
                    <td className="py-1.5 px-2 text-center text-indigo-300">{mem}</td>
                    <td className="py-1.5 px-2 text-center text-emerald-300">{bu}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Step-by-step executor */}
        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
          <h3 className="text-lg font-semibold text-slate-200 mb-4">{t.bottomUpExecutorTitle}</h3>
          <AlgorithmExecutor
            title="Bottom-Up Rod Cut"
            pseudocodeLines={BOTTOM_UP_PSEUDOCODE}
            pseudocodeTitle="BOTTOM-UP-CUT-ROD(p, n)"
            generateSteps={stableGenerate}
            showCallStack={false}
          />
        </div>

        {/* Key insights */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
            <h4 className="text-emerald-300 font-semibold text-sm mb-2">{t.bottomUpNoRecursion}</h4>
            <p className="text-slate-300 text-xs">{t.bottomUpNoRecursionText}</p>
          </div>
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
            <h4 className="text-emerald-300 font-semibold text-sm mb-2">{t.bottomUpTimeTitle}</h4>
            <p className="text-slate-300 text-xs">{t.bottomUpTimeText}</p>
          </div>
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
            <h4 className="text-emerald-300 font-semibold text-sm mb-2">{t.bottomUpSpaceTitle}</h4>
            <p className="text-slate-300 text-xs">{t.bottomUpSpaceText}</p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
