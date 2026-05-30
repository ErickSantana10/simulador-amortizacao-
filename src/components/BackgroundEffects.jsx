export default function BackgroundEffects() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 12% 12%, rgba(59, 130, 246, 0.22), transparent 0 22%),
            radial-gradient(circle at 88% 18%, rgba(16, 185, 129, 0.18), transparent 0 24%),
            radial-gradient(circle at 50% 78%, rgba(6, 182, 212, 0.14), transparent 0 26%),
            linear-gradient(180deg, #020617 0%, #020817 45%, #020617 100%)
          `,
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.10]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)
          `,
          backgroundSize: "32px 32px",
          maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.7), rgba(0,0,0,0.15))",
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.7), rgba(0,0,0,0.15))",
        }}
      />
      <div className="absolute left-[8%] top-[8%] h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />
      <div className="absolute right-[6%] top-[22%] h-80 w-80 rounded-full bg-emerald-400/10 blur-[140px]" />
      <div className="absolute bottom-[8%] left-[30%] h-96 w-96 rounded-full bg-cyan-400/10 blur-[160px]" />
    </div>
  );
}