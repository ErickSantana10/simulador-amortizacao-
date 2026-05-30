export default function ChartCard({ title, subtitle, children }) {
  return (
    <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
      <div className="mb-4">
        <h3 className="text-lg font-semibold tracking-tight text-white">{title}</h3>
        {subtitle ? <p className="mt-1 text-sm leading-6 text-slate-400">{subtitle}</p> : null}
      </div>
      <div className="h-[320px] w-full">{children}</div>
    </div>
  );
}