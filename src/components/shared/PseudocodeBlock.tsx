import type { PseudocodeLine } from '../../types/algorithm';

type Props = {
  title: string;
  lines: PseudocodeLine[];
  activeLine?: number | null;
};

export default function PseudocodeBlock({ title, lines, activeLine }: Props) {
  return (
    <div className="rounded-xl border border-slate-700 overflow-hidden">
      <div className="bg-slate-800 px-4 py-2 border-b border-slate-700">
        <span className="font-mono text-sm text-slate-300 font-semibold">{title}</span>
      </div>
      <div className="bg-slate-900 p-4 overflow-x-auto">
        {lines.map((line) => {
          const isActive = activeLine === line.lineNumber;
          return (
            <div
              key={line.lineNumber}
              className={`pseudocode-line ${isActive ? 'active' : ''}`}
              style={{ paddingLeft: `${line.indent * 1.5 + 1}rem` }}
            >
              <span className="text-slate-600 select-none mr-4">{line.lineNumber}</span>
              {line.text}
            </div>
          );
        })}
      </div>
    </div>
  );
}
