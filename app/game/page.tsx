"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Crosshair, Pause, Play, Swords } from "lucide-react"
import { GameWorld, type PlayerInput } from "@/components/game-world"
import { AbilityButton } from "@/components/game/ability-button"
import { GameStatusOverlay } from "@/components/game/game-status-overlay"
import { Meter } from "@/components/game/meter"
import { type JoystickVector, VirtualJoystick } from "@/components/game/virtual-joystick"
import {
  ABILITIES,
  ABILITY_BY_KEY,
  ABILITY_LIST,
  BARRIER_DURATION_MS,
  ENEMY_RESPAWN_MS,
  ENEMY_START,
  ENEMY_STRIKE_DAMAGE,
  ENERGY_REGEN_PER_SECOND,
  FIRE_DAMAGE,
  FIRE_ENERGY_COST,
  FIRE_RANGE,
  HIT_SCORE,
  KILL_SCORE,
  MAX_ENERGY,
  MAX_HEALTH,
  OVERLOAD_DAMAGE,
  OVERLOAD_RANGE,
  OVERLOAD_SCORE,
  createArena,
  distanceBetween,
  type AbilityId,
  type ArenaState,
} from "@/lib/game/combat-config"

type GameStatus = "playing" | "paused" | "defeated"
type KeyboardVector = JoystickVector & { firing: boolean }

const IDLE_VECTOR: JoystickVector = { x: 0, y: 0 }
const IDLE_KEYBOARD: KeyboardVector = { x: 0, y: 0, firing: false }
const panelLabelClassName = "px-1 text-[10px] font-semibold tracking-[0.28em] text-slate-400"

function clampUnit(value: number) {
  return Math.max(-1, Math.min(1, value))
}

