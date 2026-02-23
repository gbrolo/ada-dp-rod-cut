export type ArrayCell = {
  index: number;
  value: number | null;
};

export type CallFrame = {
  n: number;
  i: number;
  q: number | string;
  phase: string;
};

export type ExecutionStep = {
  activeLine: number;
  description: string;
  rTable: ArrayCell[];
  sTable: ArrayCell[] | null;
  callStack: CallFrame[];
  variables: Record<string, number | string | null>;
  changedCells: number[];
  activeTreeNodes: string[];
  memoizedNodes: string[];
  completeNodes: string[];
};

export type AlgorithmVariant = 'memoized' | 'bottomUp' | 'extended';

export const DEFAULT_PRICES: number[] = [
  0,   // index 0 unused
  1,   // length 1: $1
  5,   // length 2: $5
  8,   // length 3: $8
  9,   // length 4: $9
  10,  // length 5: $10
  17,  // length 6: $17
  17,  // length 7: $17
  20,  // length 8: $20
  24,  // length 9: $24
  30,  // length 10: $30
];

export const DEFAULT_N = 4;

export type PseudocodeLine = {
  lineNumber: number;
  indent: number;
  text: string;
};
