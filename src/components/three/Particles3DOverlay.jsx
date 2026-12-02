import React, { Component, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sparkles } from '@react-three/drei'
import * as THREE from 'three'

function SoftPetals3D({ count = 44 }) {
  const meshRef = useRef(null)
  const elapsedRef = useRef(0)
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        x: ((i * 61) % 34) - 17,
        y: ((i * 23) % 18) - 2,
        z: ((i * 19) % 14) - 8,
        speed: 0.42 + (i % 7) * 0.08,
        sway: 0.5 + (i % 5) * 0.22,
        rot: 0.35 + (i % 6) * 0.14,
        scale: i % 3 === 0 ? 0.14 : 0.19,
      })),
    [count],
  )

  useFrame((_, delta) => {
    if (!meshRef.current) return
    elapsedRef.current += Math.min(delta, 0.05)
    const t = elapsedRef.current

    petals.forEach((p, idx) => {
      const y = ((p.y - t * p.speed + 12) % 18) - 4
      const x = p.x + Math.sin(t * p.sway + idx) * 1.15
      dummy.position.set(x, y, p.z)
      dummy.rotation.set(t * p.rot + idx, t * 0.65 + idx, Math.sin(t + idx) * 0.45)
      dummy.scale.setScalar(p.scale)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(idx, dummy.matrix)
    })
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <group>
      <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
        <planeGeometry args={[1.1, 1.5]} />
        <meshBasicMaterial color="#d47269" transparent opacity={0.62} side={THREE.DoubleSide} />
      </instancedMesh>
      <Sparkles count={90} scale={[26, 16, 12]} size={2.8} speed={0.28} color="#c69745" opacity={0.48} />
    </group>
  )
}

class ParticlesErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  render() {
    if (this.state.hasError) return null
    return this.props.children
  }
}

export default function Particles3DOverlay() {
  const [ok, setOk] = React.useState(true)

  React.useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setOk(false)
      return
    }
    try {
      const c = document.createElement('canvas')
      if (!c.getContext('webgl') && !c.getContext('experimental-webgl')) setOk(false)
    } catch {
      setOk(false)
    }
  }, [])

  if (!ok) return null

  return (
    <div className="particles-3d-layer" aria-hidden="true">
      <ParticlesErrorBoundary>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 2, 12], fov: 45 }}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
          style={{ pointerEvents: 'none' }}
        >
          <SoftPetals3D count={44} />
        </Canvas>
      </ParticlesErrorBoundary>
    </div>
  )
}
