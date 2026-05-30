import { formatCurrency } from "../utils/formatters";

export default function CustomTooltip({ active, payload, label, labelPrefix = "" }) {
  if (!active || !payload || !payload.length) return null;

  return (
    <div className="rounded-3xl border border-white/10 bg-slate-950/95 px-4 py-3 shadow-2xl backdrop-blur">
      {label !== undefined && label !== null ? (
        <div className="mb-2 text-sm font-medium text-white">
          {labelPrefix}
          {label}
        </div>
      ) : null}

      <div className="space-y-2">
        {payload.map((entry) => (
          <div key={entry.dataKey} className="flex items-center gap-2 text-sm">
            <span
              className="inline-block h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-slate-300">{entry.name}:</span>
            <span className="font-medium text-white">{formatCurrency(Number(entry.value))}</span>
          </div>
        ))}
      </div>
    </div>
  );
}