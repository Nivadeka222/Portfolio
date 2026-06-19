import { useEffect, useRef, useMemo } from 'react'
import { useGLTF, useAnimations } from '@react-three/drei'
import { SkeletonUtils } from 'three-stdlib'
import * as THREE from 'three'

/**
 * Assigns material based on mesh name. Uses the same proven pattern as
 * Hero.jsx / Contact.jsx: white body (#F8F4FF), dark joints (#1A1A2E).
 * Substring matching kept for 'joint','gap','black','dark','secondary'
 * which covers most Blender/Mixamo exports. Everything else gets white.
 *
 * NOTE: console.log kept intentionally — check devtools for actual mesh
 * names and refine the matching logic if needed.
 */
function getMaterial(meshName, opacity = 1) {
  const n = meshName.toLowerCase()
  const isDark =
    n.includes('joint') || n.includes('gap') ||
    n.includes('black') || n.includes('dark') || n.includes('secondary')

  return new THREE.MeshStandardMaterial({
    color: isDark ? '#1A1A2E' : '#F8F4FF',
    emissive: isDark ? '#000000' : '#C9B8FF',
    emissiveIntensity: isDark ? 0 : 0.04,
    roughness: 0.45,
    metalness: 0.15,
    envMapIntensity: 0.8,
    transparent: opacity < 1,
    opacity,
  })
}

export default function NovaModel({
  animationName = 'nova_idle',
  position = [0, -1.2, 0],
  scale = [1, 1, 1],
  opacity = 1,
}) {
  const { scene, animations } = useGLTF(`/assets/nova/${animationName}.glb`)
  const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
  const groupRef = useRef()
  const { actions, names } = useAnimations(animations, cloned)

  // Apply materials — rerun when opacity changes
  useEffect(() => {
    cloned.traverse(node => {
      if (!node.isMesh) return
      console.log('MESH NAME:', node.name)
      node.material = getMaterial(node.name, opacity)
      node.castShadow = false
      node.receiveShadow = false
    })
  }, [cloned, animationName, opacity])

  useEffect(() => {
    if (!names.length) return
    const action = actions[names[0]]
    if (action) action.reset().fadeIn(0.4).play()
    return () => { if (action) action.fadeOut(0.3) }
  }, [actions, names])

  return (
    <group ref={groupRef} position={position} scale={scale}>
      <primitive object={cloned} />
    </group>
  )
}

useGLTF.preload('/assets/nova/nova_idle.glb')
useGLTF.preload('/assets/nova/nova_wave.glb')