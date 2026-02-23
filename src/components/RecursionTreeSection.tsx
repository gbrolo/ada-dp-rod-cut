import SectionWrapper from './shared/SectionWrapper';
import RecursionTree from './RecursionTree';
import { useLanguage } from '../i18n/LanguageContext';

export default function RecursionTreeSection() {
  const { t } = useLanguage();

  return (
    <SectionWrapper
      id="recursion-tree"
      sectionNumber={t.recTreeSectionNum}
      title={t.recTreeTitle}
      subtitle={t.recTreeSubtitle}
      accent="amber"
    >
      <div className="space-y-6">
        {/* Introduction */}
        <div className="bg-amber-900/20 border border-amber-700/30 rounded-xl p-5">
          <h3 className="text-amber-300 font-semibold mb-2">{t.recTreeIntroTitle}</h3>
          <p className="text-slate-300 text-sm leading-relaxed mb-3">{t.recTreeIntroText1}</p>
          <div className="space-y-2">
            {[t.recTreeAnnotation1, t.recTreeAnnotation2, t.recTreeAnnotation3].map((ann, idx) => (
              <div key={idx} className="flex items-start gap-2 bg-slate-900/50 rounded-lg px-3 py-2">
                <span className="text-red-400 flex-shrink-0">⚠</span>
                <span className="text-slate-300 text-sm">{ann}</span>
              </div>
            ))}
          </div>
          <p className="text-amber-200 text-xs mt-3 font-mono">{t.recTreeStats}</p>
        </div>

        {/* The tree */}
        <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
          <RecursionTree />
          <p className="text-slate-500 text-xs mt-4 text-center">{t.treeNote}</p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: t.recTreeNodeCount, value: '15', sub: t.recTreeNodeCountSub },
            { label: t.recTreeR0, value: '8×', sub: t.recTreeR0Sub },
            { label: t.recTreeR1, value: '4×', sub: t.recTreeR1Sub },
            { label: t.recTreeR2, value: '3×', sub: t.recTreeR2Sub },
          ].map(stat => (
            <div key={stat.label} className="bg-slate-800/50 rounded-xl p-4 border border-slate-700 text-center">
              <div className="text-2xl font-bold text-amber-300 font-mono">{stat.value}</div>
              <div className="text-xs text-slate-400 mt-1">{stat.label}</div>
              <div className="text-xs text-slate-600">{stat.sub}</div>
            </div>
          ))}
        </div>

        {/* DP insight */}
        <div className="bg-emerald-900/20 border border-emerald-700/30 rounded-xl p-5">
          <h3 className="text-emerald-300 font-semibold mb-2">{t.recTreeDPTitle}</h3>
          <p className="text-slate-300 text-sm leading-relaxed">{t.recTreeDPText}</p>
        </div>
      </div>
    </SectionWrapper>
  );
}
