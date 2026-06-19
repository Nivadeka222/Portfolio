// src/components/sections/Achievements.jsx
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ACHIEVEMENTS, CERTIFICATIONS } from "../../data/achievements";

const ease = [0.22, 1, 0.36, 1];

function AchievementCard({ item, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, scale: 0.94 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.55, ease, delay: index * 0.08 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="relative rounded-2xl p-5 overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.5)",
        border: "1px solid rgba(255,183,197,0.25)",
        boxShadow: "0 4px 20px rgba(201,184,255,0.15)",
      }}
    >
      {/* Glow corner */}
      <div
        className="absolute -top-8 -right-8 w-24 h-24 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(255,183,197,0.3), transparent 70%)" }}
      />

      <div className="relative flex items-start gap-3">
        <span className="text-2xl shrink-0">{item.icon}</span>
        <div>
          <h3 className="font-nunito font-bold text-sm leading-snug mb-1" style={{ color: "#2A1A2E" }}>
            {item.title}
          </h3>
          <p className="font-dm text-xs leading-relaxed" style={{ color: "rgba(42,26,46,0.6)" }}>
            {item.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

function CertStrip() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.7, delay: 0.3 }}
      className="flex flex-wrap justify-center gap-3 mt-12"
    >
      {CERTIFICATIONS.map((cert, i) => (
        <motion.div
          key={cert.name}
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 + i * 0.1, ease }}
          className="flex items-center gap-2 px-4 py-2 rounded-full"
          style={{ background: "rgba(232,115,154,0.08)", border: "1px solid rgba(232,115,154,0.2)" }}
        >
          <span style={{ fontSize: 14 }}>📜</span>
          <span className="font-dm text-xs" style={{ color: "#E8739A" }}>
            {cert.name} <span style={{ opacity: 0.6 }}>· {cert.issuer}</span>
          </span>
        </motion.div>
      ))}
    </motion.div>
  );
}

export default function Achievements() {
  const titleRef = useRef(null);
  const inView = useInView(titleRef, { once: true });

  return (
    <section
      id="achievements"
      className="w-full py-28 px-6 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #1A0F2E 0%, #EDE7FF 15%, #EDE7FF 90%, #0D0A1E 100%)" }}
    >
      <div className="max-w-5xl mx-auto relative">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease }}
          className="text-center mb-16"
        >
          <p className="font-dm text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "#E8739A" }}>
            Achievements
          </p>
          <h2
            className="font-nunito font-extrabold leading-tight"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#2A1A2E" }}
          >
            Star{" "}
            <span style={{ color: "#FFB7C5" }}>collection</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ACHIEVEMENTS.map((item, i) => (
            <AchievementCard key={item.id} item={item} index={i} />
          ))}
        </div>

        <CertStrip />
      </div>
    </section>
  );
}