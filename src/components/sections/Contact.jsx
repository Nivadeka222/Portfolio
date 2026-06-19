// src/components/sections/Contact.jsx
import { useRef, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, useAnimations, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { fadeUp, staggerChildren } from "../../animations/variants";

const ease = [0.22, 1, 0.36, 1];

// ─── Nova Flying (small R3F canvas) ────────────────────────────────────────────
function NovaFlying({ scrollProgress }) {
  const group = useRef();
  const { scene, animations } = useGLTF("/assets/nova/nova_fly.glb");
  const { actions } = useAnimations(animations, group);

  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        const name = child.name.toLowerCase();
        const isDark =
          name.includes("joint") || name.includes("gap") ||
          name.includes("black") || name.includes("dark") || name.includes("secondary");

        child.material = new THREE.MeshStandardMaterial({
          color: isDark ? "#1A1A2E" : "#F8F4FF",
          roughness: 0.45,
          metalness: 0.15,
        });
      }
    });

    const fly = actions[Object.keys(actions)[0]];
    if (fly) fly.reset().fadeIn(0.4).play();
  }, [actions, scene]);

  useFrame(() => {
    if (group.current) {
      // Rise upward as scroll progresses through section
      const targetY = scrollProgress.current * 1.4;
      group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, targetY, 0.06);
    }
  });

  return (
    <group ref={group} position={[0, -0.6, 0]} scale={1.1}>
      <primitive object={scene} />
    </group>
  );
}

function ContactCanvasScene({ scrollProgress }) {
  return (
    <>
      <ambientLight intensity={0.55} color="#C9B8FF" />
      <directionalLight position={[2, 4, 3]} intensity={1.1} color="#F8F4FF" />
      <pointLight position={[-2, 1, 2]} intensity={2.2} color="#FFB7C5" distance={8} />
      <pointLight position={[2, -1, 1]} intensity={1.8} color="#A8F0FF" distance={6} />

      <NovaFlying scrollProgress={scrollProgress} />

      <Sparkles count={70} scale={[6, 8, 4]} size={2.5} speed={0.4} color="#FFE8A3" opacity={0.7} />
    </>
  );
}

// ─── Contact Pill Link ──────────────────────────────────────────────────────────
function ContactPill({ icon, label, href, sub }) {
  return (
    <motion.a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      variants={fadeUp}
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.98 }}
      className="flex items-center gap-3 px-5 py-3.5 rounded-2xl"
      style={{
        background: "rgba(248,244,255,0.06)",
        border: "1px solid rgba(201,184,255,0.18)",
        backdropFilter: "blur(12px)",
      }}
    >
      <span className="text-lg shrink-0">{icon}</span>
      <div className="text-left">
        <p className="font-dm font-medium text-sm leading-tight" style={{ color: "#F8F4FF" }}>
          {label}
        </p>
        {sub && (
          <p className="font-dm text-xs mt-0.5" style={{ color: "rgba(248,244,255,0.4)" }}>
            {sub}
          </p>
        )}
      </div>
    </motion.a>
  );
}

export default function Contact() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const inView = useInView(titleRef, { once: true, margin: "-60px" });
  const scrollProgress = useRef(0);
  const [mounted, setMounted] = useState(false);
  const [inViewport, setInViewport] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  useEffect(() => {
    setMounted(true);
    const unsub = scrollYProgress.on("change", (v) => {
      scrollProgress.current = v;
    });
    return unsub;
  }, [scrollYProgress]);

  // Only mount canvas (and its WebGL context) when section is near viewport
  useEffect(() => {
    if (!sectionRef.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInViewport(entry.isIntersecting),
      { rootMargin: "300px 0px 300px 0px", threshold: 0 }
    );
    obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full overflow-hidden flex flex-col items-center justify-center px-6 py-32"
      style={{
        minHeight: "100vh",
        background: "radial-gradient(ellipse at 50% 80%, #2A1040 0%, #120820 45%, #0D0A1E 100%)",
      }}
    >
      {/* Aurora streaks */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 70% 20%, rgba(201,184,255,0.1) 0%, transparent 60%), radial-gradient(ellipse at 25% 60%, rgba(168,240,255,0.06) 0%, transparent 50%)",
        }}
      />

      {/* Nova flying canvas — positioned behind text, upper area */}
      <div
        className="absolute pointer-events-none"
        style={{ top: "2%", left: "50%", transform: "translateX(-50%)", width: "min(420px, 70vw)", height: "55%" }}
      >
        {mounted && inViewport && (
          <Canvas
            camera={{ position: [0, 0, 5], fov: 42 }}
            dpr={[1, 1.5]}
            gl={{ antialias: true, alpha: true }}
          >
            <ContactCanvasScene scrollProgress={scrollProgress} />
          </Canvas>
        )}
      </div>

      <div className="relative max-w-2xl mx-auto text-center" style={{ marginTop: "38vh" }}>
        <motion.div
          ref={titleRef}
          variants={staggerChildren}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.p
            variants={fadeUp}
            className="font-dm text-xs tracking-[0.3em] uppercase mb-4"
            style={{ color: "#A8F0FF" }}
          >
            Launch Pad
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="font-nunito font-extrabold leading-tight mb-5"
            style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)", color: "#F8F4FF" }}
          >
            Let's Build The{" "}
            <span style={{ color: "#FFB7C5" }}>Future</span> Together
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="font-dm text-base leading-relaxed mb-12 max-w-md mx-auto"
            style={{ color: "rgba(248,244,255,0.55)" }}
          >
            Whether it's a research collaboration, internship, or just a
            conversation about AI — I'm here.
          </motion.p>

          {/* Contact pills grid */}
          <motion.div
            variants={staggerChildren}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto mb-12"
          >
            <ContactPill
              icon="📧"
              label="Email"
              sub="niva_ug23@ei.nits.ac.in"
              href="mailto:niva_ug23@ei.nits.ac.in"
            />
            <ContactPill
              icon="💼"
              label="LinkedIn"
              sub="Niva Rani Deka"
              href="https://linkedin.com/in/niva-rani-deka"
            />
            <ContactPill
              icon="🐙"
              label="GitHub"
              sub="Nivadeka222"
              href="https://github.com/Nivadeka222"
            />
            <ContactPill
              icon="📄"
              label="Resume"
              sub="Download PDF"
              href="/assets/Niva_Resume.pdf"
            />
          </motion.div>

          {/* CTA */}
          <motion.a
            variants={fadeUp}
            href="mailto:niva_ug23@ei.nits.ac.in"
            whileHover={{ scale: 1.04, boxShadow: "0 0 48px rgba(255,183,197,0.6)" }}
            whileTap={{ scale: 0.97 }}
            className="inline-block font-dm font-medium text-sm tracking-wide px-9 py-4 rounded-full"
            style={{
              background: "linear-gradient(135deg, #FFB7C5, #E8739A)",
              color: "#1A0A2E",
              boxShadow: "0 0 32px rgba(255,183,197,0.4), 0 4px 24px rgba(0,0,0,0.3)",
            }}
          >
            ✦ Get In Touch
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}