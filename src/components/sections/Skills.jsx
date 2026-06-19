// src/components/sections/Skills.jsx
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SKILLS } from "../../data/skills";
import { fadeUp, staggerChildren } from "../../animations/variants";
import { useIsMobile } from "../../hooks/useReducedMotion";

const ease = [0.22, 1, 0.36, 1];

// Category color map
const CAT_COLORS = {
  "AI/ML":     { bg: "rgba(255,183,197,0.12)", border: "rgba(255,183,197,0.3)", dot: "#FFB7C5" },
  "Frontend":  { bg: "rgba(168,240,255,0.10)", border: "rgba(168,240,255,0.25)", dot: "#A8F0FF" },
  "Backend":   { bg: "rgba(201,184,255,0.10)", border: "rgba(201,184,255,0.25)", dot: "#C9B8FF" },
  "Tools":     { bg: "rgba(255,232,163,0.10)", border: "rgba(255,232,163,0.22)", dot: "#FFE8A3" },
};

function SkillNode({ skill, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const isMobile = useIsMobile();
  const colors = CAT_COLORS[skill.category] || CAT_COLORS["Tools"];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20, scale: 0.92 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.5, ease, delay: index * 0.04 }}
      whileHover={{ scale: 1.06, y: -3 }}
      className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl cursor-default select-none"
      style={{
        background: colors.bg,
        border: `1px solid ${colors.border}`,
        backdropFilter: "blur(8px)",
        animation: isMobile
          ? "none"
          : `float ${3.5 + (index % 4) * 0.5}s ${index * 0.18}s ease-in-out infinite`,
      }}
    >
      {skill.icon && (
        <span className="text-lg leading-none">{skill.icon}</span>
      )}
      <div>
        <p className="font-dm font-medium text-sm leading-none" style={{ color: "#F8F4FF" }}>
          {skill.name}
        </p>
        {skill.level && (
          <p className="font-dm text-xs mt-0.5" style={{ color: "rgba(248,244,255,0.4)" }}>
            {skill.level}
          </p>
        )}
      </div>
      <div
        className="ml-auto rounded-full"
        style={{ width: 6, height: 6, background: colors.dot, boxShadow: `0 0 6px ${colors.dot}` }}
      />
    </motion.div>
  );
}

function SkillCategory({ category, skills, catIndex }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const colors = CAT_COLORS[category] || CAT_COLORS["Tools"];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, ease, delay: catIndex * 0.12 }}
      className="rounded-3xl p-6"
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(201,184,255,0.1)",
      }}
    >
      {/* Category header */}
      <div className="flex items-center gap-2 mb-5">
        <div
          className="w-2 h-2 rounded-full"
          style={{ background: colors.dot, boxShadow: `0 0 8px ${colors.dot}` }}
        />
        <p className="font-dm text-xs tracking-[0.25em] uppercase" style={{ color: colors.dot }}>
          {category}
        </p>
      </div>

      {/* Skill nodes */}
      <div className="flex flex-wrap gap-3">
        {skills.map((skill, i) => (
          <SkillNode key={skill.name} skill={skill} index={catIndex * 10 + i} />
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true });
  const isMobile = useIsMobile();
  const starCount = isMobile ? 30 : 60;

  // Group skills by category
  const grouped = SKILLS.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {});

  const categoryOrder = ["AI/ML", "Frontend", "Backend", "Tools"];

  return (
    <section
      id="skills"
      className="w-full py-28 px-6 relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #1A0F2E 0%, #0F0820 50%, #1A0F2E 100%)",
      }}
    >
      {/* Star field background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: starCount }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 2 + 1,
              height: Math.random() * 2 + 1,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: i % 3 === 0 ? "#FFE8A3" : "#F8F4FF",
              opacity: Math.random() * 0.4 + 0.1,
              animation: `glow-pulse ${2 + Math.random() * 3}s ${Math.random() * 2}s ease-in-out infinite`,
            }}
          />
        ))}
      </div>

      {/* Radial glow center */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(201,184,255,0.08) 0%, transparent 65%)",
        }}
      />

      <div className="max-w-5xl mx-auto relative">
        {/* Title */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 24 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease }}
          className="text-center mb-16"
        >
          <p className="font-dm text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "#A8F0FF" }}>
            Skills Lab
          </p>
          <h2
            className="font-nunito font-extrabold leading-tight"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#F8F4FF" }}
          >
            Nova's{" "}
            <span style={{ color: "#C9B8FF" }}>technology</span>
            {" "}constellation
          </h2>
        </motion.div>

        {/* Skills grid — 2 columns on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {categoryOrder.map((cat, i) =>
            grouped[cat] ? (
              <SkillCategory key={cat} category={cat} skills={grouped[cat]} catIndex={i} />
            ) : null
          )}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center font-dm text-sm mt-12"
          style={{ color: "rgba(248,244,255,0.3)" }}
        >
          600+ DSA problems · LeetCode · GeeksforGeeks · Codeforces
        </motion.p>
      </div>
    </section>
  );
}