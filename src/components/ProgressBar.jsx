export default function ProgressBar({ value }) {
  const safeValue = Math.max(0, Math.min(100, value));

  return (
    <div className="h-3 w-full overflow-hidden rounded-full bg-white/10">
      <div
        className="h-full rounded-full bg-gradient-to-r from-blue-400 to-emerald-400 transition-all"
        style={{ width: `${safeValue}%` }}
      />
    </div>
  );
}