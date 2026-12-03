"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { Html, Sky, Stars, Sparkles } from "@react-three/drei"
import { useMemo, useRef, type MutableRefObject } from "react"
import * as THREE from "three"
import { ENEMY_ATTACK_INTERVAL_S, ENEMY_ATTACK_RANGE, type ArenaState } from "@/lib/game/combat-config"

export type PlayerInput = { x: number; y: number; firing: boolean }

const PLAYER_SPEED = 5
const BLINK_DISTANCE = 4
const ARENA_BOUNDS = 18
const ENEMY_SPEED = 2.4
const CAMERA_HEIGHT = 15
const CAMERA_DISTANCE = 18

type ArenaProps = { arena: MutableRefObject<ArenaState>; running: boolean }

function Ground() {
  const trees = useMemo(() => Array.from({ length: 34 }, (_, index) => {
    const angle = (index / 34) * Math.PI * 2
    const radius = 16 + (index % 5) * 4
    return { x: Math.cos(angle) * radius, z: Math.sin(angle) * radius, scale: 0.7 + (index % 4) * 0.16 }
  }), [])
  return <>
    <mesh rotation-x={-Math.PI / 2} receiveShadow>
      <planeGeometry args={[120, 120]} />
      <meshStandardMaterial color="#142b2c" roughness={0.95} />
    </mesh>
    <gridHelper args={[120, 60, "#29615c", "#1c4647"]} position={[0, 0.02, 0]} />
    {trees.map((tree, index) => <group key={index} position={[tree.x, 0, tree.z]} scale={tree.scale}>
      <mesh position={[0, 1.2, 0]} castShadow><cylinderGeometry args={[0.22, 0.34, 2.4, 7]} /><meshStandardMaterial color="#3c2b2a" /></mesh>
      <mesh position={[0, 2.7, 0]} castShadow><coneGeometry args={[1.25, 2.8, 8]} /><meshStandardMaterial color={index % 3 === 0 ? "#1f6d68" : "#24534b"} /></mesh>
      <mesh position={[0, 3.7, 0]} castShadow><coneGeometry args={[0.9, 2.2, 8]} /><meshStandardMaterial color="#2a8576" /></mesh>
    </group>)}
    <mesh position={[0, 0.08, -11]} rotation-x={-Math.PI / 2}><ringGeometry args={[5.8, 6, 48]} /><meshBasicMaterial color="#54e1d0" transparent opacity={0.22} /></mesh>
    <mesh position={[0, 0.1, -11]} rotation-x={-Math.PI / 2}><circleGeometry args={[5.5, 48]} /><meshStandardMaterial color="#1a363c" /></mesh>
    <mesh position={[0, 1.2, -11]}><cylinderGeometry args={[0.8, 1.8, 2.4, 8]} /><meshStandardMaterial color="#3a7e83" emissive="#103f47" emissiveIntensity={0.6} /></mesh>
    <mesh position={[0, 2.8, -11]}><coneGeometry args={[1.5, 2.2, 8]} /><meshStandardMaterial color="#5de0cf" emissive="#153f4b" emissiveIntensity={0.45} /></mesh>
  </>
}

function Player({ input, arena, running }: ArenaProps & { input: PlayerInput }) {
  const group = useRef<THREE.Group>(null)
  const velocity = useMemo(() => new THREE.Vector3(), [])
  const desiredVelocity = useMemo(() => new THREE.Vector3(), [])

  useFrame((_, delta) => {
    const node = group.current
    if (!node) return
    const state = arena.current

    if (running) {
      desiredVelocity.set(input.x * PLAYER_SPEED, 0, input.y * PLAYER_SPEED)
      velocity.lerp(desiredVelocity, 1 - Math.pow(0.001, delta))
      state.player.x += velocity.x * delta
      state.player.z += velocity.z * delta
      if (Math.abs(input.x) + Math.abs(input.y) > 0.05) state.facing = Math.atan2(input.x, input.y)
    }

    if (state.blinkRequested) {
      state.blinkRequested = false
      state.player.x += Math.sin(state.facing) * BLINK_DISTANCE
      state.player.z += Math.cos(state.facing) * BLINK_DISTANCE
    }

    state.player.x = THREE.MathUtils.clamp(state.player.x, -ARENA_BOUNDS, ARENA_BOUNDS)
    state.player.z = THREE.MathUtils.clamp(state.player.z, -ARENA_BOUNDS, ARENA_BOUNDS)
    node.position.set(state.player.x, 0, state.player.z)
    node.rotation.y = state.facing
  })

  return <group ref={group}>
    <mesh position={[0, 1, 0]} castShadow><capsuleGeometry args={[0.45, 1.1, 8, 16]} /><meshStandardMaterial color="#69e6d3" emissive="#164d50" emissiveIntensity={0.55} /></mesh>
    <mesh position={[0, 1.95, 0]} castShadow><sphereGeometry args={[0.38, 16, 16]} /><meshStandardMaterial color="#d2fff7" emissive="#2b877f" emissiveIntensity={0.5} /></mesh>
    <mesh position={[0.52, 1.1, 0.05]} rotation-z={-Math.PI / 2}><cylinderGeometry args={[0.11, 0.11, 1.1, 10]} /><meshStandardMaterial color="#ff718a" emissive="#691f3e" emissiveIntensity={0.5} /></mesh>
    <pointLight color="#5eead4" intensity={2.5} distance={4} position={[0, 1.6, 0]} />
    <Html position={[0, 2.7, 0]} center><div className="rounded-md border border-cyan-200/40 bg-slate-950/80 px-2 py-1 text-[9px] font-bold tracking-widest text-cyan-200">AXIOM-07</div></Html>
  </group>
}

