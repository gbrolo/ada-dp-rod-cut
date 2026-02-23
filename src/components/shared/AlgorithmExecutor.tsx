import { useState, useEffect, useCallback } from 'react';
import type { ExecutionStep, PseudocodeLine } from '../../types/algorithm';
import { DEFAULT_PRICES, DEFAULT_N } from '../../types/algorithm';
import PseudocodeBlock from './PseudocodeBlock';
import ArrayVisualizer from './ArrayVisualizer';
import PriceTableInput from './PriceTableInput';

type Props = {
  title: string;
  pseudocodeLines: PseudocodeLine[];
  pseudocodeTitle: string;
  generateSteps: (prices: number[], n: number) => ExecutionStep[];
  showCallStack?: boolean;
  showSTable?: boolean;
  extraPseudocode?: { lines: PseudocodeLine[]; title: string };
  extraGenerateSteps?: (prices: number[], n: number) => ExecutionStep[];
  onStepChange?: (step: ExecutionStep) => void;
};

export default function AlgorithmExecutor({
  title: _title,
  pseudocodeLines,
  pseudocodeTitle,
  generateSteps,
  showCallStack = false,
  showSTable = false,
  extraPseudocode,
  extraGenerateSteps,
  onStepChange,
}: Props) {
  const [prices, setPrices] = useState<number[]>([...DEFAULT_PRICES]);
  const [rodLength, setRodLength] = useState(DEFAULT_N);
  const [steps, setSteps] = useState<ExecutionStep[]>([]);
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playSpeed, setPlaySpeed] = useState(600);
  const [showExtra, setShowExtra] = useState(false);
  const [extraSteps, setExtraSteps] = useState<ExecutionStep[]>([]);
  const [extraStepIdx, setExtraStepIdx] = useState(0);

  // Recompute steps when inputs change
  useEffect(() => {
    const newSteps = generateSteps(prices, rodLength);
    setSteps(newSteps);
    setCurrentStepIdx(0);
    setIsPlaying(false);
  }, [prices, rodLength, generateSteps]);

  useEffect(() => {
    if (extraGenerateSteps) {
      const newSteps = extraGenerateSteps(prices, rodLength);
      setExtraSteps(newSteps);
      setExtraStepIdx(0);
    }
  }, [prices, rodLength, extraGenerateSteps]);

  // Auto-play
  useEffect(() => {
    if (!isPlaying) return;
    if (currentStepIdx >= steps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = setTimeout(() => setCurrentStepIdx(i => i + 1), playSpeed);
    return () => clearTimeout(timer);
  }, [isPlaying, currentStepIdx, steps, playSpeed]);

  // Notify parent whenever the current step changes
  useEffect(() => {
    const s = steps[currentStepIdx];
    if (s && onStepChange) onStepChange(s);
  }, [currentStepIdx, steps, onStepChange]);

  const step = steps[currentStepIdx];

  const handlePrev = useCallback(() => {
    setIsPlaying(false);
    setCurrentStepIdx(i => Math.max(0, i - 1));
  }, []);

  const handleNext = useCallback(() => {
    setIsPlaying(false);
    setCurrentStepIdx(i => Math.min(steps.length - 1, i + 1));
  }, [steps.length]);

  const handleReset = useCallback(() => {
    setIsPlaying(false);
    setCurrentStepIdx(0);
  }, []);

  const handlePlay = useCallback(() => {
    if (currentStepIdx >= steps.length - 1) {
      setCurrentStepIdx(0);
    }
    setIsPlaying(p => !p);
  }, [currentStepIdx, steps.length]);

  if (!step) return null;

  return (
    <div className="space-y-4">
      {/* Price Table Input */}
      <PriceTableInput
        prices={prices}
        rodLength={rodLength}
        onPricesChange={setPrices}
        onRodLengthChange={setRodLength}
      />

      {/* Step description */}
      <div className="bg-slate-800/60 rounded-lg px-4 py-3 border border-slate-700 flex items-start gap-3">
        <div className="w-6 h-6 rounded-full bg-amber-500 text-black text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
          →
        </div>
        <div>
          <p className="text-amber-200 font-mono text-sm">{step.description}</p>
          <p className="text-slate-500 text-xs mt-1">Step {currentStepIdx + 1} of {steps.length}</p>
        </div>
      </div>

      {/* Main 3-panel layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left: Pseudocode */}
        <div className="lg:col-span-1">
          <PseudocodeBlock
            title={pseudocodeTitle}
            lines={pseudocodeLines}
            activeLine={step.activeLine}
          />
        </div>

        {/* Middle: Arrays + Variables */}
        <div className="space-y-4">
          {/* r[] array */}
          <div className="bg-slate-900 rounded-xl p-4 border border-slate-700">
            <h4 className="text-sm font-semibold text-slate-400 mb-3">Memory Table</h4>
            <ArrayVisualizer
              label="r[] — max revenue"
              cells={step.rTable}
              changedCells={step.changedCells}
              color="amber"
            />
            {showSTable && step.sTable && (
              <div className="mt-3">
                <ArrayVisualizer
                  label="s[] — optimal first cut"
                  cells={step.sTable}
                  changedCells={step.changedCells}
                  color="emerald"
                />
              </div>
            )}
          </div>

          {/* Variables */}
          <div className="bg-slate-900 rounded-xl p-4 border border-slate-700">
            <h4 className="text-sm font-semibold text-slate-400 mb-3">Variables</h4>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(step.variables).map(([k, v]) => (
                <div key={k} className="flex items-center gap-2 bg-slate-800 rounded px-2 py-1.5">
                  <span className="text-slate-400 font-mono text-xs">{k}</span>
                  <span className="ml-auto text-indigo-300 font-mono text-sm font-bold">
                    {v === null ? '—' : String(v)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Call stack or info */}
        <div className="space-y-4">
          {showCallStack && step.callStack.length > 0 && (
            <div className="bg-slate-900 rounded-xl p-4 border border-slate-700">
              <h4 className="text-sm font-semibold text-slate-400 mb-3">Call Stack</h4>
              <div className="space-y-1.5">
                {[...step.callStack].reverse().map((frame, idx) => (
                  <div
                    key={idx}
                    className={`rounded px-3 py-2 font-mono text-xs border
                      ${idx === 0
                        ? 'bg-amber-500/20 border-amber-500/50 text-amber-200'
                        : 'bg-slate-800 border-slate-700 text-slate-400'
                      }`}
                  >
                    <div className="font-semibold">AUX(p, n={frame.n}, r)</div>
                    <div className="text-slate-500 mt-0.5">i={frame.i}, q={frame.q === -Infinity ? '-∞' : String(frame.q)}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Solution display when extended is done */}
          {showSTable && step.sTable && currentStepIdx === steps.length - 1 && (
            <div className="bg-emerald-900/30 rounded-xl p-4 border border-emerald-700/50">
              <h4 className="text-sm font-semibold text-emerald-400 mb-3">Optimal Solution</h4>
              <div className="text-emerald-300 font-mono text-sm">
                <div>Max Revenue: <span className="font-bold text-emerald-200">{step.rTable[rodLength]?.value}</span></div>
                <div className="mt-2 text-xs text-emerald-500">Cuts (s[] array):</div>
                {step.sTable.filter(c => c.index > 0 && c.value !== null).map(c => (
                  <div key={c.index} className="text-xs mt-1">
                    For length {c.index}: cut piece of size <span className="text-emerald-300 font-bold">{c.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tips panel */}
          <div className="bg-slate-900 rounded-xl p-4 border border-slate-700">
            <h4 className="text-sm font-semibold text-slate-400 mb-2">Legend</h4>
            <div className="space-y-1.5 text-xs font-mono">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-amber-500/30 border border-amber-500"></div>
                <span className="text-slate-400">Just updated</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-slate-800 border border-slate-600"></div>
                <span className="text-slate-400">Computed</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-slate-800 border border-slate-600 flex items-center justify-center text-slate-600 text-xs">—</div>
                <span className="text-slate-400">Not yet computed</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-amber-500/20 border border-amber-500/50"></div>
                <span className="text-slate-400">Active frame</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleReset}
            className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg text-sm font-medium transition-colors"
          >
            ⟳ Reset
          </button>
          <button
            onClick={handlePrev}
            disabled={currentStepIdx === 0}
            className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg text-sm font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            ← Prev
          </button>
          <button
            onClick={handlePlay}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              isPlaying
                ? 'bg-amber-600 hover:bg-amber-500 text-white'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white'
            }`}
          >
            {isPlaying ? '⏸ Pause' : '▶ Play'}
          </button>
          <button
            onClick={handleNext}
            disabled={currentStepIdx === steps.length - 1}
            className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg text-sm font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Next →
          </button>

          {/* Progress bar */}
          <div className="flex-1 min-w-32">
            <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-indigo-500 rounded-full transition-all duration-200"
                style={{ width: `${steps.length > 1 ? (currentStepIdx / (steps.length - 1)) * 100 : 100}%` }}
              />
            </div>
            <div className="text-xs text-slate-500 font-mono mt-1 text-center">
              {currentStepIdx + 1} / {steps.length}
            </div>
          </div>

          {/* Speed control */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">Speed</span>
            <input
              type="range"
              min="100"
              max="2000"
              step="100"
              value={2100 - playSpeed}
              onChange={(e) => setPlaySpeed(2100 - Number(e.target.value))}
              className="w-20 accent-indigo-500"
            />
          </div>
        </div>
      </div>

      {/* Extra algorithm (Print solution) */}
      {extraPseudocode && extraGenerateSteps && (
        <div className="mt-4">
          <button
            onClick={() => setShowExtra(!showExtra)}
            className="text-sm text-indigo-400 hover:text-indigo-300 font-mono flex items-center gap-2"
          >
            {showExtra ? '▾' : '▸'} {showExtra ? 'Hide' : 'Show'} PRINT-CUT-ROD-SOLUTION executor
          </button>
          {showExtra && (
            <div className="mt-4 space-y-4">
              <PseudocodeBlock
                title={extraPseudocode.title}
                lines={extraPseudocode.lines}
                activeLine={extraSteps[extraStepIdx]?.activeLine}
              />
              <div className="bg-slate-800/60 rounded-lg px-4 py-3 border border-slate-700">
                <p className="text-amber-200 font-mono text-sm">{extraSteps[extraStepIdx]?.description}</p>
                <p className="text-slate-500 text-xs mt-1">Step {extraStepIdx + 1} of {extraSteps.length}</p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setExtraStepIdx(0)}
                  className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg text-sm"
                >⟳ Reset</button>
                <button
                  onClick={() => setExtraStepIdx(i => Math.max(0, i - 1))}
                  disabled={extraStepIdx === 0}
                  className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg text-sm disabled:opacity-40"
                >← Prev</button>
                <button
                  onClick={() => setExtraStepIdx(i => Math.min(extraSteps.length - 1, i + 1))}
                  disabled={extraStepIdx === extraSteps.length - 1}
                  className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg text-sm disabled:opacity-40"
                >Next →</button>
                <div className="flex items-center gap-2 flex-1">
                  <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden flex-1">
                    <div
                      className="h-full bg-emerald-500 rounded-full"
                      style={{ width: `${extraSteps.length > 1 ? (extraStepIdx / (extraSteps.length - 1)) * 100 : 100}%` }}
                    />
                  </div>
                  <span className="text-xs text-slate-500 font-mono">{extraStepIdx + 1}/{extraSteps.length}</span>
                </div>
              </div>
              {/* Print steps variables */}
              {extraSteps[extraStepIdx] && (
                <div className="bg-slate-900 rounded-xl p-4 border border-slate-700">
                  <h4 className="text-sm font-semibold text-slate-400 mb-3">Variables</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.entries(extraSteps[extraStepIdx].variables).map(([k, v]) => (
                      <div key={k} className="flex items-center gap-2 bg-slate-800 rounded px-2 py-1.5">
                        <span className="text-slate-400 font-mono text-xs">{k}</span>
                        <span className="ml-auto text-emerald-300 font-mono text-sm font-bold">{v === null ? '—' : String(v)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
