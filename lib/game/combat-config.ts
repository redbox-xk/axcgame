import { Flame, Shield, Zap, type LucideIcon } from "lucide-react"

export type AbilityId = "blink" | "barrier" | "overload"

export type Ability = {
  id: AbilityId
  label: string
  key: string
  icon: LucideIcon
  color: string
  cooldown: number
  energyCost: number
}

export type Position2D = { x: number; z: number }

export type ArenaState = {
  player: Position2D
  enemy: Position2D
  facing: number
  blinkRequested: boolean
}

export const ABILITIES: Record<AbilityId, Ability> = {
  blink: { id: "blink", label: "BLINK", key: "Q", icon: Zap, color: "#7dd3fc", cooldown: 7, energyCost: 10 },
  barrier: { id: "barrier", label: "BARRIER", key: "E", icon: Shield, color: "#a78bfa", cooldown: 12, energyCost: 15 },
  overload: { id: "overload", label: "OVERLOAD", key: "R", icon: Flame, color: "#fb7185", cooldown: 18, energyCost: 25 },
}

export const ABILITY_LIST = Object.values(ABILITIES)

export const ABILITY_BY_KEY: Partial<Record<string, AbilityId>> = { q: "blink", e: "barrier", r: "overload" }

export const MAX_HEALTH = 100
export const MAX_ENERGY = 100
export const ENERGY_REGEN_PER_SECOND = 2

export const FIRE_ENERGY_COST = 5
export const FIRE_RANGE = 12
export const FIRE_DAMAGE = 6
export const OVERLOAD_RANGE = 7
export const OVERLOAD_DAMAGE = 14
export const ENEMY_STRIKE_DAMAGE = 9
export const ENEMY_ATTACK_RANGE = 2.2
export const ENEMY_ATTACK_INTERVAL_S = 1.1
export const BARRIER_DURATION_MS = 4000
export const ENEMY_RESPAWN_MS = 3000

export const HIT_SCORE = 60
export const OVERLOAD_SCORE = 120
export const KILL_SCORE = 500

export const PLAYER_START: Position2D = { x: 0, z: 5 }
export const ENEMY_START: Position2D = { x: 7, z: -5 }

export function createArena(): ArenaState {
  return {
    player: { ...PLAYER_START },
    enemy: { ...ENEMY_START },
    facing: 0,
    blinkRequested: false,
  }
}

export function distanceBetween(a: Position2D, b: Position2D) {
  return Math.hypot(a.x - b.x, a.z - b.z)
}
