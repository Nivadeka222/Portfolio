import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import NovaModel from './NovaModel'

export default function NovaCanvas({ animationName = 'nova_idle', style, className = '' }) {
  return (
    <div className={`w-full h-full ${className}`} style={style}>
      <Canvas camera={{ position: [0, 0.5, 3.2], fov: 45 }} gl={{ alpha: true, antialias: true }} style={{ background: 'transparent' }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[2, 4, 3]} intensity={1.4} color="#F8F4FF" />
        <pointLight position={[-3, 1, 1]} intensity={1.2} color="#FFB7C5" distance={8} />
        <pointLight position={[3, 0.5, 1]} intensity={0.8} color="#A8F0FF" distance={8} />
        <pointLight position={[0, -2, 2]} intensity={0.3} color="#C9B8FF" distance={6} />
        <Suspense fallback={null}>
          <NovaModel animationName={animationName} />
        </Suspense>
      </Canvas>
    </div>
  )
}