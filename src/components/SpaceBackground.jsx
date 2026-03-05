import { useRef, useMemo, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import * as THREE from 'three'

// Simple particle field
const ParticleField = ({ count = 100 }) => {
  const points = useRef()
  
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10
    }
    return pos
  }, [count])

  useFrame((state) => {
    if (points.current) {
      points.current.rotation.y = state.clock.elapsedTime * 0.01
    }
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#00d4aa"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  )
}

// Main scene
const Scene = ({ mousePosition }) => {
  const groupRef = useRef()

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        (mousePosition.x / window.innerWidth - 0.5) * 0.5,
        0.02
      )
    }
  })

  return (
    <group ref={groupRef}>
      <Stars 
        radius={80} 
        depth={50} 
        count={500} 
        factor={4} 
        saturation={0} 
        fade 
        speed={0.5}
      />
      <ParticleField count={80} />
      <ambientLight intensity={0.2} />
    </group>
  )
}

// Error boundary for canvas
const CanvasWrapper = ({ children }) => {
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    const handleError = () => setHasError(true)
    window.addEventListener('error', handleError)
    return () => window.removeEventListener('error', handleError)
  }, [])

  if (hasError) {
    return (
      <div className="fixed inset-0 bg-[#0a0a0f] -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-[#00d4aa]/5 via-transparent to-[#7c3aed]/5"></div>
        <div className="absolute top-0 left-0 w-full h-full opacity-30">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-[#00d4aa] rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: Math.random() * 0.5,
              }}
            />
          ))}
        </div>
      </div>
    )
  }

  return children
}

const SpaceBackground = ({ mousePosition }) => {
  const [webglSupported, setWebglSupported] = useState(true)

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas')
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
      if (!gl) setWebglSupported(false)
    } catch {
      setWebglSupported(false)
    }
  }, [])

  if (!webglSupported) {
    return (
      <div className="fixed inset-0 bg-[#0a0a0f] -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-[#00d4aa]/5 via-transparent to-[#7c3aed]/5"></div>
      </div>
    )
  }

  return (
    <CanvasWrapper>
      <div className="canvas-container">
        <Canvas
          camera={{ position: [0, 0, 10], fov: 60 }}
          dpr={[1, 1.5]}
          gl={{ antialias: false, alpha: true }}
          onError={() => setWebglSupported(false)}
        >
          <Scene mousePosition={mousePosition} />
        </Canvas>
      </div>
    </CanvasWrapper>
  )
}

export default SpaceBackground
