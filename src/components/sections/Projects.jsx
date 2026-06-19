// src/components/sections/Projects.jsx
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { PROJECTS } from "../../data/projects";

const ease = [0.22, 1, 0.36, 1];

const TAG_COLORS = {
  default: { bg: "rgba(201,184,255,0.12)", border: "rgba(201,184,255,0.25)", color: "#C9B8FF" },
  ml:      { bg: "rgba(255,183,197,0.12)", border: "rgba(255,183,197,0.28)", color: "#FFB7C5" },
  infra:   { bg: "rgba(168,240,255,0.10)", border: "rgba(168,240,255,0.22)", color: "#A8F0FF" },
  web:     { bg: "rgba(255,232,163,0.10)", border: "rgba(255,232,163,0.22)", color: "#FFE8A3" },
};

const TAG_CATEGORY = (tag) => {
  const t = tag.toLowerCase();
  if (["pytorch","roberta","langchain","langgraph","crewai","rag","gemini","pinecone","chromadb","ml","xgboost","random forest"].some(k => t.includes(k))) return "ml";
  if (["fastapi","groq","pydantic","sse","railway","vercel","docker"].some(k => t.includes(k))) return "infra";
  if (["react","next.js","typescript","tailwind","iframe","chrome extension"].some(k => t.includes(k))) return "web";
  return "default";
};

function Tag({ label }) {
  const c = TAG_COLORS[TAG_CATEGORY(label)];
  return (
    <span
      className="inline-block font-dm text-xs px-2.5 py-1 rounded-full"
      style={{ background: c.bg, border: `1px solid ${c.border}`, color: c.color }}
    >
      {label}
    </span>
  );
}

function MetricBadge({ value, label }) {
  return (
    <div className="flex flex-col">
      <span className="font-nunito font-extrabold text-xl leading-none" style={{ color: "#FFB7C5" }}>
        {value}
      </span>
      <span className="font-dm text-xs mt-0.5" style={{ color: "rgba(248,244,255,0.45)" }}>
        {label}
      </span>
    </div>
  );
}

function ProjectCard({ project, index, featured }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 44 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, ease, delay: index * 0.1 }}
      whileHover={{ y: -6, scale: 1.015 }}
      className="relative flex flex-col rounded-3xl overflow-hidden"
      style={{
        background: "rgba(26,10,46,0.7)",
        border: "1px solid rgba(201,184,255,0.12)",
        backdropFilter: "blur(16px)",
        boxShadow: "0 4px 32px rgba(0,0,0,0.3)",
        transition: "box-shadow 0.3s ease",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.boxShadow = "0 8px 48px rgba(255,183,197,0.18), 0 0 0 1px rgba(255,183,197,0.2)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.boxShadow = "0 4px 32px rgba(0,0,0,0.3)";
      }}
    >
      {/* Gradient top accent bar */}
      <div
        className="h-0.5 w-full"
        style={{ background: `linear-gradient(90deg, ${project.accentFrom || "#FFB7C5"}, ${project.accentTo || "#A8F0FF"})` }}
      />

      <div className={`flex flex-col h-full p-6 ${featured ? "md:p-8" : ""}`}>
        {/* Header row */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            {project.emoji && (
              <span className="text-2xl mb-2 block">{project.emoji}</span>
            )}
            <h3
              className="font-nunito font-bold leading-tight"
              style={{
                fontSize: featured ? "clamp(1.1rem, 2vw, 1.4rem)" : "1.05rem",
                color: "#F8F4FF",
              }}
            >
              {project.title}
            </h3>
          </div>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full font-dm text-xs transition-all duration-200"
              style={{
                background: "rgba(248,244,255,0.06)",
                border: "1px solid rgba(248,244,255,0.12)",
                color: "rgba(248,244,255,0.55)",
              }}
              onMouseEnter={e => { e.currentTarget.style.color = "#FFB7C5"; e.currentTarget.style.borderColor = "rgba(255,183,197,0.4)"; }}
              onMouseLeave={e => { e.currentTarget.style.color = "rgba(248,244,255,0.55)"; e.currentTarget.style.borderColor = "rgba(248,244,255,0.12)"; }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
              </svg>
              GitHub
            </a>
          )}
        </div>

        {/* Description */}
        <p
          className="font-dm text-sm leading-relaxed mb-5 flex-1"
          style={{ color: "rgba(248,244,255,0.55)" }}
        >
          {project.description}
        </p>

        {/* Metrics */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="flex gap-6 mb-5 pb-5" style={{ borderBottom: "1px solid rgba(201,184,255,0.08)" }}>
            {project.metrics.map(m => (
              <MetricBadge key={m.label} value={m.value} label={m.label} />
            ))}
          </div>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map(tag => <Tag key={tag} label={tag} />)}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const titleRef = useRef(null);
  const inView = useInView(titleRef, { once: true });

  const featured = PROJECTS.filter(p => p.featured);
  const secondary = PROJECTS.filter(p => !p.featured);

  return (
    <section
      id="projects"
      className="w-full py-28 px-6 relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #1A0F2E 0%, #0D0A1E 40%, #1A0F2E 100%)",
      }}
    >
      {/* Aurora top edge */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(255,183,197,0.4), transparent)" }}
      />
      <div
        className="absolute top-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(255,183,197,0.07) 0%, transparent 70%)" }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease }}
          className="text-center mb-16"
        >
          <p className="font-dm text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "#A8F0FF" }}>
            Projects
          </p>
          <h2
            className="font-nunito font-extrabold leading-tight"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#F8F4FF" }}
          >
            Things I've{" "}
            <span style={{ color: "#FFB7C5" }}>actually built</span>
          </h2>
        </motion.div>

        {/* Featured 3-col grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-5">
          {featured.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} featured />
          ))}
        </div>

        {/* Secondary smaller cards */}
        {secondary.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {secondary.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={featured.length + i} />
            ))}
          </div>
        )}
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(168,240,255,0.3), transparent)" }}
      />
    </section>
  );
}