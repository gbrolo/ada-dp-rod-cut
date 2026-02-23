import type { ExecutionStep, ArrayCell, CallFrame } from '../types/algorithm';
import { translations } from '../i18n/translations';
import type { Lang } from '../i18n/translations';

// The actual TypeScript implementation of the memoized rod-cutting algorithm
// This is shown to students as the TypeScript code
export const MEMOIZED_TS_CODE = `function memoizedCutRod(p: number[], n: number): number {
  const r: number[] = new Array(n + 1).fill(-Infinity);
  return memoizedCutRodAux(p, n, r);
}

function memoizedCutRodAux(
  p: number[],
  n: number,
  r: number[]
): number {
  if (r[n] >= 0) return r[n];        // line 1-2: cache hit
  let q: number;
  if (n === 0) {                      // line 3-4: base case
    q = 0;
  } else {
    q = -Infinity;                    // line 5
    for (let i = 1; i <= n; i++) {   // line 6
      q = Math.max(                   // line 7
        q,
        p[i] + memoizedCutRodAux(p, n - i, r)
      );
    }
  }
  r[n] = q;                          // line 8
  return q;                          // line 9
}`;

// Pseudocode lines for MEMOIZED-CUT-ROD-AUX
export const MEMOIZED_PSEUDOCODE_AUX = [
  { lineNumber: 1, indent: 0, text: 'if r[n] ≥ 0' },
  { lineNumber: 2, indent: 1, text: 'return r[n]' },
  { lineNumber: 3, indent: 0, text: 'if n == 0' },
  { lineNumber: 4, indent: 1, text: 'q = 0' },
  { lineNumber: 5, indent: 0, text: 'else q = -∞' },
  { lineNumber: 6, indent: 1, text: 'for i = 1 to n' },
  { lineNumber: 7, indent: 2, text: 'q = max(q, p[i] + MEMOIZED-CUT-ROD-AUX(p, n − i, r))' },
  { lineNumber: 8, indent: 0, text: 'r[n] = q' },
  { lineNumber: 9, indent: 0, text: 'return q' },
];

export const MEMOIZED_PSEUDOCODE_MAIN = [
  { lineNumber: 1, indent: 0, text: 'let r[0..n] be a new array' },
  { lineNumber: 2, indent: 0, text: 'for i = 0 to n' },
  { lineNumber: 3, indent: 1, text: 'r[i] = −∞' },
  { lineNumber: 4, indent: 0, text: 'return MEMOIZED-CUT-ROD-AUX(p, n, r)' },
];


type StackFrame = {
  nodeKey: string;
  n: number;
  i: number;
  q: number;
  phase: 'enter' | 'loop' | 'afterCall' | 'store' | 'return';
  childIndex: number;
};

