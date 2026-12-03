import { useRef, useState, type PointerEvent } from "react"

const STICK_RADIUS = 44

export type JoystickVector = { x: number; y: number }

type VirtualJoystickProps = {
  onMove: (vector: JoystickVector) => void
  onRelease: () => void
}

export function VirtualJoystick({ onMove, onRelease }: VirtualJoystickProps) {
  const baseRef = useRef<HTMLDivElement>(null)
  const pointerIdRef = useRef<number | null>(null)
  const [knob, setKnob] = useState<JoystickVector>({ x: 0, y: 0 })

  const updateFromPointer = (clientX: number, clientY: number) => {
    const rect = baseRef.current?.getBoundingClientRect()
    if (!rect) return
    const dx = clientX - (rect.left + rect.width / 2)
    const dy = clientY - (rect.top + rect.height / 2)
    const distance = Math.hypot(dx, dy)
    const scale = distance > STICK_RADIUS ? STICK_RADIUS / distance : 1
    const knobPosition = { x: dx * scale, y: dy * scale }
    setKnob(knobPosition)
    onMove({ x: knobPosition.x / STICK_RADIUS, y: knobPosition.y / STICK_RADIUS })
  }

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    pointerIdRef.current = event.pointerId
    event.currentTarget.setPointerCapture(event.pointerId)
    updateFromPointer(event.clientX, event.clientY)
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerId !== pointerIdRef.current) return
    updateFromPointer(event.clientX, event.clientY)
  }

  const handlePointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerId !== pointerIdRef.current) return
    pointerIdRef.current = null
    setKnob({ x: 0, y: 0 })
    onRelease()
  }

  return (
    <div
      ref={baseRef}
      role="img"
      aria-label="Movement joystick. Drag to move Axiom-07."
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      className="pointer-events-auto relative aspect-square w-full max-w-32 touch-none select-none rounded-full border border-cyan-300/30 bg-slate-950/75 backdrop-blur-md"
    >
      <div className="absolute inset-5 rounded-full border border-white/10" />
      <div
        className="absolute left-1/2 top-1/2 h-14 w-14 rounded-full border border-cyan-200/50 bg-cyan-300/25"
        style={{ transform: `translate(calc(-50% + ${knob.x}px), calc(-50% + ${knob.y}px))` }}
      />
    </div>
  )
}
