// src/components/layout/Navbar.jsx
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Research", href: "#research" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

// ─── Desktop Nav ──────────────────────────────────────────────────────────────
function DesktopNav({ active }) {
  const handleClick = (e, href) => {
    e.preventDefault();
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="hidden md:flex items-center gap-1">
      {NAV_LINKS.map(({ label, href }) => {
        const isActive = active === href.replace("#", "");
        return (
          <a
            key={label}
            href={href}
            onClick={(e) => handleClick(e, href)}
            className="relative px-4 py-2 text-sm font-dm font-medium transition-colors duration-200 rounded-full"
            style={{
              color: isActive ? "#FFB7C5" : "rgba(248,244,255,0.65)",
            }}
            onMouseEnter={(e) => {
              if (!isActive) e.currentTarget.style.color = "#F8F4FF";
            }}
            onMouseLeave={(e) => {
              if (!isActive) e.currentTarget.style.color = "rgba(248,244,255,0.65)";
            }}
          >
            {label}
            {isActive && (
              <motion.span
                layoutId="nav-dot"
                className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                style={{ background: "#FFB7C5" }}
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
          </a>
        );
      })}
    </nav>
  );
}

// ─── Mobile Drawer ─────────────────────────────────────────────────────────────
function MobileDrawer({ open, onClose }) {
  const handleClick = (e, href) => {
    e.preventDefault();
    onClose();
    setTimeout(() => {
      const id = href.replace("#", "");
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 320);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-40"
            style={{ background: "rgba(13,10,30,0.7)", backdropFilter: "blur(4px)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            className="fixed top-0 right-0 bottom-0 z-50 w-72 flex flex-col pt-24 pb-12 px-8"
            style={{
              background: "rgba(26,15,46,0.95)",
              backdropFilter: "blur(24px)",
              borderLeft: "1px solid rgba(201,184,255,0.1)",
            }}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
          >
            {NAV_LINKS.map(({ label, href }, i) => (
              <motion.a
                key={label}
                href={href}
                onClick={(e) => handleClick(e, href)}
                className="py-4 border-b font-dm font-medium text-lg transition-colors duration-200"
                style={{
                  color: "rgba(248,244,255,0.75)",
                  borderColor: "rgba(201,184,255,0.08)",
                }}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 + 0.1 }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#FFB7C5")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(248,244,255,0.75)")}
              >
                {label}
              </motion.a>
            ))}

            {/* Social links at bottom */}
            <div className="mt-auto flex gap-4">
              {[
                { label: "GH", href: "https://github.com/Nivadeka222" },
                { label: "LI", href: "https://linkedin.com/in/niva-rani-deka" },
              ].map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs tracking-widest uppercase font-dm"
                  style={{ color: "rgba(168,240,255,0.5)" }}
                >
                  {label}
                </a>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ─── Hamburger Icon ───────────────────────────────────────────────────────────
function Hamburger({ open, onClick }) {
  return (
    <button
      onClick={onClick}
      className="md:hidden relative w-8 h-8 flex flex-col justify-center items-center gap-[5px]"
      aria-label={open ? "Close menu" : "Open menu"}
    >
      <motion.span
        className="block w-5 h-[1.5px] rounded-full"
        style={{ background: "#F8F4FF", originX: "50%", originY: "50%" }}
        animate={open ? { rotate: 45, y: 6.5 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.25 }}
      />
      <motion.span
        className="block w-5 h-[1.5px] rounded-full"
        style={{ background: "#F8F4FF" }}
        animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.2 }}
      />
      <motion.span
        className="block w-5 h-[1.5px] rounded-full"
        style={{ background: "#F8F4FF", originX: "50%", originY: "50%" }}
        animate={open ? { rotate: -45, y: -6.5 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.25 }}
      />
    </button>
  );
}

// ─── Main Navbar ──────────────────────────────────────────────────────────────
export default function Navbar() {
  const [visible, setVisible] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const lastScrollY = useRef(0);

  // Show navbar after first scroll
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 80) setVisible(true);
      else setVisible(false);
      lastScrollY.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section tracker
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.replace("#", ""));
    const observers = ids.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { threshold: 0.4 }
      );
      obs.observe(el);
      return obs;
    });

    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  return (
    <>
      <AnimatePresence>
        {visible && (
          <motion.header
            className="fixed top-5 left-1/2 z-50 -translate-x-1/2"
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
          >
            <div
              className="flex items-center gap-2 px-5 py-3 rounded-full"
              style={{
                background: "rgba(26,10,46,0.55)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                border: "1px solid rgba(201,184,255,0.18)",
                boxShadow:
                  "0 8px 32px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,183,197,0.06) inset",
              }}
            >
              {/* Logo mark */}
              <span
                className="font-nunito font-extrabold text-sm mr-3 tracking-tight"
                style={{
                  color: "#FFB7C5",
                  textShadow: "0 0 12px rgba(255,183,197,0.5)",
                }}
              >
                Niva
              </span>

              {/* Divider */}
              <div
                className="hidden md:block w-px h-4 mr-1"
                style={{ background: "rgba(201,184,255,0.2)" }}
              />

              <DesktopNav active={activeSection} />
              <Hamburger open={drawerOpen} onClick={() => setDrawerOpen((v) => !v)} />
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}