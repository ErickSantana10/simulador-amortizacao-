export default function MetricCard({ title, value, helper, tone = "default" }) {
  const toneClass = {
    default: "border-white/10 bg-white/5",
    success: "border-emerald-400/20 bg-emerald-500/10",
    primary: "border-blue-400/20 bg-blue-500/10",
    warning: "border-amber-400/20 bg-amber-500/10",
  }[tone];

  return (
    <div className={`rounded-3xl border p-5 ${toneClass}`}>
      <div className="text-sm text-slate-400">{title}</div>
      <div className="mt-2 text-2xl font-semibold tracking-tight text-white">{value}</div>
      {helper ? <div className="mt-2 text-sm leading-6 text-slate-300">{helper}</div> : null}
    </div>
  );
}