function Hostile({ arena, running, onStrike }: ArenaProps & { onStrike: () => void }) {
  const group = useRef<THREE.Group>(null)
  const lastStrikeAt = useRef(Number.NEGATIVE_INFINITY)

  useFrame(({ clock }, delta) => {
    const node = group.current
    if (!node) return
    const { player, enemy } = arena.current

    if (running) {
      const dx = player.x - enemy.x
      const dz = player.z - enemy.z
      const distance = Math.hypot(dx, dz)
      if (distance > ENEMY_ATTACK_RANGE) {
        const step = Math.min(ENEMY_SPEED * delta, distance)
        enemy.x += (dx / distance) * step
        enemy.z += (dz / distance) * step
      } else if (clock.elapsedTime - lastStrikeAt.current >= ENEMY_ATTACK_INTERVAL_S) {
        lastStrikeAt.current = clock.elapsedTime
        onStrike()
      }
    }

    node.position.set(enemy.x, 0.15 + Math.sin(clock.elapsedTime * 2) * 0.08, enemy.z)
    node.rotation.y += 0.005
  })

  return <group ref={group}>
    <mesh position={[0, 1, 0]} castShadow><icosahedronGeometry args={[0.85, 1]} /><meshStandardMaterial color="#ed5475" emissive="#651b38" emissiveIntensity={0.8} /></mesh>
    <mesh position={[0, 1.9, 0]}><octahedronGeometry args={[0.46]} /><meshStandardMaterial color="#ffb4bd" emissive="#ff3e69" emissiveIntensity={1.1} /></mesh>
    <mesh position={[0.9, 1.2, 0]} rotation-z={-Math.PI / 2}><cylinderGeometry args={[0.12, 0.12, 1.5, 8]} /><meshStandardMaterial color="#7f2849" emissive="#ff416c" emissiveIntensity={0.5} /></mesh>
    <pointLight color="#ff3e69" intensity={2} distance={5} position={[0, 1.3, 0]} />
    <Html position={[0, 2.7, 0]} center><div className="rounded-md border border-rose-300/40 bg-slate-950/80 px-2 py-1 text-[9px] font-bold tracking-widest text-rose-200">VEX // HOSTILE</div></Html>
  </group>
}

function CameraRig({ arena }: { arena: MutableRefObject<ArenaState> }) {
  const target = useMemo(() => new THREE.Vector3(), [])

  useFrame(({ camera }) => {
    const { player } = arena.current
    target.set(player.x, CAMERA_HEIGHT, player.z + CAMERA_DISTANCE)
    camera.position.lerp(target, 0.08)
    camera.lookAt(player.x, 0, player.z)
  })

  return null
}

type GameWorldProps = ArenaProps & {
  input: PlayerInput
  enemyActive: boolean
  onEnemyStrike: () => void
}

export function GameWorld({ input, arena, running, enemyActive, onEnemyStrike }: GameWorldProps) {
  return <Canvas shadows dpr={[1, 1.5]} camera={{ position: [0, CAMERA_HEIGHT, CAMERA_DISTANCE], fov: 42 }} gl={{ antialias: true }}>
    <color attach="background" args={["#081119"]} />
    <fog attach="fog" args={["#081119", 24, 62]} />
    <ambientLight intensity={0.7} color="#8dd8d1" />
    <directionalLight castShadow position={[8, 16, 4]} intensity={2.2} color="#d9fff4" shadow-mapSize={[1024, 1024]} />
    <Sky distance={450000} sunPosition={[-2, 0.2, -1]} turbidity={8} rayleigh={2} mieCoefficient={0.04} mieDirectionalG={0.8} />
    <Stars radius={80} depth={40} count={500} factor={2} saturation={0.3} fade speed={0.2} />
    <Sparkles count={80} scale={[35, 10, 35]} size={1.5} speed={0.25} color="#74e7d8" />
    <Ground />
    <Player input={input} arena={arena} running={running} />
    {enemyActive && <Hostile arena={arena} running={running} onStrike={onEnemyStrike} />}
    <CameraRig arena={arena} />
  </Canvas>
}
