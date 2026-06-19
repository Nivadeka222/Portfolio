// src/components/intro/IntroScene3D.jsx
// Nebula: centered fullscreen quad — covers entire canvas with correct aspect ratio.
// Nova materializes during phase 3, waves in phase 4, camera pushes in phase 5.

import { useRef, useEffect, useMemo, useState, Suspense } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import NovaModel from "../nova/NovaModel";

// ─── Nebula Video Background ──────────────────────────────────────────────────
// Uses a fullscreen plane sized to EXACTLY cover the viewport at z=-5.
// The plane aspect matches the video aspect via UV repeat/offset — like CSS object-fit:cover.
export function NebulaBackground() {
  const meshRef = useRef();
  const matRef = useRef();
  const { viewport, size } = useThree();

  useEffect(() => {
    const video = document.createElement("video");
    video.src = "/assets/nebula.webm";
    video.loop = true;
    video.muted = true;
    video.playsInline = true;
    video.crossOrigin = "anonymous";

    const texture = new THREE.VideoTexture(video);
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.format = THREE.RGBAFormat;

    // Once we know video dimensions, apply cover-fit UV correction
    const applyFit = () => {
      const videoAspect = video.videoWidth / video.videoHeight;
      const screenAspect = size.width / size.height;

      if (videoAspect > screenAspect) {
        // Video is wider than screen — crop sides
        const scaleX = screenAspect / videoAspect;
        texture.repeat.set(scaleX, 1);
        texture.offset.set((1 - scaleX) / 2, 0);
      } else {
        // Video is taller than screen — crop top/bottom
        const scaleY = videoAspect / screenAspect;
        texture.repeat.set(1, scaleY);
        texture.offset.set(0, (1 - scaleY) / 2);
      }

      texture.needsUpdate = true;
      if (matRef.current) matRef.current.map = texture;
    };

    const tryPlay = () => {
      video.play().catch(() => {});
      applyFit();
    };

    video.addEventListener("canplay", tryPlay, { once: true });
    video.load();

    // Fallback if video never loads — show gradient color only
    const fallbackTimer = setTimeout(() => {
      if (!video.readyState) {
        if (matRef.current) matRef.current.color = new THREE.Color("#1A0A2E");
      }
    }, 3000);

    return () => {
      clearTimeout(fallbackTimer);
      video.pause();
      video.src = "";
      texture.dispose();
    };
  }, [size]);

  // Slow subtle opacity pulse
  useFrame(({ clock }) => {
    if (matRef.current) {
      matRef.current.opacity = 0.8 + Math.sin(clock.getElapsedTime() * 0.3) * 0.05;
    }
  });

  return (
    // Plane exactly covers viewport — sized to viewport units at z=-5
    <mesh ref={meshRef} position={[0, 0, -5]}>
      <planeGeometry args={[viewport.width + 0.1, viewport.height + 0.1]} />
      <meshBasicMaterial
        ref={matRef}
        color="#0D0A1E"
        transparent
        opacity={0.85}
        depthWrite={false}
      />
    </mesh>
  );
}

// ─── Pulsing Center Star ──────────────────────────────────────────────────────
export function CenterStar({ phase }) {
  const meshRef = useRef();
  const glowRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (meshRef.current) {
      // Phase 0–1: pulsing star
      if (phase === 0 || phase === 1) {
        const pulse = 1 + Math.sin(t * 2.2) * 0.25;
        meshRef.current.scale.setScalar(pulse);
        meshRef.current.material.opacity = 0.9 + Math.sin(t * 2.2) * 0.1;
      }

      // Phase 2: expansion
      if (phase === 2) {
        const expand = THREE.MathUtils.lerp(meshRef.current.scale.x, 18, 0.04);
        meshRef.current.scale.setScalar(expand);
        meshRef.current.material.opacity = Math.max(0, meshRef.current.material.opacity - 0.015);
      }
    }

    if (glowRef.current) {
      const gScale = 1 + Math.sin(t * 1.6) * 0.15;
      glowRef.current.scale.setScalar(gScale * (phase === 2 ? 3 : 1));
      glowRef.current.material.opacity = (0.15 + Math.sin(t * 1.6) * 0.05) * (phase === 2 ? 0.3 : 1);
    }
  });

  if (phase > 2) return null;

  return (
    <group position={[0, 0, 0]}>
      {/* Core */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshBasicMaterial color="#FFE8A3" transparent opacity={0.9} />
      </mesh>
      {/* Outer glow */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[0.22, 16, 16]} />
        <meshBasicMaterial color="#FFB7C5" transparent opacity={0.15} side={THREE.BackSide} />
      </mesh>
    </group>
  );
}

