import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { RoundedBox, ContactShadows, Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'

// All models are built from optimised primitives in code (no large downloads).
// To use real GLB files later, load them with drei's useGLTF in place of these components.
const GROUND = -0.9

function panelTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256
  const x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 256, 256)
  g.addColorStop(0, '#1a45a0'); g.addColorStop(1, '#0a1a4a'); x.fillStyle = g; x.fillRect(0, 0, 256, 256)
  x.strokeStyle = 'rgba(170,205,255,.5)'; x.lineWidth = 2
  for (let i = 0; i <= 256; i += 32) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 256); x.stroke(); x.beginPath(); x.moveTo(0, i); x.lineTo(256, i); x.stroke() }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t
}

function House() {
  const tex = useMemo(panelTexture, [])
  const roof = useMemo(() => {
    const s = new THREE.Shape(); s.moveTo(-1.35, 0); s.lineTo(1.35, 0); s.lineTo(0, 0.85); s.closePath()
    const g = new THREE.ExtrudeGeometry(s, { depth: 1.95, bevelEnabled: false }); g.translate(0, 0, -0.975); return g
  }, [])
  const panels = []
  for (const a of [-0.36, 0.36]) for (const b of [-0.46, 0.46]) panels.push([a, 0.02, b])
  return (
    <group position={[-1.5, GROUND, 0]}>
      <mesh position={[0, 0.6, 0]} castShadow receiveShadow><boxGeometry args={[2.3, 1.2, 1.7]} /><meshStandardMaterial color="#eef2fb" roughness={0.7} /></mesh>
      <mesh position={[0, 1.2, 0]} geometry={roof} castShadow receiveShadow><meshStandardMaterial color="#1b2b63" roughness={0.6} /></mesh>
      <mesh position={[-0.55, 0.38, 0.86]}><boxGeometry args={[0.42, 0.76, 0.03]} /><meshStandardMaterial color="#0B1736" /></mesh>
      {[0.35, 0.85].map((x) => <mesh key={x} position={[x, 0.65, 0.86]}><boxGeometry args={[0.38, 0.4, 0.03]} /><meshStandardMaterial color="#ffd978" emissive="#ffc928" emissiveIntensity={0.9} /></mesh>)}
      <group position={[0.691, 1.2 + 0.45 + 0.205, 0]} rotation={[0, 0, -0.5617]}>
        {panels.map((p, i) => <mesh key={i} position={p} castShadow><boxGeometry args={[0.68, 0.035, 0.84]} /><meshStandardMaterial map={tex} metalness={0.6} roughness={0.22} /></mesh>)}
      </group>
    </group>
  )
}

function Inverter() {
  return (
    <group position={[1.75, 0.8, 0.08]}>
      <mesh position={[0, -0.1, -0.2]} receiveShadow><boxGeometry args={[1.5, 2.2, 0.1]} /><meshStandardMaterial color="#1d2c63" roughness={0.8} /></mesh>
      <RoundedBox args={[0.9, 1.1, 0.3]} radius={0.05} smoothness={4} castShadow><meshStandardMaterial color="#eef2fb" metalness={0.35} roughness={0.35} /></RoundedBox>
      <mesh position={[0, 0.5, 0.0]}><boxGeometry args={[0.92, 0.07, 0.32]} /><meshStandardMaterial color="#FFC928" metalness={0.4} roughness={0.35} /></mesh>
      <mesh position={[0, 0.12, 0.152]}><boxGeometry args={[0.72, 0.52, 0.02]} /><meshStandardMaterial color="#0B1736" roughness={0.25} metalness={0.5} /></mesh>
      <mesh position={[0, 0.22, 0.165]}><boxGeometry args={[0.46, 0.14, 0.01]} /><meshStandardMaterial color="#1677FF" emissive="#1677FF" emissiveIntensity={1.4} toneMapped={false} /></mesh>
      {[['#3be37a', -0.2], ['#FFC928', 0], ['#1677FF', 0.2]].map(([c, x]) => <mesh key={x} position={[x, 0.02, 0.165]}><sphereGeometry args={[0.032, 12, 12]} /><meshStandardMaterial color={c} emissive={c} emissiveIntensity={1.6} toneMapped={false} /></mesh>)}
      {[0, 1, 2, 3, 4].map((i) => <mesh key={i} position={[0, -0.28 - i * 0.07, 0.152]}><boxGeometry args={[0.6, 0.03, 0.01]} /><meshStandardMaterial color="#9aa6c4" /></mesh>)}
    </group>
  )
}

