import { useEffect, useRef } from 'react'
import { useGLTF, useAnimations } from '@react-three/drei'
import { SkeletonUtils } from 'three-stdlib'
import * as THREE from 'three'

// Material color tokens
const COLORS = {
  WHITE_PANELS:  '#F8F4FF',  // pearl white — dominant suit
  DARK_JOINTS:   '#1A1A2E',  // near black — joints/gaps
  WING_PINK:     '#FFB7C5',  // sakura pink — wings only
  WING_CYAN:     '#A8F0FF',  // soft cyan — wing glow strips
}

// Mesh name patterns → color assignment
// Adjust these patterns to match your actual GLB mesh names from Blender.
// The fallback logic handles anything not explicitly matched.
function getMaterialForMesh(meshName) {
  const name = meshName.toLowerCase()

  if (name.includes('wing')) {
    // Wing glow strips get cyan; main wing surfaces get pink
    if (name.includes('glow') || name.includes('strip') || name.includes('tip')) {
      return { color: COLORS.WING_CYAN, emissive: COLORS.WING_CYAN, emissiveIntensity: 0.4 }
    }
    return { color: COLORS.WING_PINK, emissive: '#FF6B8A', emissiveIntensity: 0.08 }
  }

  if (
    name.includes('joint') ||
    name.includes('gap') ||
    name.includes('dark') ||
    name.includes('black') ||
    name.includes('secondary')
  ) {
    return { color: COLORS.DARK_JOINTS, emissive: '#000000', emissiveIntensity: 0 }
  }

  // Default: pearl white armor panels
  return { color: COLORS.WHITE_PANELS, emissive: '#C9B8FF', emissiveIntensity: 0.04 }
}

/**
 * NovaModel
 *
 * Props:
 *   animationName — GLB file stem to load, e.g. 'nova_idle', 'nova_wave', 'nova_point', 'nova_fly'
 *                   File must be at /assets/nova/{animationName}.glb
 *   scale         — Three.js scale (default [1,1,1])
 *   position      — Three.js position (default [0,0,0])
 */
export default function NovaModel({
  animationName = 'nova_idle',
  scale = [1, 1, 1],
  position = [0, -1.2, 0],
}) {
  const gltfPath = `/assets/nova/${animationName}.glb`
  const { scene, animations } = useGLTF(gltfPath)

  // Clone scene so multiple instances don't share skeleton state
  const clonedScene = useRef(null)
  if (!clonedScene.current) {
    clonedScene.current = SkeletonUtils.clone(scene)
  }

  const groupRef = useRef()
  const { actions, names } = useAnimations(animations, clonedScene.current)

  // Apply materials
  useEffect(() => {
    clonedScene.current.traverse(node => {
      if (!node.isMesh) return

      const { color, emissive, emissiveIntensity } = getMaterialForMesh(node.name)

      node.material = new THREE.MeshStandardMaterial({
        color: new THREE.Color(color),
        emissive: new THREE.Color(emissive),
        emissiveIntensity,
        roughness: 0.75,
        metalness: 0.15,
      })

      node.castShadow = true
      node.receiveShadow = false
    })
  }, [animationName])

  // Play animation
  useEffect(() => {
    if (!names.length) return
    const action = actions[names[0]]
    if (action) {
      action.reset().fadeIn(0.4).play()
    }
    return () => {
      if (action) action.fadeOut(0.4)
    }
  }, [actions, names])

  return (
    <group ref={groupRef} position={position} scale={scale}>
      <primitive object={clonedScene.current} />
    </group>
  )
}

// Preload common GLBs
useGLTF.preload('/assets/nova/nova_idle.glb')
useGLTF.preload('/assets/nova/nova_wave.glb')