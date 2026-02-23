// Static SVG recursion tree for n=4 with dynamic node coloring

type NodeState = 'default' | 'active' | 'memoized' | 'complete';

type TreeNode = {
  key: string;
  label: string;
  x: number;
  y: number;
};

type TreeEdge = {
  from: string;
  to: string;
};

const NODES: TreeNode[] = [
  // Root
  { key: 'root', label: '4', x: 420, y: 40 },
  // Level 1 children of root (i=1,2,3,4 → n-i = 3,2,1,0)
  { key: 'root-0', label: '3', x: 180, y: 130 },
  { key: 'root-1', label: '2', x: 360, y: 130 },
  { key: 'root-2', label: '1', x: 510, y: 130 },
  { key: 'root-3', label: '0', x: 630, y: 130 },
  // Level 2 children of n=3 (i=1,2,3 → 2,1,0)
  { key: 'root-0-0', label: '2', x: 80, y: 220 },
  { key: 'root-0-1', label: '1', x: 200, y: 220 },
  { key: 'root-0-2', label: '0', x: 300, y: 220 },
  // Level 2 children of n=2 (i=1,2 → 1,0)
  { key: 'root-1-0', label: '1', x: 340, y: 220 },
  { key: 'root-1-1', label: '0', x: 420, y: 220 },
  // Level 2 children of n=1 (i=1 → 0)
  { key: 'root-2-0', label: '0', x: 510, y: 220 },
  // Level 3 children of n=2 (i=1,2 → 1,0)
  { key: 'root-0-0-0', label: '1', x: 40, y: 310 },
  { key: 'root-0-0-1', label: '0', x: 120, y: 310 },
  // Level 3 children of n=1 (i=1 → 0)
  { key: 'root-0-1-0', label: '0', x: 200, y: 310 },
  // Level 3 children of n=1 (i=1 → 0)
  { key: 'root-1-0-0', label: '0', x: 340, y: 310 },
  // Level 4 children of n=1 (i=1 → 0)
  { key: 'root-0-0-0-0', label: '0', x: 40, y: 400 },
];

const EDGES: TreeEdge[] = [
  { from: 'root', to: 'root-0' },
  { from: 'root', to: 'root-1' },
  { from: 'root', to: 'root-2' },
  { from: 'root', to: 'root-3' },
  { from: 'root-0', to: 'root-0-0' },
  { from: 'root-0', to: 'root-0-1' },
  { from: 'root-0', to: 'root-0-2' },
  { from: 'root-1', to: 'root-1-0' },
  { from: 'root-1', to: 'root-1-1' },
  { from: 'root-2', to: 'root-2-0' },
  { from: 'root-0-0', to: 'root-0-0-0' },
  { from: 'root-0-0', to: 'root-0-0-1' },
  { from: 'root-0-1', to: 'root-0-1-0' },
  { from: 'root-1-0', to: 'root-1-0-0' },
  { from: 'root-0-0-0', to: 'root-0-0-0-0' },
];

const nodeMap = new Map(NODES.map(n => [n.key, n]));

type Props = {
  activeTreeNodes?: string[];
  memoizedNodes?: string[];
  completeNodes?: string[];
  compact?: boolean;
};

function getNodeState(key: string, activeNodes: string[], memoNodes: string[], completeNodes: string[]): NodeState {
  if (activeNodes.includes(key)) return 'active';
  if (memoNodes.includes(key)) return 'memoized';
  if (completeNodes.includes(key)) return 'complete';
  return 'default';
}

function getNodeColors(state: NodeState): { fill: string; stroke: string; text: string } {
  switch (state) {
    case 'active':    return { fill: '#fef08a', stroke: '#eab308', text: '#713f12' };
    case 'memoized':  return { fill: '#86efac', stroke: '#22c55e', text: '#14532d' };
    case 'complete':  return { fill: '#93c5fd', stroke: '#3b82f6', text: '#1e3a5f' };
    default:          return { fill: '#1e293b', stroke: '#475569', text: '#cbd5e1' };
  }
}

export default function RecursionTree({ activeTreeNodes = [], memoizedNodes = [], completeNodes = [], compact = false }: Props) {
  const svgWidth = 700;
  const svgHeight = compact ? 440 : 460;
  const r = 20;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-4 text-xs font-mono">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-amber-200 border-2 border-yellow-500"></div>
          <span className="text-slate-400">Active call</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-green-300 border-2 border-green-500"></div>
          <span className="text-slate-400">Cache hit</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-blue-300 border-2 border-blue-500"></div>
          <span className="text-slate-400">Fully computed</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-slate-800 border-2 border-slate-500"></div>
          <span className="text-slate-400">Not yet visited</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <svg width={svgWidth} height={svgHeight} className="min-w-full">
          {/* Edges */}
          {EDGES.map(edge => {
            const from = nodeMap.get(edge.from);
            const to = nodeMap.get(edge.to);
            if (!from || !to) return null;
            return (
              <line
                key={`${edge.from}-${edge.to}`}
                x1={from.x}
                y1={from.y + r}
                x2={to.x}
                y2={to.y - r}
                stroke="#334155"
                strokeWidth="1.5"
              />
            );
          })}

          {/* Nodes */}
          {NODES.map(node => {
            const state = getNodeState(node.key, activeTreeNodes, memoizedNodes, completeNodes);
            const colors = getNodeColors(state);
            return (
              <g key={node.key}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={r}
                  fill={colors.fill}
                  stroke={colors.stroke}
                  strokeWidth="2"
                  style={{ transition: 'fill 0.3s, stroke 0.3s' }}
                />
                <text
                  x={node.x}
                  y={node.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={colors.text}
                  fontSize="13"
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <p className="text-xs text-slate-500 font-mono">
        Recursion tree for n=4. Notice how subproblem n=2, n=1, n=0 appear multiple times → overlapping subproblems.
      </p>
    </div>
  );
}
