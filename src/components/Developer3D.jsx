import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sphere, Box, Torus } from '@react-three/drei'
import * as THREE from 'three'

// Floating geometric shapes around the character
const FloatingShapes = () => {
  const groupRef = useRef()
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1
    }
  })

  const shapes = useMemo(() => [
    { pos: [2, 1, 0], size: 0.3, color: '#00d4aa', type: 'box' },
    { pos: [-2, 0.5, 1], size: 0.25, color: '#7c3aed', type: 'torus' },
    { pos: [1.5, -1.5, -1], size: 0.2, color: '#00d4aa', type: 'sphere' },
    { pos: [-1.8, -1, -0.5], size: 0.15, color: '#f59e0b', type: 'box' },
    { pos: [0, 2.5, 0.5], size: 0.2, color: '#00d4aa', type: 'torus' },
  ], [])

  return (
    <group ref={groupRef}>
      {shapes.map((shape, i) => (
        <Float key={i} speed={2} rotationIntensity={1} floatIntensity={2}>
          {shape.type === 'box' && (
            <Box position={shape.pos} args={[shape.size, shape.size, shape.size]}>
              <meshStandardMaterial color={shape.color} emissive={shape.color} emissiveIntensity={0.5} />
            </Box>
          )}
          {shape.type === 'torus' && (
            <Torus position={shape.pos} args={[shape.size, 0.05, 16, 32]}>
              <meshStandardMaterial color={shape.color} emissive={shape.color} emissiveIntensity={0.5} wireframe />
            </Torus>
          )}
          {shape.type === 'sphere' && (
            <Sphere position={shape.pos} args={[shape.size, 16, 16]}>
              <meshStandardMaterial color={shape.color} emissive={shape.color} emissiveIntensity={0.3} />
            </Sphere>
          )}
        </Float>
      ))}
    </group>
  )
}

// The Developer Figure - Abstract geometric representation
const DeveloperFigure = ({ mousePosition }) => {
  const groupRef = useRef()
  const headRef = useRef()
  const laptopRef = useRef()

  useFrame((state) => {
    if (groupRef.current) {
      // Gentle floating animation
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
      
      // Mouse follow with smooth lerp
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mousePosition.x * 0.3,
        0.05
      )
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -mousePosition.y * 0.2,
        0.05
      )
    }
    
    // Laptop screen glow pulse
    if (laptopRef.current) {
      laptopRef.current.material.emissiveIntensity = 0.5 + Math.sin(state.clock.elapsedTime * 2) * 0.3
    }
  })

  return (
    <group ref={groupRef}>
      {/* Head - Glowing Sphere */}
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh ref={headRef} position={[0, 1.2, 0]}>
          <sphereGeometry args={[0.6, 32, 32]} />
          <MeshDistortMaterial
            color="#00d4aa"
            emissive="#00d4aa"
            emissiveIntensity={0.4}
            distort={0.2}
            speed={2}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>
        
        {/* Eyes */}
        <mesh position={[-0.2, 1.25, 0.45]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
        <mesh position={[0.2, 1.25, 0.45]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      </Float>

      {/* Body - Abstract shape */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.3, 0.5, 1.2, 8]} />
        <meshStandardMaterial 
          color="#1a1a25" 
          emissive="#00d4aa" 
          emissiveIntensity={0.1}
          roughness={0.3}
          metalness={0.7}
        />
      </mesh>

      {/* Laptop */}
      <group position={[0, -0.3, 0.6]}>
        {/* Laptop base */}
        <mesh position={[0, 0, 0]} rotation={[-0.2, 0, 0]}>
          <boxGeometry args={[1.2, 0.05, 0.8]} />
          <meshStandardMaterial color="#27272a" roughness={0.2} metalness={0.8} />
        </mesh>
        
        {/* Laptop screen */}
        <mesh position={[0, 0.35, -0.35]} rotation={[0.3, 0, 0]}>
          <boxGeometry args={[1.2, 0.8, 0.05]} />
          <meshStandardMaterial color="#0a0a0f" roughness={0.2} />
        </mesh>
        
        {/* Glowing screen content */}
        <mesh ref={laptopRef} position={[0, 0.35, -0.32]} rotation={[0.3, 0, 0]}>
          <planeGeometry args={[1.1, 0.7]} />
          <meshStandardMaterial 
            color="#00d4aa" 
            emissive="#00d4aa" 
            emissiveIntensity={0.5}
          />
        </mesh>
        
        {/* Code lines on screen */}
        {[...Array(5)].map((_, i) => (
          <mesh key={i} position={[-0.4 + (i * 0.2), 0.35, -0.31]} rotation={[0.3, 0, 0]}>
            <planeGeometry args={[0.15, 0.02]} />
            <meshBasicMaterial color="#0a0a0f" />
          </mesh>
        ))}
      </group>

      {/* Arms */}
      <mesh position={[-0.6, 0.1, 0.3]} rotation={[0.3, 0, -0.3]}>
        <cylinderGeometry args={[0.08, 0.08, 0.8, 8]} />
        <meshStandardMaterial color="#1a1a25" roughness={0.3} metalness={0.7} />
      </mesh>
      <mesh position={[0.6, 0.1, 0.3]} rotation={[0.3, 0, 0.3]}>
        <cylinderGeometry args={[0.08, 0.08, 0.8, 8]} />
        <meshStandardMaterial color="#1a1a25" roughness={0.3} metalness={0.7} />
      </mesh>

      {/* Floating particles */}
      {[...Array(20)].map((_, i) => (
        <mesh key={i} position={[
          (Math.random() - 0.5) * 4,
          (Math.random() - 0.5) * 4,
          (Math.random() - 0.5) * 2
        ]}>
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshBasicMaterial color="#00d4aa" opacity={0.6} transparent />
        </mesh>
      ))}
    </group>
  )
}

// Main Scene
const Scene = ({ mousePosition }) => {
  return (
    <>
      {/* Ambient light */}
      <ambientLight intensity={0.3} />
      
      {/* Main directional light */}
      <directionalLight position={[5, 5, 5]} intensity={1} color="#00d4aa" />
      
      {/* Rim light */}
      <pointLight position={[-5, 2, -5]} intensity={0.5} color="#7c3aed" />
      
      {/* Fill light */}
      <pointLight position={[5, -2, 5]} intensity={0.3} color="#ffffff" />

      {/* Developer Figure */}
      <DeveloperFigure mousePosition={mousePosition} />
      
      {/* Floating shapes */}
      <FloatingShapes />
    </>
  )
}

const Developer3D = ({ mousePosition }) => {
  return (
    <div className="w-full h-[400px] lg:h-[500px]">
      <Canvas
        camera={{ position: [0, 0, 4], fov: 50 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <Scene mousePosition={mousePosition} />
      </Canvas>
    </div>
  )
}

export default Developer3D
