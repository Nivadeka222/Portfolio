// src/App.jsx
import { Suspense, lazy } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useIntro } from "./context/IntroContext";
import IntroSequence from "./components/intro/IntroSequence";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";

// Lazy-load all sections below the fold
const About = lazy(() => import("./components/sections/About"));
const Skills = lazy(() => import("./components/sections/Skills"));
const Projects = lazy(() => import("./components/sections/Projects"));
const Research = lazy(() => import("./components/sections/Research"));
const Achievements = lazy(() => import("./components/sections/Achievements"));
const Contact = lazy(() => import("./components/sections/Contact"));
const Footer = lazy(() => import("./components/layout/Footer"));

// Minimal section placeholder while lazy loading
function SectionFallback() {
  return (
    <div
      className="w-full"
      style={{ minHeight: "50vh", background: "rgba(13,10,30,0.5)" }}
    />
  );
}

export default function App() {
  const { introComplete } = useIntro();

  return (
    <>
      {/* ── Intro ── shown every visit, unmounts when complete */}
      <AnimatePresence mode="wait">
        {!introComplete && <IntroSequence key="intro" />}
      </AnimatePresence>

      {/* ── Main Site ── fades in after intro */}
      <AnimatePresence>
        {introComplete && (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Persistent navbar */}
            <Navbar />

            {/* Hero — always eager loaded, full screen */}
            <Hero />

            {/* All sections below fold — lazy loaded */}
            <Suspense fallback={<SectionFallback />}>
              <About />
            </Suspense>

            <Suspense fallback={<SectionFallback />}>
              <Skills />
            </Suspense>

            <Suspense fallback={<SectionFallback />}>
              <Projects />
            </Suspense>

            <Suspense fallback={<SectionFallback />}>
              <Research />
            </Suspense>

            <Suspense fallback={<SectionFallback />}>
              <Achievements />
            </Suspense>

            <Suspense fallback={<SectionFallback />}>
              <Contact />
            </Suspense>

            <Suspense fallback={null}>
              <Footer />
            </Suspense>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}