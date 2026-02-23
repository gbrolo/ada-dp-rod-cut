import type { ExecutionStep, ArrayCell } from '../types/algorithm';
import { translations } from '../i18n/translations';
import type { Lang } from '../i18n/translations';

export const EXTENDED_BOTTOM_UP_TS_CODE = `function extendedBottomUpCutRod(
  p: number[],
  n: number
): { r: number[]; s: number[] } {
  const r: number[] = new Array(n + 1).fill(0);  // line 1
  const s: number[] = new Array(n + 1).fill(0);  // line 1

  r[0] = 0;                                       // line 2

  for (let j = 1; j <= n; j++) {                  // line 3
    let q = -Infinity;                             // line 4
    for (let i = 1; i <= j; i++) {               // line 5
      if (p[i] + r[j - i] > q) {                 // line 6
        q = p[i] + r[j - i];                     // line 7
        s[j] = i;                                 // line 8
      }
    }
    r[j] = q;                                     // line 9
  }

  return { r, s };                                // line 10
}

function printCutRodSolution(p: number[], n: number): void {
  const { r, s } = extendedBottomUpCutRod(p, n); // line 1
  let remaining = n;
  while (remaining > 0) {                         // line 2
    console.log(s[remaining]);                    // line 3
    remaining = remaining - s[remaining];         // line 4
  }
}`;

export const EXTENDED_PSEUDOCODE = [
  { lineNumber: 1, indent: 0, text: 'let r[0..n] and s[0..n] be new arrays' },
  { lineNumber: 2, indent: 0, text: 'r[0] = 0' },
  { lineNumber: 3, indent: 0, text: 'for j = 1 to n' },
  { lineNumber: 4, indent: 1, text: 'q = −∞' },
  { lineNumber: 5, indent: 1, text: 'for i = 1 to j' },
  { lineNumber: 6, indent: 2, text: 'if p[i] + r[j − i] > q' },
  { lineNumber: 7, indent: 3, text: 'q = p[i] + r[j − i]' },
  { lineNumber: 8, indent: 3, text: 's[j] = i' },
  { lineNumber: 9, indent: 1, text: 'r[j] = q' },
  { lineNumber: 10, indent: 0, text: 'return r and s' },
];

export const PRINT_PSEUDOCODE = [
  { lineNumber: 1, indent: 0, text: '(r, s) = EXTENDED-BOTTOM-UP-CUT-ROD(p, n)' },
  { lineNumber: 2, indent: 0, text: 'while n > 0' },
  { lineNumber: 3, indent: 1, text: 'print s[n]' },
  { lineNumber: 4, indent: 1, text: 'n = n − s[n]' },
];

export function generateExtendedSteps(p: number[], n: number, lang: Lang = 'en'): ExecutionStep[] {
  const T = translations[lang];
  const steps: ExecutionStep[] = [];
  const r: (number | null)[] = new Array(n + 1).fill(null);
  const s: (number | null)[] = new Array(n + 1).fill(null);

  const makeRCells = (): ArrayCell[] => r.map((v, i) => ({ index: i, value: v }));
  const makeSCells = (): ArrayCell[] => s.map((v, i) => ({ index: i, value: v }));

  const snap = (
    activeLine: number,
    description: string,
    variables: Record<string, number | string | null>,
    changedCells: number[] = []
  ) => {
    steps.push({
      activeLine,
      description,
      rTable: makeRCells(),
      sTable: makeSCells(),
      callStack: [],
      variables,
      changedCells,
      activeTreeNodes: [],
      memoizedNodes: [],
      completeNodes: [],
    });
  };

  snap(1, T.extStep1(n), { n });
  r[0] = 0;
  snap(2, T.extStep2(), { n, 'r[0]': 0 }, [0]);

  for (let j = 1; j <= n; j++) {
    snap(3, T.extStep3(j), { n, j });
    let q = -Infinity;
    snap(4, T.extStep4(j), { n, j, q: '-∞' });

    for (let i = 1; i <= j; i++) {
      snap(5, T.extStep5(j, i, q === -Infinity ? '-∞' : q), { n, j, i, q: q === -Infinity ? '-∞' : q });
      const rji = r[j - i] as number;
      const candidate = p[i] + rji;
      const prevQ = q;
      snap(6, T.extStep6check(j, i, p[i], rji, candidate, prevQ === -Infinity ? '-∞' : prevQ),
        { n, j, i, q: prevQ === -Infinity ? '-∞' : prevQ, candidate }
      );
      if (candidate > q) {
        q = candidate;
        snap(7, T.extStep7(j, i, p[i], rji, q), { n, j, i, q });
        s[j] = i;
        snap(8, T.extStep8(j, i), { n, j, i, q, [`s[${j}]`]: i }, [j]);
      }
    }

    r[j] = q;
    snap(9, T.extStep9(j, q), { n, j, 'r[j]': q }, [j]);
  }

  snap(10, T.extStep10(n, r[n]), { n, result: r[n] });
  return steps;
}

export function generatePrintSteps(p: number[], n: number, lang: Lang = 'en'): ExecutionStep[] {
  const T = translations[lang];

  // First run extended to get r and s
  const r: number[] = new Array(n + 1).fill(0);
  const s: number[] = new Array(n + 1).fill(0);

  for (let j = 1; j <= n; j++) {
    let q = -Infinity;
    for (let i = 1; i <= j; i++) {
      if (p[i] + r[j - i] > q) {
        q = p[i] + r[j - i];
        s[j] = i;
      }
    }
    r[j] = q;
  }

  const steps: ExecutionStep[] = [];
  const sDisplay = s.map((v, i) => ({ index: i, value: v }));
  const rDisplay = r.map((v, i) => ({ index: i, value: v }));

  const snap = (
    activeLine: number,
    description: string,
    variables: Record<string, number | string | null>,
    changedCells: number[] = []
  ) => {
    steps.push({
      activeLine,
      description,
      rTable: rDisplay,
      sTable: sDisplay,
      callStack: [],
      variables,
      changedCells,
      activeTreeNodes: [],
      memoizedNodes: [],
      completeNodes: [],
    });
  };

  let remaining = n;
  snap(1, T.printStep1(n, r[n]), { n: remaining, 'max revenue': r[n] });

  while (remaining > 0) {
    snap(2, T.printStep2(remaining), { remaining, 'remaining n': remaining });
    snap(3, T.printStep3(remaining, s[remaining]), { remaining, cut: s[remaining] });
    const cut = s[remaining];
    remaining = remaining - cut;
    snap(4, T.printStep4(remaining + cut, cut, remaining), { remaining, 'last cut': cut });
  }

  snap(2, T.printDone(), { remaining: 0 });
  return steps;
}
