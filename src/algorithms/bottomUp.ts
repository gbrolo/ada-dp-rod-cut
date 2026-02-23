import type { ExecutionStep, ArrayCell } from '../types/algorithm';
import { translations } from '../i18n/translations';
import type { Lang } from '../i18n/translations';

export const BOTTOM_UP_TS_CODE = `function bottomUpCutRod(p: number[], n: number): number {
  const r: number[] = new Array(n + 1).fill(0);  // line 1
  r[0] = 0;                                       // line 2

  for (let j = 1; j <= n; j++) {                  // line 3
    let q = -Infinity;                             // line 4
    for (let i = 1; i <= j; i++) {               // line 5
      q = Math.max(q, p[i] + r[j - i]);          // line 6
    }
    r[j] = q;                                     // line 7
  }

  return r[n];                                    // line 8
}`;

export const BOTTOM_UP_PSEUDOCODE = [
  { lineNumber: 1, indent: 0, text: 'let r[0..n] be a new array' },
  { lineNumber: 2, indent: 0, text: 'r[0] = 0' },
  { lineNumber: 3, indent: 0, text: 'for j = 1 to n' },
  { lineNumber: 4, indent: 1, text: 'q = −∞' },
  { lineNumber: 5, indent: 1, text: 'for i = 1 to j' },
  { lineNumber: 6, indent: 2, text: 'q = max(q, p[i] + r[j − i])' },
  { lineNumber: 7, indent: 1, text: 'r[j] = q' },
  { lineNumber: 8, indent: 0, text: 'return r[n]' },
];

export function generateBottomUpSteps(p: number[], n: number, lang: Lang = 'en'): ExecutionStep[] {
  const T = translations[lang];
  const steps: ExecutionStep[] = [];
  const r: (number | null)[] = new Array(n + 1).fill(null);

  const makeArrayCells = (): ArrayCell[] =>
    r.map((v, i) => ({ index: i, value: v }));

  const snap = (
    activeLine: number,
    description: string,
    variables: Record<string, number | string | null>,
    changedCells: number[] = []
  ) => {
    steps.push({
      activeLine,
      description,
      rTable: makeArrayCells(),
      sTable: null,
      callStack: [],
      variables,
      changedCells,
      activeTreeNodes: [],
      memoizedNodes: [],
      completeNodes: [],
    });
  };

  snap(1, T.buStep1(n), { n });
  r[0] = 0;
  snap(2, T.buStep2(), { n, 'r[0]': 0 }, [0]);

  for (let j = 1; j <= n; j++) {
    snap(3, T.buStep3(j), { n, j });
    let q = -Infinity;
    snap(4, T.buStep4(j), { n, j, q: '-∞' });

    for (let i = 1; i <= j; i++) {
      snap(5, T.buStep5(j, i, q === -Infinity ? '-∞' : q), { n, j, i, q: q === -Infinity ? '-∞' : q });
      const prev = q;
      const rji = r[j - i] as number;
      const candidate = p[i] + rji;
      if (candidate > q) q = candidate;
      snap(6, T.buStep6(j, i, p[i], rji, candidate, prev === -Infinity ? '-∞' : prev, q),
        { n, j, i, q }
      );
    }

    r[j] = q;
    snap(7, T.buStep7(j, q), { n, j, 'r[j]': q }, [j]);
  }

  snap(8, T.buStep8(n, r[n]), { n, result: r[n] });
  return steps;
}
