import { useState } from 'react';
import { DEFAULT_PRICES, DEFAULT_N } from '../types/algorithm';
import SectionWrapper from './shared/SectionWrapper';
import { useLanguage } from '../i18n/LanguageContext';

type Props = {
  onConfigChange?: (prices: number[], n: number) => void;
};

export default function Introduction({ onConfigChange }: Props) {
  const { t } = useLanguage();
  const [prices, setPrices] = useState([...DEFAULT_PRICES]);
  const [n, setN] = useState(DEFAULT_N);

  const handlePriceChange = (i: number, val: number) => {
    const newP = [...prices];
    newP[i] = val;
    setPrices(newP);
    onConfigChange?.(newP, n);
  };

  const handleNChange = (newN: number) => {
    setN(newN);
    onConfigChange?.(prices, newN);
  };

  const totalWidth = 560;
  const unitW = totalWidth / n;
  const rodHeight = 48;

  const segmentColors = [
    '#818cf8', '#a78bfa', '#c084fc', '#e879f9', '#fb7185',
    '#fb923c', '#fbbf24', '#a3e635', '#34d399', '#22d3ee',
  ];

  return (
    <SectionWrapper
      id="intro"
      sectionNumber={t.introSectionNum}
      title={t.introTitle}
      subtitle={t.introSubtitle}
      accent="indigo"
    >
      {/* Real-world analogy */}
      <div className="bg-indigo-900/20 border border-indigo-700/30 rounded-xl p-5 mb-6">
        <h3 className="text-indigo-300 font-semibold mb-2">{t.introAnalogy}</h3>
        <p className="text-slate-300 text-sm leading-relaxed">{t.introAnalogyText}</p>
      </div>

      {/* Problem statement + price table */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="space-y-4">
          <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
            <h3 className="text-lg font-semibold text-slate-200 mb-3">{t.introProblemStatement}</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              {t.introProblemText} <span className="font-mono text-indigo-300 font-bold">n</span>{' '}
              {t.introProblemText2} <span className="font-mono text-indigo-300">p[i]</span>{' '}
              {t.introProblemText3} <span className="font-mono text-indigo-300">i</span>{' '}
              {t.introProblemText4}{' '}
              <span className="font-mono text-indigo-300 font-bold">r<sub>n</sub></span>{' '}
              {t.introProblemText5}
            </p>
            <div className="mt-4 p-3 bg-slate-900 rounded-lg border border-slate-700 font-mono text-sm text-slate-300">
              <div>{t.introFormulaGiven}: n, p[1..n]</div>
              <div className="mt-1">{t.introFormulaFind}: max r<sub>n</sub></div>
              <div className="mt-1 text-slate-500">{t.introFormulaNoCuts}</div>
            </div>
          </div>

          <div className="bg-amber-900/20 border border-amber-700/30 rounded-xl p-5">
            <h3 className="text-lg font-semibold text-amber-300 mb-2">{t.introWhyHard}</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              {t.introWhyHardText} <span className="font-mono text-indigo-300 font-bold">n</span>{' '}
              {t.introWhyHardText2}{' '}
              <span className="font-mono text-amber-300 font-bold">2<sup>n-1</sup></span>{' '}
              {t.introWhyHardText3}
            </p>
          </div>
        </div>

        {/* Price table */}
        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-200">{t.introPriceTable}</h3>
            <label className="flex items-center gap-2 text-sm text-slate-400">
              <span className="font-mono">{t.introRodLength}</span>
              <select
                value={n}
                onChange={e => handleNChange(Number(e.target.value))}
                className="bg-slate-700 border border-slate-600 text-slate-200 text-sm rounded px-2 py-1 focus:outline-none focus:border-indigo-500"
              >
                {[2,3,4,5,6,7,8,9,10].map(v => <option key={v} value={v}>{v}</option>)}
              </select>
            </label>
          </div>
          <div className="overflow-x-auto">
            <table className="border-collapse text-sm font-mono w-full">
              <thead>
                <tr className="border-b border-slate-700">
                  <td className="py-2 pr-3 text-slate-500 text-right">{t.execLengthI}</td>
                  {Array.from({ length: n }, (_, i) => i + 1).map(i => (
                    <td key={i} className="px-2 py-2 text-center text-slate-400">{i}</td>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="py-2 pr-3 text-slate-500 text-right">{t.execPriceP}</td>
                  {Array.from({ length: n }, (_, i) => i + 1).map(i => (
                    <td key={i} className="px-1 py-2 text-center">
                      <input
                        type="number"
                        min="0"
                        max="99"
                        value={prices[i] ?? ''}
                        onChange={e => handlePriceChange(i, Number(e.target.value))}
                        className="w-12 bg-slate-700 border border-slate-600 text-slate-200 text-center text-sm rounded px-1 py-1 focus:outline-none focus:border-indigo-500"
                      />
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-3">{t.introPriceTableNote}</p>
        </div>
      </div>

      {/* Rod visualization */}
      <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700 mb-6">
        <h3 className="text-lg font-semibold text-slate-200 mb-4">{t.introRodVisualization} {n})</h3>
        <div className="overflow-x-auto">
          <svg width={Math.max(totalWidth, n * 60)} height={rodHeight + 40} className="min-w-full">
            {Array.from({ length: n }, (_, idx) => {
              const i = idx + 1;
              const color = segmentColors[idx % segmentColors.length];
              return (
                <g key={i}>
                  <rect x={idx * unitW} y={0} width={unitW - 1} height={rodHeight}
                    fill={color} fillOpacity={0.3} stroke={color} strokeWidth="1.5" rx="2" />
                  <text x={idx * unitW + unitW / 2} y={rodHeight / 2}
                    textAnchor="middle" dominantBaseline="central"
                    fill={color} fontSize="13" fontFamily="monospace" fontWeight="bold">
                    ${prices[i] ?? '?'}
                  </text>
                  <text x={idx * unitW + unitW / 2} y={rodHeight + 16}
                    textAnchor="middle" fill="#64748b" fontSize="11" fontFamily="monospace">
                    {i}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
        <p className="text-xs text-slate-500 mt-2">{t.introRodNote}</p>
      </div>

      {/* Quick example */}
      <div className="bg-indigo-900/20 border border-indigo-700/30 rounded-xl p-5">
        <h3 className="text-indigo-300 font-semibold mb-2">{t.introExample} {n}</h3>
        <p className="text-slate-300 text-sm leading-relaxed">
          {t.introExampleText1}{' '}
          <span className="font-mono text-amber-300 font-bold">${prices[n] ?? '?'}</span>.{' '}
          {t.introExampleText2}{' '}
          <span className="font-mono text-emerald-300 font-bold">
            2 × ${prices[2] ?? '?'} = ${((prices[2] ?? 0) * 2)}
          </span>.{' '}
          {t.introExampleText3}
        </p>
      </div>
    </SectionWrapper>
  );
}
