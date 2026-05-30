export default function Field({ label, hint, value, onChange, placeholder, suffix }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm font-medium text-slate-200">{label}</span>
      <div className="relative">
        <input
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3.5 text-base text-white outline-none ring-0 transition focus:border-blue-400/60 focus:bg-slate-950"
        />
        {suffix ? (
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm text-slate-400">
            {suffix}
          </span>
        ) : null}
      </div>
      {hint ? <span className="text-xs leading-5 text-slate-400">{hint}</span> : null}
    </label>
  );
}