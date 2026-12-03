type MeterTone = "rose" | "cyan" | "amber"

const fillClassName: Record<MeterTone, string> = {
  rose: "bg-rose-400",
  cyan: "bg-cyan-300",
  amber: "bg-amber-300",
}

type MeterProps = {
  label: string
  value: number
  tone: MeterTone
}

export function Meter({ label, value, tone }: MeterProps) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-[9px] tracking-widest text-slate-400">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
        className="h-1.5 overflow-hidden rounded-full bg-black/40"
      >
        <div className={`h-full transition-[width] ${fillClassName[tone]}`} style={{ width: `${value}%` }} />
      </div>
    </div>
  )
}
