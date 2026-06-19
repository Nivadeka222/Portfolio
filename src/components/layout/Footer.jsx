// src/components/layout/Footer.jsx
import { motion } from "framer-motion";

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/Nivadeka222", icon: "🐙" },
  { label: "LinkedIn", href: "https://linkedin.com/in/niva-rani-deka", icon: "💼" },
  { label: "Email", href: "mailto:niva_ug23@ei.nits.ac.in", icon: "📧" },
];

export default function Footer() {
  return (
    <footer
      className="w-full px-6 py-10"
      style={{ background: "#0D0A1E", borderTop: "1px solid rgba(201,184,255,0.08)" }}
    >
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Name + tagline */}
        <div className="text-center sm:text-left">
          <p
            className="font-nunito font-extrabold text-sm tracking-tight mb-0.5"
            style={{ color: "#FFB7C5" }}
          >
            Niva Rani Deka
          </p>
          <p className="font-dm text-xs" style={{ color: "rgba(248,244,255,0.35)" }}>
            Building AI that feels like magic.
          </p>
        </div>

        {/* Social icons */}
        <div className="flex items-center gap-4">
          {SOCIALS.map(({ label, href, icon }) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              whileHover={{ scale: 1.15, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center justify-center w-9 h-9 rounded-full"
              style={{
                background: "rgba(255,183,197,0.08)",
                border: "1px solid rgba(255,183,197,0.18)",
              }}
              aria-label={label}
            >
              <span style={{ fontSize: 14 }}>{icon}</span>
            </motion.a>
          ))}
        </div>

        {/* Copyright */}
        <p className="font-dm text-xs" style={{ color: "rgba(248,244,255,0.3)" }}>
          © 2026 · All rights reserved
        </p>
      </div>
    </footer>
  );
}