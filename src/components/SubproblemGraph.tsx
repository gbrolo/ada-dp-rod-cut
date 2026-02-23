// Static SVG subproblem graph (DAG) for n=4
// Shows merged overlapping subproblems as a directed graph

export default function SubproblemGraph() {
  // Nodes arranged vertically: 4, 3, 2, 1, 0
  const nodes = [
    { id: 4, x: 120, y: 60 },
    { id: 3, x: 120, y: 150 },
    { id: 2, x: 120, y: 240 },
    { id: 1, x: 120, y: 330 },
    { id: 0, x: 120, y: 420 },
  ];

  const nodeMap = new Map(nodes.map(n => [n.id, n]));

  // All edges: each node n → n-i for i=1..n
  const edges: Array<{ from: number; to: number; offset: number }> = [
    { from: 4, to: 3, offset: 0 },
    { from: 4, to: 2, offset: 1 },
    { from: 4, to: 1, offset: 2 },
    { from: 4, to: 0, offset: 3 },
    { from: 3, to: 2, offset: 0 },
    { from: 3, to: 1, offset: 1 },
    { from: 3, to: 0, offset: 2 },
    { from: 2, to: 1, offset: 0 },
    { from: 2, to: 0, offset: 1 },
    { from: 1, to: 0, offset: 0 },
  ];

  const r = 22;
  const svgWidth = 360;
  const svgHeight = 480;

  // Each edge gets an offset to the right to avoid overlap
  // Direct edges (neighbor) go through center, long-range arcs go further right
  const getEdgePath = (from: { x: number; y: number }, to: { x: number; y: number }, offset: number) => {
    const baseOffset = 40 + offset * 35;
    const midX = from.x + baseOffset;
    return `M ${from.x + r} ${from.y} C ${midX} ${from.y}, ${midX} ${to.y}, ${to.x + r} ${to.y}`;
  };

  const arrowId = 'arrow-subproblem';

  return (
    <div className="flex flex-col gap-3">
      <p className="text-slate-400 text-sm">
        By merging repeated nodes, we get a compact subproblem graph. Each node is computed exactly once.
      </p>
      <div className="flex justify-center">
        <svg width={svgWidth} height={svgHeight}>
          <defs>
            <marker
              id={arrowId}
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="3"
              orient="auto"
            >
              <path d="M0,0 L0,6 L8,3 z" fill="#64748b" />
            </marker>
          </defs>

          {/* Edges */}
          {edges.map((edge, idx) => {
            const from = nodeMap.get(edge.from);
            const to = nodeMap.get(edge.to);
            if (!from || !to) return null;
            const path = getEdgePath(from, to, edge.offset);
            return (
              <path
                key={idx}
                d={path}
                fill="none"
                stroke="#475569"
                strokeWidth="1.5"
                markerEnd={`url(#${arrowId})`}
              />
            );
          })}

          {/* Nodes */}
          {nodes.map(node => (
            <g key={node.id}>
              <circle
                cx={node.x}
                cy={node.y}
                r={r}
                fill="#0f172a"
                stroke="#6366f1"
                strokeWidth="2"
              />
              <text
                x={node.x}
                y={node.y}
                textAnchor="middle"
                dominantBaseline="central"
                fill="#a5b4fc"
                fontSize="14"
                fontFamily="monospace"
                fontWeight="bold"
              >
                {node.id}
              </text>
              <text
                x={node.x - r - 8}
                y={node.y}
                textAnchor="end"
                dominantBaseline="central"
                fill="#64748b"
                fontSize="11"
                fontFamily="monospace"
              >
                r[{node.id}]
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="bg-indigo-900/20 border border-indigo-700/30 rounded-lg p-3 text-sm text-indigo-300">
        <strong>Key insight:</strong> The recursion tree had 15 nodes (many duplicates). The subproblem graph has only 5 unique nodes.
        Dynamic programming solves each subproblem exactly <strong>once</strong>, giving us O(n²) time instead of O(2ⁿ).
      </div>
    </div>
  );
}
