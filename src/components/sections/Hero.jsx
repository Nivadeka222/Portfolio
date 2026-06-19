// src/components/sections/Hero.jsx
import { useRef, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF, useAnimations, Float, Sparkles } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";
import { motion } from "framer-motion";
import { fadeUp, staggerChildren } from "../../animations/variants";
import { useIsMobile, useReducedMotion } from "../../hooks/useReducedMotion";

// ─── Repulsion Ring beneath Nova's feet ───────────────────────────────────────
function RepulsionRing() {
  const ringRef = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    // Primary ring — slow pulse outward
    if (ringRef.current) {
      const s = 1 + Math.sin(t * 0.8) * 0.12;
      ringRef.current.scale.set(s, s, s);
      ringRef.current.material.opacity = 0.35 - Math.sin(t * 0.8) * 0.1;
    }

    // Second ring — offset phase
    if (ring2Ref.current) {
      const s2 = 1 + Math.sin(t * 0.8 + 2.1) * 0.18;
      ring2Ref.current.scale.set(s2, s2, s2);
      ring2Ref.current.material.opacity = 0.2 - Math.sin(t * 0.8 + 2.1) * 0.08;
    }

    // Third ring — energy burst, faster
    if (ring3Ref.current) {
      const s3 = 1 + Math.sin(t * 1.4) * 0.25;
      ring3Ref.current.scale.set(s3, s3, s3);
      ring3Ref.current.material.opacity = 0.12 - Math.sin(t * 1.4) * 0.06;
    }
  });

  return (
    <group position={[0.4, -2.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      {/* Core glow disc */}
      <mesh>
        <circleGeometry args={[0.55, 64]} />
        <meshBasicMaterial color="#A8F0FF" transparent opacity={0.08} side={THREE.DoubleSide} />
      </mesh>

      {/* Ring 1 */}
      <mesh ref={ringRef}>
        <ringGeometry args={[0.6, 0.72, 64]} />
        <meshBasicMaterial color="#A8F0FF" transparent opacity={0.35} side={THREE.DoubleSide} />
      </mesh>

      {/* Ring 2 */}
      <mesh ref={ring2Ref}>
        <ringGeometry args={[0.85, 0.92, 64]} />
        <meshBasicMaterial color="#FFB7C5" transparent opacity={0.2} side={THREE.DoubleSide} />
      </mesh>

      {/* Ring 3 — outermost */}
      <mesh ref={ring3Ref}>
        <ringGeometry args={[1.1, 1.14, 64]} />
        <meshBasicMaterial color="#C9B8FF" transparent opacity={0.12} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

// ─── Upward energy particles from feet ────────────────────────────────────────
function FootParticles({ count = 80 }) {
  const positions = useRef(new Float32Array(count * 3));
  const velocities = useRef([]);
  const pointsRef = useRef();

  useEffect(() => {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * 0.5;
      positions.current[i * 3] = 0.4 + Math.cos(angle) * radius;
      positions.current[i * 3 + 1] = -1.85;
      positions.current[i * 3 + 2] = Math.sin(angle) * radius;
      velocities.current[i] = {
        x: (Math.random() - 0.5) * 0.005,
        y: Math.random() * 0.012 + 0.004,
        z: (Math.random() - 0.5) * 0.005,
        life: Math.random(),
        maxLife: 0.6 + Math.random() * 0.8,
      };
    }
  }, []);

  useFrame(() => {
    if (!pointsRef.current) return;
    const pos = pointsRef.current.geometry.attributes.position.array;

    for (let i = 0; i < count; i++) {
      const v = velocities.current[i];
      v.life += 0.008;

      if (v.life > v.maxLife) {
        // reset
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * 0.4;
        pos[i * 3] = 0.4 + Math.cos(angle) * radius;
        pos[i * 3 + 1] = -1.85;
        pos[i * 3 + 2] = Math.sin(angle) * radius;
        v.life = 0;
        v.y = Math.random() * 0.012 + 0.004;
        v.x = (Math.random() - 0.5) * 0.005;
        v.z = (Math.random() - 0.5) * 0.005;
      } else {
        pos[i * 3] += v.x;
        pos[i * 3 + 1] += v.y;
        pos[i * 3 + 2] += v.z;
      }
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions.current}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#A8F0FF"
        size={0.025}
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

// ─── Nova Model ───────────────────────────────────────────────────────────────
function NovaHero({ scrollY }) {
  const group = useRef();
  const { scene, animations } = useGLTF("/assets/nova/nova_idle.glb");
  const { actions } = useAnimations(animations, group);

  useEffect(() => {
    // Apply pearl-white + near-black materials
    scene.traverse((child) => {
      if (child.isMesh) {
        const name = child.name.toLowerCase();
        const isDark =
          name.includes("joint") ||
          name.includes("gap") ||
          name.includes("black") ||
          name.includes("dark") ||
          name.includes("secondary");

        child.material = new THREE.MeshStandardMaterial({
          color: isDark ? "#1A1A2E" : "#F8F4FF",
          roughness: 0.45,
          metalness: 0.15,
          envMapIntensity: 0.8,
        });
        child.castShadow = false;
        child.receiveShadow = false;
      }
    });

    // Play idle
    const idle = actions[Object.keys(actions)[0]];
    if (idle) {
      idle.reset().fadeIn(0.3).play();
    }
  }, [actions, scene]);

  // Scroll parallax — Nova rises slightly as user scrolls down
  useFrame(() => {
    if (group.current) {
      const targetY = -scrollY.current * 0.003;
      group.current.position.y = THREE.MathUtils.lerp(
        group.current.position.y,
        targetY,
        0.05
      );
    }
  });

  return (
    <group ref={group} position={[0.4, -0.5, 0]} scale={1.05}>
      <primitive object={scene} />
    </group>
  );
}

// ─── Ambient Fireflies ─────────────────────────────────────────────────────────
function Fireflies({ count = 60 }) {
  return (
    <Sparkles
      count={count}
      scale={[8, 6, 4]}
      size={2.5}
      speed={0.25}
      color="#FFE8A3"
      opacity={0.6}
    />
  );
}

// ─── Background Nebula Plane ───────────────────────────────────────────────────
function NebulaBg() {
  const meshRef = useRef();
  const { viewport } = useThree();

  // Subtle slow rotation
  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.material.opacity =
        0.55 + Math.sin(clock.getElapsedTime() * 0.2) * 0.05;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -3]} scale={[viewport.width * 1.1, viewport.height * 1.1, 1]}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial color="#1A0A2E" transparent opacity={0.55} />
    </mesh>
  );
}

// ─── Hero Canvas Scene ─────────────────────────────────────────────────────────
function HeroScene({ scrollY, isMobile }) {
  return (
    <>
      <NebulaBg />

      {/* Lighting */}
      <ambientLight intensity={0.6} color="#C9B8FF" />
      <directionalLight position={[3, 5, 3]} intensity={1.2} color="#F8F4FF" />
      <pointLight position={[-2, 2, 2]} intensity={1.8} color="#FFB7C5" distance={8} />
      <pointLight position={[2, -1, 1]} intensity={1.4} color="#A8F0FF" distance={6} />
      <pointLight position={[0, -2, 1]} intensity={2.0} color="#A8F0FF" distance={4} />

      {/* Nova */}
      <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.35}>
        <NovaHero scrollY={scrollY} />
        <RepulsionRing />
        <FootParticles count={isMobile ? 40 : 80} />
      </Float>

      {/* Ambient particles */}
      <Fireflies count={isMobile ? 30 : 60} />

      {/* Bloom post-processing */}
      {!isMobile && (
        <EffectComposer>
          <Bloom
            intensity={0.8}
            luminanceThreshold={0.4}
            luminanceSmoothing={0.9}
            mipmapBlur
          />
        </EffectComposer>
      )}
    </>
  );
}

// ─── Scroll Indicator ─────────────────────────────────────────────────────────
function ScrollIndicator() {
  return (
    <motion.div
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.5, duration: 0.8 }}
    >
      <span className="text-xs tracking-[0.25em] uppercase text-white/40 font-dm">
        Scroll to explore
      </span>
      <div className="w-px h-10 relative overflow-hidden">
        <motion.div
          className="w-full bg-gradient-to-b from-transparent via-sakura-pink to-transparent absolute top-0"
          style={{ height: "100%" }}
          animate={{ y: ["-100%", "100%"] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
        />
      </div>
    </motion.div>
  );
}

// ─── Hero Text ─────────────────────────────────────────────────────────────────
function HeroText({ onEnter }) {
  return (
    <motion.div
      className="absolute inset-0 flex items-center pointer-events-none px-6 sm:px-[6vw]"
      variants={staggerChildren}
      initial="hidden"
      animate="visible"
    >
      <div className="max-w-xl w-full sm:w-auto">
        {/* Eyebrow */}
        <motion.p
          variants={fadeUp}
          className="text-sm tracking-[0.3em] uppercase mb-4 font-dm"
          style={{ color: "#A8F0FF" }}
        >
          AI Engineer · ML Researcher
        </motion.p>

        {/* Main headline */}
        <motion.h1
          variants={fadeUp}
          className="font-nunito font-extrabold leading-[1.05] mb-6"
          style={{
            fontSize: "clamp(2.6rem, 5.5vw, 4.8rem)",
            color: "#F8F4FF",
            textShadow: "0 0 60px rgba(201,184,255,0.3)",
          }}
        >
          Building AI
          <br />
          <span style={{ color: "#FFB7C5" }}>that feels</span>
          <br />
          like magic.
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={fadeUp}
          className="font-dm text-base leading-relaxed mb-10 max-w-sm"
          style={{ color: "rgba(248,244,255,0.6)" }}
        >
          I'm Niva — a B.Tech student at NIT Silchar crafting AI applications,
          RAG pipelines, and multi-agent systems that actually work.
        </motion.p>

        {/* CTA */}
        <motion.button
          variants={fadeUp}
          onClick={onEnter}
          className="pointer-events-auto relative font-dm font-medium text-sm tracking-wide px-8 py-4 rounded-full transition-all duration-300"
          style={{
            background: "linear-gradient(135deg, #FFB7C5, #E8739A)",
            color: "#1A0A2E",
            boxShadow: "0 0 32px rgba(255,183,197,0.4), 0 4px 24px rgba(0,0,0,0.3)",
          }}
          whileHover={{
            scale: 1.04,
            boxShadow: "0 0 48px rgba(255,183,197,0.6), 0 4px 32px rgba(0,0,0,0.4)",
          }}
          whileTap={{ scale: 0.97 }}
        >
          ✦ Explore My Universe
        </motion.button>

        {/* Social quick links */}
        <motion.div variants={fadeUp} className="flex items-center gap-5 mt-8 pointer-events-auto">
          {[
            { label: "GitHub", href: "https://github.com/Nivadeka222" },
            { label: "LinkedIn", href: "https://linkedin.com/in/niva-rani-deka" },
            { label: "Email", href: "mailto:niva_ug23@ei.nits.ac.in" },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="text-xs tracking-widest uppercase font-dm transition-colors duration-200"
              style={{ color: "rgba(248,244,255,0.4)" }}
              onMouseEnter={(e) => (e.target.style.color = "#FFB7C5")}
              onMouseLeave={(e) => (e.target.style.color = "rgba(248,244,255,0.4)")}
            >
              {label}
            </a>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}

// ─── Hero Section (main export) ───────────────────────────────────────────────
export default function Hero() {
  const scrollY = useRef(0);
  const [mounted, setMounted] = useState(false);
  const [inViewport, setInViewport] = useState(true);
  const isMobile = useIsMobile();
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef(null);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => {
      scrollY.current = window.scrollY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Unmount canvas + free WebGL context once user scrolls well past hero
  useEffect(() => {
    if (!sectionRef.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInViewport(entry.isIntersecting),
      { rootMargin: "200px 0px 200px 0px", threshold: 0 }
    );
    obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full overflow-hidden"
      style={{
        height: "100svh",
        background: "radial-gradient(ellipse at 60% 40%, #2A1040 0%, #120820 40%, #0D0A1E 100%)",
      }}
    >
      {/* Aurora streaks — CSS only, zero JS */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 75% 30%, rgba(201,184,255,0.12) 0%, transparent 60%), radial-gradient(ellipse at 30% 70%, rgba(168,240,255,0.07) 0%, transparent 50%)",
        }}
      />

      {/* R3F Canvas — only mounted while hero is near the viewport */}
      {mounted && inViewport && (
        <Canvas
          camera={{ position: [0, -0.4, 6.5], fov: 42 }}
          dpr={isMobile ? [1, 1] : [1, 1.5]}
          gl={{ antialias: !isMobile, alpha: true }}
          style={{ position: "absolute", inset: 0 }}
        >
          <HeroScene scrollY={scrollY} isMobile={isMobile} />
        </Canvas>
      )}

      {/* Text overlay */}
      <HeroText onEnter={scrollToAbout} />

      {/* Scroll indicator */}
      <ScrollIndicator />
    </section>
  );
}