import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'

/**
 * WingsModel — loads wings.glb (separate from Nova's body) and
 * applies sakura pink blades + soft cyan emissive glow strips.
 * Animated entirely in code via useFrame — no baked animation.
 *
 * Note: position/scale are controlled entirely by the parent
 * (NovaCanvas via wingPosition/wingScale props on the wrapping
 * <group>). This component only owns its own breathing pulse —
 * it never sets position or rotation, to avoid fighting the
 * parent's transform and causing visible drift/sway.
 */
export default function WingsModel(props) {
  const group = useRef()
  const { scene } = useGLTF('/assets/nova/wings.glb')

  const clonedScene = useMemo(() => {
    const cloned = scene.clone(true)

    // Recenter on X so the model's own pivot doesn't fight wingPosition.
    // Many Blender exports keep the origin at world 0,0,0 instead of
    // the mesh's actual center, which makes "position X=0" look off-center.
    const box = new THREE.Box3().setFromObject(cloned)
    const center = box.getCenter(new THREE.Vector3())
    cloned.position.x -= center.x

    return cloned
  }, [scene])

  // Apply wing materials: solid sakura pink blades, cyan emissive strips
  useEffect(() => {
    clonedScene.traverse((child) => {
      if (!child.isMesh) return

      child.castShadow = true

      const name = child.name.toLowerCase()
      const isGlowStrip =
        name.includes('glow') ||
        name.includes('strip') ||
        name.includes('cyan') ||
        name.includes('light')

      if (isGlowStrip) {
        child.material = new THREE.MeshStandardMaterial({
          color: '#A8F0FF',
          emissive: '#A8F0FF',
          emissiveIntensity: 1.4,
          metalness: 0.1,
          roughness: 0.3,
          toneMapped: false,
        })
      } else {
        child.material = new THREE.MeshStandardMaterial({
          color: '#FFB7C5',
          metalness: 0.2,
          roughness: 0.5,
        })
      }
    })
  }, [clonedScene])

  // Gentle breathing pulse on the glow strips only.
  // No position, rotation, or scale changes on the group itself —
  // that's fully owned by the parent to avoid drift/sway.
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    const pulse = 1.2 + Math.sin(t * 1.4) * 0.3
    clonedScene.traverse((child) => {
      if (child.isMesh && child.material?.emissive) {
        child.material.emissiveIntensity = pulse
      }
    })
  })

  return <primitive ref={group} object={clonedScene} {...props} />
}

useGLTF.preload('/assets/nova/wings.glb')