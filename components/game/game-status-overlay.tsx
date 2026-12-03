import { Play, RotateCcw } from "lucide-react"

type GameStatusOverlayProps = {
  status: "paused" | "defeated"
  score: number
  onResume: () => void
  onRestart: () => void
}

export function GameStatusOverlay({ status, score, onResume, onRestart }: GameStatusOverlayProps) {
  const defeated = status === "defeated"

  return (
    <div className="pointer-events-auto absolute inset-0 z-30 flex items-center justify-center bg-black/70 p-6 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="game-status-title"
        className="w-full max-w-xs rounded-2xl border border-cyan-300/30 bg-slate-950/95 p-6 text-center"
      >
        <p className={`text-[10px] font-semibold tracking-[0.28em] ${defeated ? "text-rose-300" : "text-cyan-300"}`}>
          {defeated ? "SIGNAL LOST" : "SIMULATION HELD"}
        </p>
        <h2 id="game-status-title" className="mt-2 text-xl font-semibold">
          {defeated ? "Axiom-07 was overwhelmed" : "Encounter paused"}
        </h2>
        <p className="mt-2 text-xs text-slate-400">Score {score.toLocaleString()}</p>
        {defeated ? (
          <button
            type="button"
            onClick={onRestart}
            className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-cyan-300 text-sm font-bold tracking-widest text-slate-950"
          >
            <RotateCcw className="h-4 w-4" />
            REDEPLOY
          </button>
        ) : (
          <button
            type="button"
            onClick={onResume}
            className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-cyan-300 text-sm font-bold tracking-widest text-slate-950"
          >
            <Play className="h-4 w-4" />
            RESUME
          </button>
        )}
      </div>
    </div>
  )
}
