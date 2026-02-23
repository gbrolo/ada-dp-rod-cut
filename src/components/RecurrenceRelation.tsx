import SectionWrapper from './shared/SectionWrapper';
import { useLanguage } from '../i18n/LanguageContext';

export default function RecurrenceRelation() {
  const { t } = useLanguage();

  return (
    <SectionWrapper
      id="recurrence"
      sectionNumber={t.recSectionNum}
      title={t.recTitle}
      subtitle={t.recSubtitle}
      accent="emerald"
    >
      <div className="space-y-6">
        {/* Main recurrence */}
        <div className="bg-slate-800/50 rounded-xl p-6 border border-emerald-700/30 text-center">
          <p className="text-slate-400 text-sm font-mono mb-4">{t.recFormulaIntro}</p>
          <div className="text-3xl lg:text-4xl font-mono text-emerald-300 my-4">
            r<sub>n</sub> = max<sub className="text-sm">1 ≤ i ≤ n</sub>(p<sub>i</sub> + r<sub>n−i</sub>)
          </div>
          <div className="text-slate-400 text-sm mt-2 font-mono">
            <strong>{t.recFormulaBase}</strong> r<sub>0</sub> = 0 &nbsp;—&nbsp; {t.recFormulaBaseNote}
          </div>
        </div>

        {/* Recipe for understanding */}
        <div className="bg-emerald-900/20 border border-emerald-700/30 rounded-xl p-5">
          <h3 className="text-emerald-300 font-semibold mb-3">{t.recUnderstandTitle}</h3>
          <p className="text-slate-300 text-sm mb-3">{t.recUnderstandText}</p>
          <div className="space-y-2">
            {[t.recRecipeStep1, t.recRecipeStep2, t.recRecipeStep3].map((step, idx) => (
              <div key={idx} className="flex items-start gap-3 bg-slate-900/50 rounded-lg px-4 py-2">
                <span className="text-emerald-400 font-bold flex-shrink-0">{idx + 1}.</span>
                <span className="text-slate-300 text-sm">{step}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Color-coded breakdown */}
        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
          <h3 className="text-lg font-semibold text-slate-200 mb-4">{t.recUnderstandTitle}</h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="bg-emerald-900/20 border border-emerald-700/30 rounded-lg p-4">
              <div className="font-mono text-2xl text-emerald-300 text-center mb-3">p<sub>i</sub></div>
              <p className="text-sm text-slate-300">
                Price of selling the first piece of length <span className="font-mono text-emerald-300">i</span> whole. We commit to not cutting this piece further.
              </p>
            </div>
            <div className="bg-violet-900/20 border border-violet-700/30 rounded-lg p-4">
              <div className="font-mono text-2xl text-violet-300 text-center mb-3">r<sub>n−i</sub></div>
              <p className="text-sm text-slate-300">
                Best possible revenue from the remaining <span className="font-mono text-violet-300">n−i</span> inches. This is solved recursively.
              </p>
            </div>
            <div className="bg-amber-900/20 border border-amber-700/30 rounded-lg p-4">
              <div className="font-mono text-2xl text-amber-300 text-center mb-3">max</div>
              <p className="text-sm text-slate-300">
                We try all first-cut sizes <span className="font-mono text-amber-300">i</span> from 1 to <span className="font-mono text-amber-300">n</span> and pick the best total.
              </p>
            </div>
          </div>
        </div>

        {/* Example trace */}
        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
          <h3 className="text-lg font-semibold text-slate-200 mb-4">{t.recExampleTitle}</h3>
          <div className="space-y-2 font-mono text-sm">
            {[
              { i: 1, note: 'p[1] + r[3] = 1 + 8 = 9' },
              { i: 2, note: 'p[2] + r[2] = 5 + 5 = 10', best: true },
              { i: 3, note: 'p[3] + r[1] = 8 + 1 = 9' },
              { i: 4, note: 'p[4] + r[0] = 9 + 0 = 9' },
            ].map(row => (
              <div
                key={row.i}
                className={`flex items-center justify-between px-4 py-2 rounded-lg ${
                  row.best ? 'bg-emerald-900/30 border border-emerald-700/50' : 'bg-slate-900 border border-slate-800'
                }`}
              >
                <span className="text-slate-400">i = {row.i}:</span>
                <span className={row.best ? 'text-emerald-300 font-bold' : 'text-slate-300'}>{row.note}</span>
                {row.best && <span className="text-emerald-400 text-xs">← maximum</span>}
              </div>
            ))}
            <div className="px-4 py-2 bg-emerald-800/20 border border-emerald-700/40 rounded-lg text-emerald-300 font-bold">
              {t.recExampleMax}
            </div>
          </div>
        </div>

        {/* Why exponential */}
        <div className="bg-red-900/20 border border-red-700/30 rounded-xl p-5">
          <h3 className="text-red-400 font-semibold mb-3">{t.recWhyExpTitle}</h3>
          <p className="text-slate-300 text-sm leading-relaxed mb-4">{t.recWhyExpText1}</p>
          <p className="text-slate-300 text-sm mb-3">{t.recWhyExpText2}</p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-slate-900 rounded-lg p-4 font-mono text-sm">
              <div className="text-slate-400 mb-2">{t.recWhyExpFormula}</div>
              <div className="text-red-300 mt-2">{t.recWhyExpResult}</div>
              <div className="text-slate-500 text-xs mt-2">{t.recWhyExpNote}</div>
            </div>
            <div className="bg-slate-900 rounded-lg p-4 font-mono text-sm flex flex-col justify-center">
              <div className="text-slate-400 mb-2">{t.recDPSolutionTitle}</div>
              <div className="text-emerald-400 text-lg font-bold">O(n²)</div>
              <div className="text-slate-300 text-xs mt-2">{t.recDPSolutionText}</div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
