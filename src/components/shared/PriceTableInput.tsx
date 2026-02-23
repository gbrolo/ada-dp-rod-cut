type Props = {
  prices: number[];
  rodLength: number;
  onPricesChange: (prices: number[]) => void;
  onRodLengthChange: (n: number) => void;
  maxN?: number;
};

export default function PriceTableInput({ prices, rodLength, onPricesChange, onRodLengthChange, maxN = 10 }: Props) {
  return (
    <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
      <div className="flex flex-wrap items-center gap-4 mb-4">
        <label className="flex items-center gap-2">
          <span className="text-sm text-slate-400 font-mono">Rod length n =</span>
          <select
            value={rodLength}
            onChange={(e) => onRodLengthChange(Number(e.target.value))}
            className="bg-slate-700 border border-slate-600 text-slate-200 text-sm rounded px-3 py-1.5 focus:outline-none focus:border-indigo-500"
          >
            {Array.from({ length: maxN }, (_, i) => i + 1).map(n => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="overflow-x-auto">
        <table className="border-collapse text-sm font-mono">
          <thead>
            <tr>
              <td className="px-3 py-2 text-slate-500 text-right">Length i</td>
              {Array.from({ length: rodLength }, (_, i) => i + 1).map(i => (
                <td key={i} className="px-2 py-2 text-center text-slate-400 border-b border-slate-700">{i}</td>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="px-3 py-2 text-slate-500 text-right">Price p[i]</td>
              {Array.from({ length: rodLength }, (_, i) => i + 1).map(i => (
                <td key={i} className="px-2 py-2 text-center">
                  <input
                    type="number"
                    min="0"
                    max="99"
                    value={prices[i] ?? ''}
                    onChange={(e) => {
                      const newPrices = [...prices];
                      newPrices[i] = Number(e.target.value);
                      onPricesChange(newPrices);
                    }}
                    className="w-12 bg-slate-700 border border-slate-600 text-slate-200 text-center text-sm rounded px-1 py-1 focus:outline-none focus:border-indigo-500"
                  />
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
