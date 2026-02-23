import SectionWrapper from './shared/SectionWrapper';
import SubproblemGraph from './SubproblemGraph';
import { useLanguage } from '../i18n/LanguageContext';

export default function SubproblemGraphSection() {
  const { t } = useLanguage();

  return (
    <SectionWrapper
      id="subproblem-graph"
      sectionNumber={t.subgraphSectionNum}
      title={t.subgraphTitle}
      subtitle={t.subgraphSubtitle}
      accent="violet"
    >
      <div className="space-y-6">
        {/* Intro */}
        <div className="bg-violet-900/20 border border-violet-700/30 rounded-xl p-5">
          <p className="text-slate-300 text-sm leading-relaxed">{t.subgraphIntro}</p>
          <p className="text-slate-300 text-sm leading-relaxed mt-3">{t.subgraphArrowMeaning}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            {/* Bottom-up insight */}
            <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
              <h3 className="text-slate-200 font-semibold mb-3">{t.subgraphInsightTitle}</h3>
              <p className="text-slate-300 text-sm leading-relaxed">{t.subgraphInsightText}</p>
            </div>

            {/* Complexity comparison */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-800/50 rounded-lg p-4 border border-red-900/30 text-center">
                <div className="text-2xl font-bold text-red-400 font-mono">O(2ⁿ)</div>
                <div className="text-xs text-slate-400 mt-1">{t.subgraphNaive}</div>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-4 border border-emerald-900/30 text-center">
                <div className="text-2xl font-bold text-emerald-400 font-mono">O(n²)</div>
                <div className="text-xs text-slate-400 mt-1">{t.subgraphDP}</div>
              </div>
            </div>
          </div>

          {/* Graph visualization */}
          <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
            <h3 className="text-slate-200 font-semibold mb-4">Subproblem Graph (n=4)</h3>
            <SubproblemGraph />
          </div>
        </div>

        {/* What the graph tells us */}
        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
          <h3 className="text-slate-200 font-semibold mb-3">{t.subgraphInsight2Title}</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-sm text-slate-300">
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <span className="text-violet-400 mt-0.5 flex-shrink-0">→</span>
                <span>{t.subgraphEdgeNote1.replace('{n}', '4').replace('{n1}', '3')}</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-violet-400 mt-0.5 flex-shrink-0">→</span>
                <span>{t.subgraphEdgeNote2}</span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <span className="text-violet-400 mt-0.5 flex-shrink-0">→</span>
                <span>{t.subgraphEdgeNote3}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
