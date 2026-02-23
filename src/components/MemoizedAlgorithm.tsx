import { useState, useEffect, useCallback } from 'react';
import SectionWrapper from './shared/SectionWrapper';
import PseudocodeBlock from './shared/PseudocodeBlock';
import TypescriptCode from './shared/TypescriptCode';
import AlgorithmExecutor from './shared/AlgorithmExecutor';
import RecursionTree from './RecursionTree';
import { generateMemoizedSteps, MEMOIZED_PSEUDOCODE_AUX, MEMOIZED_PSEUDOCODE_MAIN, MEMOIZED_TS_CODE } from '../algorithms/memoized';
import type { ExecutionStep } from '../types/algorithm';
import { DEFAULT_PRICES, DEFAULT_N } from '../types/algorithm';
import { useLanguage } from '../i18n/LanguageContext';

export default function MemoizedAlgorithm() {
  const { t, lang } = useLanguage();
  const [currentStep, setCurrentStep] = useState<ExecutionStep | null>(null);
  const [prices, setPrices] = useState([...DEFAULT_PRICES]);
  const [n, setN] = useState(DEFAULT_N);

  useEffect(() => {
    const newSteps = generateMemoizedSteps(prices, n, lang);
    setCurrentStep(newSteps[0] || null);
  }, [prices, n, lang]);

  const stableGenerate = useCallback((p: number[], rod: number) => {
    setPrices(p);
    setN(rod);
    return generateMemoizedSteps(p, rod, lang);
  }, [lang]);

  const handleStepChange = useCallback((step: ExecutionStep) => {
    setCurrentStep(step);
  }, []);

  return (
    <SectionWrapper
      id="memoized"
      sectionNumber={t.memoSectionNum}
      title={t.memoTitle}
      subtitle={t.memoSubtitle}
      accent="indigo"
    >
      <div className="space-y-6">
        {/* The Big Idea */}
        <div className="bg-indigo-900/20 border border-indigo-700/30 rounded-xl p-5">
          <h3 className="text-indigo-300 font-semibold mb-3">{t.memoBigIdeaTitle}</h3>
          <p className="text-slate-300 text-sm leading-relaxed">{t.memoBigIdeaText1}</p>
          <div className="mt-3 space-y-2">
            <div className="flex items-start gap-2 bg-slate-900/50 rounded-lg px-3 py-2">
              <span className="flex-shrink-0">📖</span>
              <span className="text-slate-300 text-sm">{t.memoBigIdeaRule1}</span>
            </div>
            <div className="flex items-start gap-2 bg-slate-900/50 rounded-lg px-3 py-2">
              <span className="flex-shrink-0">📝</span>
              <span className="text-slate-300 text-sm">{t.memoBigIdeaRule2}</span>
            </div>
          </div>
          <p className="text-slate-300 text-sm leading-relaxed mt-3">{t.memoBigIdeaText2}</p>
        </div>

        {/* Sentinel value */}
        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
          <h4 className="text-indigo-300 font-semibold mb-2">{t.memoSentinelTitle}</h4>
          <p className="text-slate-300 text-sm">{t.memoSentinelText}</p>
        </div>

        {/* Pseudocode side by side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <PseudocodeBlock
            title="MEMOIZED-CUT-ROD(p, n)  — outer wrapper"
            lines={MEMOIZED_PSEUDOCODE_MAIN}
          />
          <PseudocodeBlock
            title="MEMOIZED-CUT-ROD-AUX(p, n, r)  — recursive core"
            lines={MEMOIZED_PSEUDOCODE_AUX}
            activeLine={currentStep?.activeLine}
          />
        </div>

        {/* TypeScript code */}
        <TypescriptCode code={MEMOIZED_TS_CODE} title="TypeScript Implementation" />

        {/* Recursion Tree visualization */}
        {n === 4 && (
          <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
            <h3 className="text-lg font-semibold text-slate-200 mb-2">{t.memoTreeTitle}</h3>
            <p className="text-slate-400 text-sm mb-4">{t.memoTreeDesc}</p>
            {/* Tree legend */}
            <div className="flex flex-wrap gap-4 mb-4 text-xs">
              {[
                { color: '#fef08a', bg: 'bg-yellow-100/10 border-yellow-300/50', label: t.treeLegendActive },
                { color: '#86efac', bg: 'bg-green-100/10 border-green-300/50', label: t.treeLegendMemoized },
                { color: '#93c5fd', bg: 'bg-blue-100/10 border-blue-300/50', label: t.treeLegendComplete },
                { color: '#1e293b', bg: 'bg-slate-800 border-slate-600', label: t.treeLegendDefault },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full border ${item.bg}`} style={{ backgroundColor: item.color, opacity: 0.8 }} />
                  <span className="text-slate-400">{item.label}</span>
                </div>
              ))}
            </div>
            <RecursionTree
              activeTreeNodes={currentStep?.activeTreeNodes || []}
              memoizedNodes={currentStep?.memoizedNodes || []}
              completeNodes={currentStep?.completeNodes || []}
            />
          </div>
        )}

        {/* Call stack explanation */}
        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
          <h4 className="text-indigo-300 font-semibold mb-2">{t.memoCallStackTitle}</h4>
          <p className="text-slate-300 text-sm">{t.memoCallStackText}</p>
        </div>

        {/* Step-by-step executor */}
        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
          <h3 className="text-lg font-semibold text-slate-200 mb-4">{t.memoExecutorTitle}</h3>
          <AlgorithmExecutor
            title="Memoized Rod Cut"
            pseudocodeLines={MEMOIZED_PSEUDOCODE_AUX}
            pseudocodeTitle="MEMOIZED-CUT-ROD-AUX(p, n, r)"
            generateSteps={stableGenerate}
            showCallStack={true}
            onStepChange={handleStepChange}
          />
        </div>

        {/* Key insights */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
            <h4 className="text-indigo-300 font-semibold text-sm mb-2">{t.memoSentinelTitle}</h4>
            <p className="text-slate-300 text-xs">{t.memoSentinelText}</p>
          </div>
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
            <h4 className="text-indigo-300 font-semibold text-sm mb-2">{t.memoTimeTitle}</h4>
            <p className="text-slate-300 text-xs">{t.memoTimeText}</p>
          </div>
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
            <h4 className="text-indigo-300 font-semibold text-sm mb-2">{t.memoSpaceTitle}</h4>
            <p className="text-slate-300 text-xs">{t.memoSpaceText}</p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
