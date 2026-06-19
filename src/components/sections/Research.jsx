// src/components/sections/Research.jsx
import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

// ─── Animated counter hook ─────────────────────────────────────────────────────
function useCountUp(target, inView, duration = 1.6, decimals = 0) {
  const [value, setValue] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!inView || startedRef.current) return;
    startedRef.current = true;

    let raf;
    const start = performance.now();

    const tick = (now) => {
      const t = Math.min(1, (now - start) / (duration * 1000));
      const eased = 1 - Math.pow(1 - t, 3); // ease-out cubic
      setValue(target * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, duration]);

  return decimals > 0 ? value.toFixed(decimals) : Math.round(value);
}

// ─── Metric Card ────────────────────────────────────────────────────────────────
function MetricCard({ value, decimals = 0, suffix = "", label, index, inView }) {
  const display = useCountUp(value, inView, 1.6 + index * 0.1, decimals);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease, delay: index * 0.08 }}
      className="flex flex-col items-center justify-center px-5 py-6 rounded-2xl text-center"
      style={{
        background: "rgba(168,240,255,0.06)",
        border: "1px solid rgba(168,240,255,0.15)",
      }}
    >
      <span
        className="font-nunito font-extrabold leading-none mb-2"
        style={{ fontSize: "clamp(1.8rem, 3vw, 2.4rem)", color: "#A8F0FF" }}
      >
        {display}{suffix}
      </span>
      <span className="font-dm text-xs tracking-wide" style={{ color: "rgba(248,244,255,0.5)" }}>
        {label}
      </span>
    </motion.div>
  );
}

// ─── Feature importance bar chart ──────────────────────────────────────────────
function FeatureChart({ inView }) {
  const features = [
    { name: "Nacelle Temp",   value: 92 },
    { name: "Gearbox Temp",   value: 87 },
    { name: "Rotor Speed",    value: 64 },
    { name: "Wind Speed",     value: 51 },
    { name: "Pitch Angle",    value: 38 },
    { name: "Vibration",      value: 29 },
  ];

  return (
    <div className="w-full">
      <p className="font-dm text-xs tracking-widest uppercase mb-5" style={{ color: "#A8F0FF" }}>
        Feature Importance
      </p>
      <div className="flex flex-col gap-3">
        {features.map((f, i) => (
          <div key={f.name} className="flex items-center gap-3">
            <span
              className="font-dm text-xs shrink-0"
              style={{ width: 110, color: "rgba(248,244,255,0.6)" }}
            >
              {f.name}
            </span>
            <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
              <motion.div
                className="h-full rounded-full"
                style={{
                  background: i < 2
                    ? "linear-gradient(90deg, #FFB7C5, #A8F0FF)"
                    : "linear-gradient(90deg, #C9B8FF, #A8F0FF)",
                }}
                initial={{ width: "0%" }}
                animate={inView ? { width: `${f.value}%` } : {}}
                transition={{ duration: 1, ease, delay: 0.3 + i * 0.08 }}
              />
            </div>
            <span className="font-jetbrains text-xs shrink-0" style={{ width: 32, color: "rgba(248,244,255,0.4)" }}>
              {f.value}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Tag pill ───────────────────────────────────────────────────────────────────
function ResearchTag({ label }) {
  return (
    <span
      className="font-dm text-xs px-3 py-1.5 rounded-full"
      style={{
        background: "rgba(201,184,255,0.08)",
        border: "1px solid rgba(201,184,255,0.2)",
        color: "#C9B8FF",
      }}
    >
      {label}
    </span>
  );
}

export default function Research() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="research"
      className="w-full py-28 px-6 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0D0A1E 0%, #0F0A1E 50%, #1A0F2E 100%)" }}
    >
      {/* Subtle grid lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(201,184,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(201,184,255,0.04) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div ref={ref} className="max-w-5xl mx-auto relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease }}
          className="text-center mb-16"
        >
          <p className="font-dm text-xs tracking-[0.3em] uppercase mb-3" style={{ color: "#A8F0FF" }}>
            Research Station
          </p>
          <h2
            className="font-nunito font-extrabold leading-tight mb-4"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#F8F4FF" }}
          >
            Wind Turbine{" "}
            <span style={{ color: "#A8F0FF" }}>Fault Detection</span>
          </h2>
          <p className="font-dm text-sm max-w-xl mx-auto" style={{ color: "rgba(248,244,255,0.5)" }}>
            S.N. Bose Research Internship · XAI-driven anomaly detection using
            sensor telemetry from operational wind turbines
          </p>
        </motion.div>

        {/* Metrics grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-16">
          <MetricCard value={99.7} decimals={1} suffix="%" label="Accuracy" index={0} inView={inView} />
          <MetricCard value={0.98} decimals={2} label="ROC-AUC" index={1} inView={inView} />
          <MetricCard value={10000} suffix="+" label="Training Samples" index={2} inView={inView} />
          <MetricCard value={6} label="Sensor Features" index={3} inView={inView} />
          <MetricCard value={30} suffix="%" label="Training Time Cut" index={4} inView={inView} />
        </div>

        {/* Chart + description panel */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease, delay: 0.2 }}
            className="rounded-3xl p-6"
            style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(201,184,255,0.1)" }}
          >
            <FeatureChart inView={inView} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease, delay: 0.3 }}
          >
            <p className="font-dm text-sm leading-relaxed mb-6" style={{ color: "rgba(248,244,255,0.6)" }}>
              Built an explainable AI pipeline combining Random Forest and XGBoost
              to detect early-stage turbine faults. Used SMOTE for class balancing
              and SelectKBest for feature reduction — cutting training time by 30%
              without sacrificing accuracy. LIME explainability confirmed nacelle
              and gearbox temperature as the dominant fault indicators, matching
              domain-expert intuition.
            </p>
            <div className="flex flex-wrap gap-2">
              {["Random Forest", "XGBoost", "LIME Explainability", "SMOTE", "SelectKBest", "Python"].map(t => (
                <ResearchTag key={t} label={t} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}