// ─── Particle Burst ────────────────────────────────────────────────────────────
export function ParticleBurst({ phase, count = 3000 }) {
  const pointsRef = useRef();
  const COUNT = count;

  const { positions, targets, colors } = useMemo(() => {
    const pos = new Float32Array(COUNT * 3);
    const tgt = new Float32Array(COUNT * 3);
    const col = new Float32Array(COUNT * 3);

    const whiteColor = new THREE.Color("#FFFFFF");
    const goldColor = new THREE.Color("#FFE8A3");
    const pinkColor = new THREE.Color("#FFB7C5");

    for (let i = 0; i < COUNT; i++) {
      // Start at center
      pos[i * 3] = (Math.random() - 0.5) * 0.05;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 0.05;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 0.05;

      // Target: random sphere surface
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 3 + Math.random() * 4;
      tgt[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      tgt[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      tgt[i * 3 + 2] = r * Math.cos(phi);

      // Color: mostly white/gold dust, some pink accents
      const pick = Math.random();
      const c = pick < 0.45 ? whiteColor : pick < 0.85 ? goldColor : pinkColor;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, targets: tgt, colors: col };
  }, []);

  const progressRef = useRef(0);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    const pos = pointsRef.current.geometry.attributes.position.array;

    // Phase 2: burst outward
    if (phase === 2) {
      progressRef.current = Math.min(1, progressRef.current + delta * 0.55);
    }
    // Phase 3: converge inward (particles form Nova)
    else if (phase === 3) {
      progressRef.current = Math.max(0, progressRef.current - delta * 0.4);
    }
    // Phase 4+: particles fully converged, fade out
    else if (phase >= 4) {
      progressRef.current = Math.max(0, progressRef.current - delta * 0.8);
    }

    const p = progressRef.current;
    const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;

    for (let i = 0; i < COUNT; i++) {
      pos[i * 3] = positions[i * 3] + (targets[i * 3] - positions[i * 3]) * ease;
      pos[i * 3 + 1] = positions[i * 3 + 1] + (targets[i * 3 + 1] - positions[i * 3 + 1]) * ease;
      pos[i * 3 + 2] = positions[i * 3 + 2] + (targets[i * 3 + 2] - positions[i * 3 + 2]) * ease;
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;

    // Fade out as particles converge
    if (phase === 2) {
      pointsRef.current.material.opacity = 0.75;
    } else if (phase === 3) {
      pointsRef.current.material.opacity = Math.max(0.1, progressRef.current * 0.75);
    } else if (phase >= 4) {
      pointsRef.current.material.opacity = Math.max(0, progressRef.current * 0.3);
    }
  });

  if (phase < 2) return null;

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} count={COUNT} itemSize={3} />
        <bufferAttribute attach="attributes-color" array={colors} count={COUNT} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        vertexColors
        size={0.025}
        transparent
        opacity={0.75}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

// ─── Ambient Fireflies ─────────────────────────────────────────────────────────
export function Fireflies({ visible, count = 50 }) {
  if (!visible) return null;
  return (
    <Sparkles
      count={count}
      scale={[10, 8, 5]}
      size={3}
      speed={0.2}
      color="#FFE8A3"
      opacity={0.55}
    />
  );
}

// ─── God-Ray SpotLight from above ─────────────────────────────────────────────
export function GodRaySpot({ phase }) {
  const lightRef = useRef();
  const targetIntensity = phase >= 3 ? 4.0 : 0;

  useFrame(() => {
    if (lightRef.current) {
      lightRef.current.intensity = THREE.MathUtils.lerp(
        lightRef.current.intensity,
        targetIntensity,
        0.03
      );
    }
  });

  return (
    <spotLight
      ref={lightRef}
      position={[0, 8, 2]}
      angle={0.3}
      penumbra={0.8}
      intensity={0}
      color="#F8F4FF"
      distance={20}
      castShadow={false}
    />
  );
}

// ─── Nova in intro (fade in during phase 3) ──────────────────────────────────
export function IntroNova({ phase, animationName = 'nova_idle' }) {
  const opacityRef = useRef(0);
  const [opacity, setOpacity] = useState(0);

  useFrame((_, delta) => {
    let target = 0;
    if (phase >= 3) target = 1;

    opacityRef.current = THREE.MathUtils.lerp(opacityRef.current, target, delta * 1.5);
    // Only trigger re-render when opacity changes meaningfully
    const rounded = Math.round(opacityRef.current * 100) / 100;
    if (Math.abs(rounded - opacity) > 0.01) {
      setOpacity(rounded);
    }
  });

  if (phase < 3 && opacity < 0.01) return null;

  return (
    <Suspense fallback={null}>
      <NovaModel
        animationName={animationName}
        position={[0, -1.6, 0]}
        scale={[1.1, 1.1, 1.1]}
        opacity={opacity}
      />
    </Suspense>
  );
}



// ─── Intro Camera Controller ──────────────────────────────────────────────────
// Animates camera position + fov for the push-in during phase 5.
export function IntroCamera({ phase }) {
  const { camera } = useThree();

  // Default camera state
  const defaultPos = useMemo(() => new THREE.Vector3(0, 0.5, 6), []);
  const defaultFov = 50;

  // Push-in target: close-up on Nova's head (fills ~50% viewport height)
  const closeUpPos = useMemo(() => new THREE.Vector3(0, 0.8, 2.2), []);
  const closeUpFov = 32;

  const currentPos = useRef(new THREE.Vector3(0, 0.5, 6));

  useFrame((_, delta) => {
    const isCloseUp = phase >= 5;
    const targetPos = isCloseUp ? closeUpPos : defaultPos;
    const targetFov = isCloseUp ? closeUpFov : defaultFov;

    // Smooth lerp
    const speed = isCloseUp ? 1.2 : 2.0;
    currentPos.current.lerp(targetPos, delta * speed);
    camera.position.copy(currentPos.current);
    camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, delta * speed);
    camera.updateProjectionMatrix();
  });

  return null;
}

// ─── Lighting ─────────────────────────────────────────────────────────────────
export function LightingRig() {
  return (
    <>
      <ambientLight intensity={0.5} color="#C9B8FF" />
      <pointLight position={[0, 3, 2]} intensity={2.5} color="#FFB7C5" />
      <pointLight position={[-3, -1, 1]} intensity={1.5} color="#A8F0FF" />
    </>
  );
}

// ─── Full Scene (assembled) ────────────────────────────────────────────────────
export default function IntroScene3D({ phase }) {
  return (
    <>
      <NebulaBackground />
      <LightingRig />
      <CenterStar phase={phase} />
      <ParticleBurst phase={phase} />
      <Fireflies visible={phase >= 3} />
    </>
  );
}