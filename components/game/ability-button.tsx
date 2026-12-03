import type { Ability } from "@/lib/game/combat-config"

type AbilityButtonProps = {
  ability: Ability
  cooldownRemaining: number
  onUse: () => void
}

export function AbilityButton({ ability, cooldownRemaining, onUse }: AbilityButtonProps) {
  const Icon = ability.icon
  const onCooldown = cooldownRemaining > 0

  return (
    <button
      type="button"
      onClick={onUse}
      disabled={onCooldown}
      aria-label={onCooldown ? `${ability.label}, ready in ${cooldownRemaining} seconds` : `${ability.label}, ${ability.energyCost} energy, key ${ability.key}`}
      className="flex min-h-16 flex-col items-center justify-center gap-1 rounded-2xl border border-white/10 bg-slate-950/80 p-2 text-center backdrop-blur-md transition enabled:hover:border-cyan-300/40 disabled:opacity-50 md:flex-row md:justify-start md:gap-3 md:p-3 md:text-left"
    >
      <span
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
        style={{ color: ability.color, background: `${ability.color}18` }}
      >
        <Icon className="h-4 w-4" />
      </span>
      <span className="flex flex-col">
        <span className="text-[10px] font-bold tracking-widest">{ability.label}</span>
        <span className="text-[9px] text-slate-400">
          {onCooldown ? `${cooldownRemaining}s cooldown` : `${ability.energyCost} NRG · ${ability.key}`}
        </span>
      </span>
    </button>
  )
}
