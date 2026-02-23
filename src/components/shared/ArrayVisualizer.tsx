import type { ArrayCell } from '../../types/algorithm';

type Props = {
  label: string;
  cells: ArrayCell[];
  changedCells?: number[];
  highlightCells?: number[];
  color?: string;
};

export default function ArrayVisualizer({ label, cells, changedCells = [], highlightCells = [], color = 'indigo' }: Props) {
  const colorMap: Record<string, string> = {
    indigo: 'border-indigo-500 bg-indigo-500/20',
    amber: 'border-amber-500 bg-amber-500/20',
    emerald: 'border-emerald-500 bg-emerald-500/20',
    rose: 'border-rose-500 bg-rose-500/20',
  };
  const changedColor = colorMap[color] || colorMap.indigo;

  return (
    <div className="flex flex-col gap-1">
      <span className="text-xs text-slate-500 font-mono">{label}</span>
      <div className="flex flex-wrap gap-1">
        {cells.map((cell) => {
          const isChanged = changedCells.includes(cell.index);
          const isHighlighted = highlightCells.includes(cell.index);

          return (
            <div key={cell.index} className="flex flex-col items-center">
              <span className="text-xs text-slate-600 font-mono mb-0.5">{cell.index}</span>
              <div
                className={`array-cell w-10 h-10 flex items-center justify-center border rounded text-sm font-mono font-bold transition-all duration-300
                  ${isChanged ? changedColor : isHighlighted ? 'border-blue-500 bg-blue-500/20' : 'border-slate-600 bg-slate-800'}
                  ${cell.value === null ? 'text-slate-600' : isChanged ? 'text-amber-300' : 'text-slate-200'}
                `}
              >
                {cell.value === null ? '—' : cell.value === -Infinity ? '-∞' : cell.value}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