function Battery() {
  const bolt = useMemo(() => {
    const s = new THREE.Shape(); s.moveTo(0.06, 0.2); s.lineTo(-0.12, -0.02); s.lineTo(-0.01, -0.02); s.lineTo(-0.05, -0.22); s.lineTo(0.13, 0.02); s.lineTo(0.02, 0.02); s.closePath()
    return new THREE.ExtrudeGeometry(s, { depth: 0.01, bevelEnabled: false })
  }, [])
  return (
    <group position={[1.75, GROUND + 0.375, 0.3]}>
      <RoundedBox args={[1.0, 0.75, 0.5]} radius={0.04} smoothness={4} castShadow receiveShadow><meshStandardMaterial color="#173070" metalness={0.45} roughness={0.4} /></RoundedBox>
      <mesh position={[0, 0.04, 0.252]}><boxGeometry args={[0.82, 0.38, 0.01]} /><meshStandardMaterial color="#f4f7fc" roughness={0.5} /></mesh>
      <mesh geometry={bolt} position={[-0.22, 0.04, 0.262]} scale={1.1}><meshStandardMaterial color="#FFC928" emissive="#FFC928" emissiveIntensity={0.4} /></mesh>
      <mesh position={[0.15, 0.04, 0.262]}><boxGeometry args={[0.4, 0.06, 0.005]} /><meshStandardMaterial color="#1677FF" /></mesh>
      <mesh position={[0.15, -0.06, 0.262]}><boxGeometry args={[0.3, 0.04, 0.005]} /><meshStandardMaterial color="#9aa6c4" /></mesh>
      <mesh position={[-0.3, 0.42, 0]}><cylinderGeometry args={[0.07, 0.07, 0.1, 20]} /><meshStandardMaterial color="#FFC928" metalness={0.8} roughness={0.25} /></mesh>
      <mesh position={[0.3, 0.42, 0]}><cylinderGeometry args={[0.07, 0.07, 0.1, 20]} /><meshStandardMaterial color="#d7dde9" metalness={0.85} roughness={0.25} /></mesh>
      <mesh position={[0, 0.4, 0]} rotation={[0, 0, 0]}><boxGeometry args={[0.36, 0.05, 0.14]} /><meshStandardMaterial color="#0B1736" /></mesh>
    </group>
  )
}

function Trail({ points, speed = 0.22 }) {
  const curve = useMemo(() => new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))), [points])
  const tube = useMemo(() => new THREE.TubeGeometry(curve, 64, 0.012, 8, false), [curve])
  const pulses = useRef([])
  useFrame((s) => pulses.current.forEach((m, i) => { if (m) m.position.copy(curve.getPoint((s.clock.elapsedTime * speed + i / 3) % 1)) }))
  return (
    <group>
      <mesh geometry={tube}><meshBasicMaterial color="#3b9bff" transparent opacity={0.35} toneMapped={false} /></mesh>
      {[0, 1, 2].map((i) => <mesh key={i} ref={(m) => (pulses.current[i] = m)}><sphereGeometry args={[0.045, 12, 12]} /><meshBasicMaterial color="#7cc0ff" toneMapped={false} /></mesh>)}
    </group>
  )
}
const T1 = [[-0.75, 0.9, 0.5], [-0.2, 1.55, 0.9], [0.9, 1.4, 0.7], [1.75, 1.22, 0.2]]
const T2 = [[2.2, 0.4, 0.2], [2.6, 0.15, 0.4], [2.6, -0.1, 0.45], [2.25, -0.2, 0.35]]

function Sun({ position }) {
  const ring = useRef()
  useFrame((s) => { ring.current.rotation.z = s.clock.elapsedTime * 0.25 })
  return (
    <group position={position} ref={ring}>
      <mesh><sphereGeometry args={[0.34, 32, 32]} /><meshBasicMaterial color="#FFC928" toneMapped={false} /></mesh>
      <mesh><torusGeometry args={[0.6, 0.012, 8, 64]} /><meshBasicMaterial color="#FFC928" transparent opacity={0.6} /></mesh>
      <mesh><torusGeometry args={[0.85, 0.008, 8, 64]} /><meshBasicMaterial color="#FFC928" transparent opacity={0.3} /></mesh>
    </group>
  )
}

function Rig({ children }) {
  const g = useRef()
  useFrame((s, dt) => {
    const m = THREE.MathUtils.damp, t = s.clock.elapsedTime, w = s.size.width
    g.current.rotation.y = m(g.current.rotation.y, -0.3 + s.pointer.x * 0.22 + Math.sin(t * 0.4) * 0.04, 3, dt)
    g.current.rotation.x = m(g.current.rotation.x, 0.04 - s.pointer.y * 0.05, 3, dt)
    s.camera.position.z = m(s.camera.position.z, w < 520 ? 12.5 : w < 900 ? 10 : 9, 3, dt)
    s.camera.lookAt(0, 0.35, 0)
  })
  return <group ref={g}>{children}</group>
}

export default function HeroScene3D({ active = true }) {
  const mobile = typeof window !== 'undefined' && window.innerWidth < 768
  const sun = [-2.9, 2.7, -1.6]
  return (
    <Canvas shadows={!mobile} dpr={[1, mobile ? 1.25 : 1.75]} frameloop={active ? 'always' : 'never'} camera={{ position: [0, 1.1, 9], fov: 35 }} gl={{ antialias: !mobile, alpha: true, powerPreference: 'high-performance' }}>
      <ambientLight intensity={0.45} />
      <directionalLight position={sun} intensity={2.4} color="#fff1cf" castShadow shadow-mapSize={[mobile ? 512 : 1024, mobile ? 512 : 1024]} shadow-camera-left={-5} shadow-camera-right={5} shadow-camera-top={5} shadow-camera-bottom={-5} shadow-bias={-0.0006} />
      <pointLight position={[3.5, 1, 3]} intensity={10} color="#1677FF" />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={2.2} position={[0, 5, -4]} scale={[10, 4, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#1677FF" position={[5, 1, 3]} scale={[3, 4, 1]} />
      </Environment>
      <Rig>
        <mesh position={[0, GROUND - 0.06, 0]} receiveShadow><cylinderGeometry args={[4, 4, 0.12, 64]} /><meshStandardMaterial color="#14275f" roughness={0.9} /></mesh>
        <House /><Inverter /><Battery />
        <Trail points={T1} /><Trail points={T2} speed={0.3} />
        <Sun position={sun} />
        <ContactShadows position={[0, GROUND + 0.001, 0]} opacity={0.5} scale={10} blur={2.4} far={3} />
      </Rig>
    </Canvas>
  )
}
