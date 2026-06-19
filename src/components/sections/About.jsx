// src/components/sections/About.jsx
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { TIMELINE } from "../../data/timeline";
import { fadeUp, staggerChildren } from "../../animations/variants";

const ease = [0.22, 1, 0.36, 1];

function SectionLabel({ children }) {
  return (
    <p className="font-dm text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "#A8F0FF" }}>
      {children}
    </p>
  );
}

function TimelineCard({ item, align }) {
  return (
    <div
      className="rounded-2xl px-5 py-4 mb-2"
      style={{
        background: "rgba(201,184,255,0.07)",
        border: "1px solid rgba(201,184,255,0.15)",
        textAlign: align === "right" ? "right" : "left",
      }}
    >
      <p className="font-dm text-xs tracking-widest uppercase mb-1" style={{ color: "#A8F0FF" }}>
        {item.year}
      </p>
      <p className="font-nunito font-bold text-base leading-snug mb-1" style={{ color: "#F8F4FF" }}>
        {item.title}
      </p>
      {item.subtitle && (
        <p className="font-dm text-sm" style={{ color: "rgba(248,244,255,0.5)" }}>
          {item.subtitle}
        </p>
      )}
    </div>
  );
}

function TimelineNode({ item, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const isLeft = index % 2 === 0;

  return (
    <div ref={ref} className="relative flex items-start w-full">
      <div className="flex-1 flex justify-end pr-8 md:pr-10">
        {isLeft && (
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, ease, delay: index * 0.08 }}
            className="max-w-xs w-full"
          >
            <TimelineCard item={item} align="right" />
          </motion.div>
        )}
      </div>

      <div className="flex flex-col items-center" style={{ minWidth: 28 }}>
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.45, ease, delay: index * 0.08 + 0.1 }}
          className="relative z-10 rounded-full flex items-center justify-center"
          style={{
            width: 28, height: 28,
            background: "linear-gradient(135deg, #FFB7C5, #C9B8FF)",
            boxShadow: "0 0 16px rgba(255,183,197,0.5)",
          }}
        >
          <div className="rounded-full" style={{ width: 10, height: 10, background: "#1A0A2E" }} />
        </motion.div>
      </div>

      <div className="flex-1 pl-8 md:pl-10">
        {!isLeft && (
          <motion.div
            initial={{ opacity: 0, x: 36 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, ease, delay: index * 0.08 }}
            className="max-w-xs w-full"
          >
            <TimelineCard item={item} align="left" />
          </motion.div>
        )}
      </div>
    </div>
  );
}

function TimelineSpine({ count }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const height = count * 110;

  return (
    <div
      ref={ref}
      className="absolute left-1/2 top-0 -translate-x-1/2 pointer-events-none"
      style={{ width: 2, height }}
    >
      <svg width="2" height={height} style={{ overflow: "visible" }}>
        <defs>
          <linearGradient id="spineGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFB7C5" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#C9B8FF" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#A8F0FF" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        <motion.line
          x1="1" y1="0" x2="1" y2={height}
          stroke="url(#spineGrad)"
          strokeWidth="2"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={inView ? { pathLength: 1, opacity: 1 } : {}}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        />
      </svg>
    </div>
  );
}

function AboutIntro() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      variants={staggerChildren}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="max-w-2xl mx-auto text-center mb-20"
    >
      <motion.div variants={fadeUp}>
        <SectionLabel>About Me</SectionLabel>
      </motion.div>
      <motion.h2
        variants={fadeUp}
        className="font-nunito font-extrabold mb-6 leading-tight"
        style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#F8F4FF" }}
      >
        Where circuits meet <span style={{ color: "#FFB7C5" }}>curiosity</span>
      </motion.h2>
      <motion.p
        variants={fadeUp}
        className="font-dm text-base leading-relaxed"
        style={{ color: "rgba(248,244,255,0.6)" }}
      >
        I'm Niva, a B.Tech student at NIT Silchar building AI applications that
        solve real problems — with a touch of whimsy. From RAG pipelines that
        actually reduce hallucination to multi-agent systems that cut research
        time in half, I care about AI that feels as good as it performs.
      </motion.p>
    </motion.div>
  );
}

function StatPill({ value, label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, ease }}
      className="flex flex-col items-center px-6 py-4 rounded-2xl"
      style={{
        background: "rgba(255,183,197,0.08)",
        border: "1px solid rgba(255,183,197,0.18)",
        minWidth: 100,
      }}
    >
      <span className="font-nunito font-extrabold text-2xl leading-none mb-1" style={{ color: "#FFB7C5" }}>
        {value}
      </span>
      <span className="font-dm text-xs" style={{ color: "rgba(248,244,255,0.5)" }}>
        {label}
      </span>
    </motion.div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="w-full py-28 px-6 relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #1A0F2E 0%, #EDE7FF 18%, #EDE7FF 82%, #1A0F2E 100%)",
      }}
    >
      <div className="absolute top-0 left-0 right-0 h-40 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(201,184,255,0.18) 0%, transparent 70%)" }}
      />

      <div className="max-w-4xl mx-auto relative">
        <AboutIntro />

        <div className="flex flex-wrap justify-center gap-4 mb-20">
          {[
            { value: "7.9", label: "CGPA" },
            { value: "600+", label: "DSA problems" },
            { value: "100+", label: "StudyAI users" },
            { value: "97%", label: "F1 Score" },
          ].map((s) => (
            <StatPill key={s.label} {...s} />
          ))}
        </div>

        <div className="relative" style={{ paddingTop: 8, paddingBottom: 8 }}>
          <TimelineSpine count={TIMELINE.length} />
          <div className="flex flex-col gap-8">
            {TIMELINE.map((item, i) => (
              <TimelineNode key={item.id} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 100%, rgba(201,184,255,0.15) 0%, transparent 70%)" }}
      />
    </section>
  );
}