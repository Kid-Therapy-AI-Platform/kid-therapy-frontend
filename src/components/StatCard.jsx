export default function StatCard({
  label,
  value,
  unit,
  note,
  icon: Icon,
  tone = "wash",
  children,
}) {
  const bg = tone === "mint" ? "bg-mint" : "bg-wash";
  return (
    <div
      className={`${bg} rounded-panel p-5 flex flex-col justify-between min-h-[148px] border border-white/60`}
    >
      <div className="flex items-center justify-between text-muted">
        <span className="text-sm font-semibold">{label}</span>
        {Icon && <Icon size={18} aria-hidden="true" />}
      </div>
      <div>
        <div className="flex items-baseline gap-1.5 text-ink">
          <span className="text-4xl font-bold leading-none">{value}</span>
          {unit && <span className="text-sm text-muted">{unit}</span>}
        </div>
        <div className="mt-2 flex items-end justify-between gap-2">
          <span className="text-xs text-muted">{note}</span>
          {children}
        </div>
      </div>
    </div>
  );
}