export default function GamePage() {
  const arenaRef = useRef<ArenaState>(createArena())
  const barrierUntilRef = useRef(0)
  const heldKeysRef = useRef(new Set<string>())

  const [status, setStatus] = useState<GameStatus>("playing")
  const [health, setHealth] = useState(MAX_HEALTH)
  const [energy, setEnergy] = useState(MAX_ENERGY)
  const [enemyHealth, setEnemyHealth] = useState(MAX_HEALTH)
  const [enemyActive, setEnemyActive] = useState(true)
  const [score, setScore] = useState(0)
  const [cooldowns, setCooldowns] = useState<Partial<Record<AbilityId, number>>>({})
  const [feed, setFeed] = useState("ENCOUNTER ACTIVE // VEX HOSTILE IN SECTOR")
  const [joystick, setJoystick] = useState<JoystickVector>(IDLE_VECTOR)
  const [keyboard, setKeyboard] = useState<KeyboardVector>(IDLE_KEYBOARD)

  const running = status === "playing"
  const input: PlayerInput = {
    x: clampUnit(joystick.x + keyboard.x),
    y: clampUnit(joystick.y + keyboard.y),
    firing: keyboard.firing,
  }

  useEffect(() => {
    if (!running) return
    const timer = window.setInterval(() => {
      setCooldowns((current) => Object.fromEntries(
        Object.entries(current).flatMap(([id, remaining]) => (remaining > 1 ? [[id, remaining - 1]] : [])),
      ))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [running])

  useEffect(() => {
    if (!running) return
    const timer = window.setInterval(() => {
      setEnergy((value) => Math.min(MAX_ENERGY, value + ENERGY_REGEN_PER_SECOND))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [running])

  useEffect(() => {
    if (health === 0) setStatus("defeated")
  }, [health])

  useEffect(() => {
    if (enemyHealth > 0 || !enemyActive) return
    setEnemyActive(false)
    setScore((value) => value + KILL_SCORE)
    setFeed(`VEX NEUTRALIZED // RESPAWN IN ${ENEMY_RESPAWN_MS / 1000}S`)
  }, [enemyHealth, enemyActive])

  useEffect(() => {
    if (enemyActive || status === "defeated") return
    const timer = window.setTimeout(() => {
      arenaRef.current.enemy = { ...ENEMY_START }
      setEnemyHealth(MAX_HEALTH)
      setEnemyActive(true)
      setFeed("VEX RESPAWNED // ENGAGE")
    }, ENEMY_RESPAWN_MS)
    return () => window.clearTimeout(timer)
  }, [enemyActive, status])

  const togglePause = useCallback(() => {
    setStatus((current) => {
      if (current === "playing") return "paused"
      if (current === "paused") return "playing"
      return current
    })
  }, [])

  const fire = useCallback(() => {
    if (!running) return
    if (energy < FIRE_ENERGY_COST) {
      setFeed("ENERGY DEPLETED // RECHARGING")
      return
    }
    setEnergy((value) => value - FIRE_ENERGY_COST)
    const { player, enemy } = arenaRef.current
    if (!enemyActive || distanceBetween(player, enemy) > FIRE_RANGE) {
      setFeed("BURST MISSED // TARGET OUT OF RANGE")
      return
    }
    setEnemyHealth((value) => Math.max(0, value - FIRE_DAMAGE))
    setScore((value) => value + HIT_SCORE)
    setFeed(`BURST HIT // VEX -${FIRE_DAMAGE}`)
  }, [running, energy, enemyActive])

  const useAbility = useCallback((id: AbilityId) => {
    const ability = ABILITIES[id]
    if (!running || (cooldowns[id] ?? 0) > 0) return
    if (energy < ability.energyCost) {
      setFeed(`${ability.label} NEEDS ${ability.energyCost} ENERGY`)
      return
    }
    setEnergy((value) => value - ability.energyCost)
    setCooldowns((current) => ({ ...current, [id]: ability.cooldown }))

    if (id === "blink") {
      arenaRef.current.blinkRequested = true
      setFeed("BLINK // REPOSITIONED")
    }
    if (id === "barrier") {
      barrierUntilRef.current = Date.now() + BARRIER_DURATION_MS
      setFeed("BARRIER ONLINE // STRIKES BLOCKED")
    }
    if (id === "overload") {
      const { player, enemy } = arenaRef.current
      if (enemyActive && distanceBetween(player, enemy) <= OVERLOAD_RANGE) {
        setEnemyHealth((value) => Math.max(0, value - OVERLOAD_DAMAGE))
        setScore((value) => value + OVERLOAD_SCORE)
        setFeed("OVERLOAD // CRITICAL HIT")
      } else {
        setFeed("OVERLOAD WASTED // TARGET TOO FAR")
      }
    }
  }, [running, cooldowns, energy, enemyActive])

  useEffect(() => {
    const heldKeys = heldKeysRef.current

    const syncKeyboard = () => setKeyboard({
      x: Number(heldKeys.has("d")) - Number(heldKeys.has("a")),
      y: Number(heldKeys.has("s")) - Number(heldKeys.has("w")),
      firing: heldKeys.has(" "),
    })

    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase()
      if (key === "escape" || key === "p") {
        if (!event.repeat) togglePause()
        return
      }
      heldKeys.add(key)
      syncKeyboard()
      if (event.repeat) return
      if (key === " ") {
        event.preventDefault()
        fire()
      }
      const abilityId = ABILITY_BY_KEY[key]
      if (abilityId) useAbility(abilityId)
    }

    const handleKeyUp = (event: KeyboardEvent) => {
      heldKeys.delete(event.key.toLowerCase())
      syncKeyboard()
    }

    const handleBlur = () => {
      heldKeys.clear()
      syncKeyboard()
    }

    window.addEventListener("keydown", handleKeyDown)
    window.addEventListener("keyup", handleKeyUp)
    window.addEventListener("blur", handleBlur)
    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      window.removeEventListener("keyup", handleKeyUp)
      window.removeEventListener("blur", handleBlur)
    }
  }, [fire, togglePause, useAbility])

  const handleEnemyStrike = useCallback(() => {
    if (Date.now() < barrierUntilRef.current) {
      setFeed("BARRIER ABSORBED VEX STRIKE")
      return
    }
    setHealth((value) => Math.max(0, value - ENEMY_STRIKE_DAMAGE))
    setFeed(`VEX STRIKE // VITALITY -${ENEMY_STRIKE_DAMAGE}`)
  }, [])

  const handleJoystickMove = useCallback((vector: JoystickVector) => setJoystick(vector), [])
  const handleJoystickRelease = useCallback(() => setJoystick(IDLE_VECTOR), [])

  const restart = useCallback(() => {
    arenaRef.current = createArena()
    barrierUntilRef.current = 0
    setHealth(MAX_HEALTH)
    setEnergy(MAX_ENERGY)
    setEnemyHealth(MAX_HEALTH)
    setEnemyActive(true)
    setScore(0)
    setCooldowns({})
    setJoystick(IDLE_VECTOR)
    setKeyboard(IDLE_KEYBOARD)
    setStatus("playing")
    setFeed("REDEPLOYED // ENCOUNTER ACTIVE")
  }, [])

  return <main className="flex min-h-dvh flex-col bg-[#070b12] text-white">
    <header className="relative z-20 flex items-center justify-between border-b border-white/10 bg-[#0b111b]/90 px-4 py-3 backdrop-blur-xl md:px-8">
      <div className="flex items-center gap-3">
        <Link href="/" aria-label="Back to home" className="flex h-11 w-11 items-center justify-center rounded-lg border border-cyan-300/30 bg-cyan-300/10 text-cyan-300">
          <Swords className="h-4 w-4" />
        </Link>
        <div>
          <p className="text-[10px] font-semibold tracking-[0.28em] text-cyan-300">AUREXIA // FRONTLINE</p>
          <h1 className="text-sm font-semibold">THE HOLLOW DISTRICT</h1>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-[9px] tracking-[0.2em] text-slate-500">SCORE</p>
          <p className="font-mono text-sm text-amber-300">{score.toLocaleString()}</p>
        </div>
        <button
          type="button"
          onClick={togglePause}
          disabled={status === "defeated"}
          aria-label={running ? "Pause game" : "Resume game"}
          className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 disabled:opacity-40"
        >
          {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
      </div>
    </header>

    <div className="relative flex flex-1 flex-col">
      <div className="absolute inset-0">
        <GameWorld
          input={input}
          arena={arenaRef}
          running={running}
          enemyActive={enemyActive}
          onEnemyStrike={handleEnemyStrike}
        />
      </div>

      <div className="pointer-events-none relative z-10 flex flex-1 flex-col justify-between gap-3 p-3 md:grid md:grid-cols-[220px_minmax(0,1fr)_220px] md:gap-4 md:p-5">
        <aside className="pointer-events-auto hidden space-y-3 md:block">
          <p className={panelLabelClassName}>OPERATIVE</p>
          <div className="space-y-4 rounded-2xl border border-cyan-300/20 bg-slate-950/75 p-4 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-300 to-blue-600 text-lg font-bold text-slate-950">AX</div>
              <div>
                <p className="text-sm font-semibold">Axiom-07</p>
                <p className="text-[10px] uppercase tracking-widest text-cyan-300">Vanguard</p>
              </div>
            </div>
            <Meter label="VITALITY" value={health} tone="rose" />
            <Meter label="ENERGY" value={energy} tone="cyan" />
          </div>
        </aside>

        <section className="flex min-h-0 flex-col justify-between gap-3 md:col-start-2">
          <div className="pointer-events-auto space-y-3 rounded-2xl border border-white/10 bg-slate-950/75 p-3 backdrop-blur-md md:hidden">
            <Meter label="VITALITY" value={health} tone="rose" />
            <Meter label="ENERGY" value={energy} tone="cyan" />
            <Meter label="VEX HOSTILE" value={enemyHealth} tone="amber" />
          </div>

          <p aria-live="polite" className="pointer-events-auto rounded-2xl border border-white/10 bg-slate-950/75 px-4 py-3 text-xs text-cyan-200 backdrop-blur-md">
            <span className="mb-1 block text-[9px] tracking-[0.22em] text-slate-500">WORLD FEED</span>
            {feed}
          </p>

          <div className="pointer-events-auto flex flex-col gap-3">
            <div className="grid grid-cols-3 gap-2 md:hidden">
              {ABILITY_LIST.map((ability) => (
                <AbilityButton
                  key={ability.id}
                  ability={ability}
                  cooldownRemaining={cooldowns[ability.id] ?? 0}
                  onUse={() => useAbility(ability.id)}
                />
              ))}
            </div>
            <div className="grid grid-cols-[minmax(0,128px)_minmax(0,1fr)] items-center gap-3 md:hidden">
              <VirtualJoystick onMove={handleJoystickMove} onRelease={handleJoystickRelease} />
              <button
                type="button"
                onClick={fire}
                className="flex min-h-16 items-center justify-center gap-2 rounded-2xl border border-rose-300/50 bg-rose-400 text-sm font-bold tracking-[0.18em] text-slate-950"
              >
                <Crosshair className="h-5 w-5" />
                FIRE
              </button>
            </div>
            <div className="hidden justify-end md:flex">
              <button
                type="button"
                onClick={fire}
                className="flex items-center gap-2 rounded-xl border border-rose-300/50 bg-rose-400 px-8 py-3 text-xs font-bold tracking-[0.2em] text-slate-950"
              >
                <Crosshair className="h-4 w-4" />
                FIRE WEAPON
              </button>
            </div>
          </div>
        </section>

        <aside className="pointer-events-auto hidden space-y-3 md:block">
          <p className={panelLabelClassName}>ABILITIES</p>
          <div className="grid gap-2">
            {ABILITY_LIST.map((ability) => (
              <AbilityButton
                key={ability.id}
                ability={ability}
                cooldownRemaining={cooldowns[ability.id] ?? 0}
                onUse={() => useAbility(ability.id)}
              />
            ))}
          </div>
          <p className={panelLabelClassName}>HOSTILE</p>
          <div className="rounded-2xl border border-rose-300/30 bg-slate-950/75 p-4 backdrop-blur-md">
            <Meter label="VEX HOSTILE" value={enemyHealth} tone="amber" />
          </div>
        </aside>
      </div>

      {status !== "playing" && (
        <GameStatusOverlay
          status={status}
          score={score}
          onResume={togglePause}
          onRestart={restart}
        />
      )}
    </div>
  </main>
}
