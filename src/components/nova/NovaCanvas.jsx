import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import NovaModel from './NovaModel'

/**
 * R3F Canvas wrapper.
 * Used in both the Intro sequence and Hero section.
 *
 * Props:
 *   animationName  — which GLB file stem to load: 'nova_idle' | 'nova_wave' | 'nova_point' | 'nova_fly'
 *                    defaults to 'nova_idle'
 *   style          — optional extra inline styles on the container div
 *   className      — optional extra class names
 */
export default function NovaCanvas({
  animationName = 'nova_idle',
  style,
  className = '',
}) {
  return (
    <div
      className={`w-full h-full ${className}`}
      style={style}
    >
      <Canvas
        camera={{ position: [0, 0.5, 3.2], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: 'transparent' }}
      >
        {/* Ambient fill */}
        <ambientLight intensity={0.6} />

        {/* Key light — warm from above */}
        <directionalLight
          position={[2, 4, 3]}
          intensity={1.4}
          color="#F8F4FF"
        />

        {/* Sakura rim — left pink */}
        <pointLight
          position={[-3, 1, 1]}
          intensity={1.2}
          color="#FFB7C5"
          distance={8}
        />

        {/* Cyan wing-tip fill — right */}
        <pointLight
          position={[3, 0.5, 1]}
          intensity={0.8}
          color="#A8F0FF"
          distance={8}
        />

        {/* Subtle fill from below (bounce light off island) */}
        <pointLight
          position={[0, -2, 2]}
          intensity={0.3}
          color="#C9B8FF"
          distance={6}
        />

        <Suspense fallback={null}>
          <NovaModel animationName={animationName} />
        </Suspense>
      </Canvas>
    </div>
  )
}