export function generateMemoizedSteps(p: number[], n: number, lang: Lang = 'en'): ExecutionStep[] {
  const T = translations[lang];
  const steps: ExecutionStep[] = [];
  const r: (number | null)[] = new Array(n + 1).fill(null);
  const activeNodes = new Set<string>();
  const memoNodes = new Set<string>();
  const completeNodes = new Set<string>();

  const makeArrayCells = (): ArrayCell[] =>
    r.map((v, i) => ({ index: i, value: v }));

  const snap = (
    activeLine: number,
    description: string,
    variables: Record<string, number | string | null>,
    changedCells: number[] = [],
    currentStack: StackFrame[] = []
  ) => {
    const callStack: CallFrame[] = currentStack.map(f => ({
      n: f.n,
      i: f.i,
      q: f.q === -Infinity ? '-∞' : f.q,
      phase: f.phase,
    }));
    steps.push({
      activeLine,
      description,
      rTable: makeArrayCells(),
      sTable: null,
      callStack,
      variables,
      changedCells,
      activeTreeNodes: Array.from(activeNodes),
      memoizedNodes: Array.from(memoNodes),
      completeNodes: Array.from(completeNodes),
    });
  };

  // Return value stack for simulating recursive returns
  const returnValues: number[] = [];

  // Work stack: each entry describes what to do next
  type Work =
    | { type: 'call'; nodeKey: string; n: number }
    | { type: 'checkCache'; nodeKey: string; n: number }
    | { type: 'checkZero'; nodeKey: string; n: number }
    | { type: 'initQ'; nodeKey: string; n: number }
    | { type: 'loopStart'; nodeKey: string; n: number; i: number; q: number }
    | { type: 'loopIter'; nodeKey: string; n: number; i: number; q: number }
    | { type: 'afterCall'; nodeKey: string; n: number; i: number; q: number }
    | { type: 'store'; nodeKey: string; n: number; q: number }
    | { type: 'doReturn'; nodeKey: string; n: number; q: number };

  const workStack: Work[] = [{ type: 'call', nodeKey: 'root', n }];
  const frameStack: StackFrame[] = [];

  while (workStack.length > 0) {
    const work = workStack[workStack.length - 1];

    switch (work.type) {
      case 'call': {
        workStack.pop();
        activeNodes.add(work.nodeKey);
        frameStack.push({ nodeKey: work.nodeKey, n: work.n, i: 0, q: -Infinity, phase: 'enter', childIndex: 0 });
        workStack.push({ type: 'checkCache', nodeKey: work.nodeKey, n: work.n });
        break;
      }
      case 'checkCache': {
        workStack.pop();
        snap(1, T.memoStep1(work.n), { n: work.n }, [], frameStack);
        if (r[work.n] !== null && r[work.n]! >= 0) {
          memoNodes.add(work.nodeKey);
          activeNodes.delete(work.nodeKey);
          frameStack.pop();
          snap(2, T.memoStep2(work.n, r[work.n]!), { n: work.n, result: r[work.n] }, [], frameStack);
          returnValues.push(r[work.n]!);
        } else {
          workStack.push({ type: 'checkZero', nodeKey: work.nodeKey, n: work.n });
        }
        break;
      }
      case 'checkZero': {
        workStack.pop();
        snap(3, T.memoStep3(work.n), { n: work.n }, [], frameStack);
        if (work.n === 0) {
          r[0] = 0;
          snap(4, T.memoStep4(), { n: 0, q: 0 }, [0], frameStack);
          workStack.push({ type: 'store', nodeKey: work.nodeKey, n: 0, q: 0 });
        } else {
          workStack.push({ type: 'initQ', nodeKey: work.nodeKey, n: work.n });
        }
        break;
      }
      case 'initQ': {
        workStack.pop();
        const frame = frameStack[frameStack.length - 1];
        frame.q = -Infinity;
        frame.i = 0;
        snap(5, T.memoStep5(work.n), { n: work.n, q: '-∞' }, [], frameStack);
        workStack.push({ type: 'loopStart', nodeKey: work.nodeKey, n: work.n, i: 1, q: -Infinity });
        break;
      }
      case 'loopStart': {
        workStack.pop();
        const w = work as { type: 'loopStart'; nodeKey: string; n: number; i: number; q: number };
        if (w.i > w.n) {
          // loop done
          workStack.push({ type: 'store', nodeKey: w.nodeKey, n: w.n, q: w.q });
        } else {
          const frame = frameStack[frameStack.length - 1];
          frame.i = w.i;
          frame.q = w.q;
          snap(6, T.memoStep6(w.n, w.i, w.q === -Infinity ? '-∞' : w.q), { n: w.n, i: w.i, q: w.q === -Infinity ? '-∞' : w.q }, [], frameStack);
          workStack.push({ type: 'loopIter', nodeKey: w.nodeKey, n: w.n, i: w.i, q: w.q });
        }
        break;
      }
      case 'loopIter': {
        workStack.pop();
        const w = work as { type: 'loopIter'; nodeKey: string; n: number; i: number; q: number };
        snap(7, T.memoStep7call(w.n, w.i), { n: w.n, i: w.i, q: w.q === -Infinity ? '-∞' : w.q }, [], frameStack);
        // Push afterCall to run after recursive call returns
        workStack.push({ type: 'afterCall', nodeKey: w.nodeKey, n: w.n, i: w.i, q: w.q });
        // Push the recursive call
        const childKey = `${w.nodeKey}-${w.i - 1}`;
        workStack.push({ type: 'call', nodeKey: childKey, n: w.n - w.i });
        break;
      }
      case 'afterCall': {
        workStack.pop();
        const w = work as { type: 'afterCall'; nodeKey: string; n: number; i: number; q: number };
        const returned = returnValues.pop() ?? 0;
        const candidate = p[w.i] + returned;
        const newQ = Math.max(w.q, candidate);
        const frame = frameStack[frameStack.length - 1];
        frame.q = newQ;
        frame.i = w.i;
        snap(7, T.memoStep7update(w.q === -Infinity ? '-∞' : w.q, p[w.i], w.i, returned, newQ),
          { n: w.n, i: w.i, q: newQ }, [], frameStack);
        workStack.push({ type: 'loopStart', nodeKey: w.nodeKey, n: w.n, i: w.i + 1, q: newQ });
        break;
      }
      case 'store': {
        workStack.pop();
        const w = work as { type: 'store'; nodeKey: string; n: number; q: number };
        r[w.n] = w.q;
        completeNodes.add(w.nodeKey);
        activeNodes.delete(w.nodeKey);
        frameStack.pop();
        snap(8, T.memoStep8(w.n, w.q), { n: w.n, q: w.q }, [w.n], frameStack);
        workStack.push({ type: 'doReturn', nodeKey: w.nodeKey, n: w.n, q: w.q });
        break;
      }
      case 'doReturn': {
        workStack.pop();
        const w = work as { type: 'doReturn'; nodeKey: string; n: number; q: number };
        snap(9, T.memoStep9(w.q), { n: w.n, q: w.q, result: w.q }, [], frameStack);
        returnValues.push(w.q);
        break;
      }
    }
  }

  return steps;
}
