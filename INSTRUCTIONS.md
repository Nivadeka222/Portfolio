# NIVA PORTFOLIO — MASTER INSTRUCTION FILE
*Use this file at the start of every new chat session. Paste it fully.*

---

## 0. CONTEXT

This is a premium portfolio website for **Niva Rani Deka**, a female AI/ML engineer and full-stack developer from NIT Silchar. The portfolio is built like a cinematic interactive experience — not a standard resume website. An AI guardian character named **Nova** guides visitors through Niva's universe.

All Blender and asset work is COMPLETE. Every new chat picks up from where the previous day ended and writes code only.

---

## 1. PERSONAL INFO

| Field | Value |
|---|---|
| Full Name | Niva Rani Deka |
| Email | niva_ug23@ei.nits.ac.in |
| Phone | +91 9387968944 |
| GitHub | github.com/Nivadeka222 |
| LinkedIn | Niva Rani Deka (search by name) |
| College | National Institute of Technology, Silchar |
| Degree | B.Tech, Electronics and Instrumentation Engineering |
| CGPA | 7.9 |
| Batch | Aug 2023 – Jun 2027 |
| Location | Assam, India |

---

## 2. THE CHARACTER — NOVA

Nova is NOT a cute alien. Nova is a **celestial mech-angel AI guardian** — a pink and white armored female character with mechanical wings, horn details, and a sleek futuristic suit.

### Visual Description (EXACT — based on actual GLB files)
- **Body:** White and black armored bodysuit. White is the dominant color on torso, legs, arms. Black fills the joints, gaps, and secondary panels. NO pink on the body itself.
- **Wings:** Large mechanical wings attached to her back — **solid pink** (`#FFB7C5`) blades with small cyan (`#A8F0FF`) glowing strip details. Wings are a SEPARATE GLB file.
- **Head:** Armored helmet/mask with horn-like protrusions. White and black. No face visible — full mech helmet.
- **Overall silhouette:** Feminine, armored, powerful. Wings spread wide behind her making her silhouette iconic.
- **Material:** Matte armor panels (not shiny). Cyan glow only on wing strips.
- Think: Honkai Star Rail mech unit meets Pixar Soul warmth

### Character Role in Story
> *"Nova fell from the stars to show you a world where AI meets wonder."*

Nova represents Niva's philosophy: building AI that feels magical, not just functional. Nova appears in every section guiding the visitor.

### Nova's GLB Files (all in `public/assets/nova/`)
| File | Content |
|---|---|
| `nova_idle.glb` | Nova mesh + breathing idle animation (Mixamo, with skin) |
| `nova_wave.glb` | Nova mesh + wave animation (Mixamo, with skin) |
| `nova_point.glb` | Nova mesh + pointing forward animation (Mixamo, with skin) |
| `nova_fly.glb` | Nova mesh + flying animation (Mixamo, with skin) |
| `wings.glb` | Mechanical wings only (separate, animated in R3F via code) |
| `body.glb` | Raw body mesh (backup reference, not used in production) |

### Nova's Colors (applied via R3F meshStandardMaterial, not Blender)
| Part | Color | Hex | Notes |
|---|---|---|---|
| Main suit white panels | Pearl White | `#F8F4FF` | Dominant body color |
| Dark joints/gaps | Near Black | `#1A1A2E` | Secondary body panels |
| Wing blades | Sakura Pink | `#FFB7C5` | All wing surfaces |
| Wing glow strips | Soft Cyan | `#A8F0FF` | Small accent strips on wings only |
| Helmet | Pearl White + Near Black | — | Match body scheme |

**Important:** Body has NO pink. Pink is ONLY on wings. Keep body strictly white + black/dark.

---

## 3. THE WORLD AESTHETIC

### Core Vibe
**"A celestial sakura garden floating between stars and earth"**

NOT: dark, cyberpunk, matrix, hacker, neon overload
YES: warm, whimsical, pastel, cinematic, Pixar-premium

### Visual References
- Honkai Star Rail (character + environment style)
- Pixar's Soul (warm light, particle magic)
- Apple product pages (clean sections, breathing room)
- Studio Ghibli (warmth, nature, wonder)
- Awwwards top portfolios (scroll feel, micro-interactions)

### Environment Elements
- Floating sakura island (Nova stands on it in hero)
- Pink cherry blossom petals drifting constantly
- Star-lit deep cosmos sky (intro only)
- Aurora/nebula gradient background (violet + pink + cyan)
- Soft god-rays from above
- Firefly-like gold particles floating throughout
- NO meadow, NO UFO, NO dark terminal aesthetic

---

## 4. COLOR PALETTE (CSS VARIABLES)

```css
--sakura-pink:     #FFB7C5   /* Primary — petals, glow, accents */
--pearl-white:     #F8F4FF   /* Backgrounds, Nova suit */
--celestial-violet:#C9B8FF   /* Sky, aurora, section gradients */
--star-gold:       #FFE8A3   /* Particles, sparkles, stars */
--soft-cyan:       #A8F0FF   /* Wing tips, tech glow, links */
--deep-cosmos:     #0D0A1E   /* Intro space background only */
--deep-violet:     #2A1A2E   /* Dark accents, joints */
--earth-rose:      #E8739A   /* CTA buttons, highlights */
--cream-light:     #FDF6FF   /* Section backgrounds (light) */
--mist-lavender:   #EDE7FF   /* Alternate section backgrounds */
```

---

## 5. TYPOGRAPHY

| Role | Font | Weight | Source |
|---|---|---|---|
| Display / Hero headline | Nunito | 800 | Google Fonts |
| Section titles | Nunito | 700 | Google Fonts |
| Body / Paragraphs | DM Sans | 400, 500 | Google Fonts |
| Code / Metrics | JetBrains Mono | 400 | Google Fonts |

Load via Google Fonts in `index.html`. Preconnect + preload both.

---

## 6. TECH STACK

```
React 18 + Vite 5
React Three Fiber (@react-three/fiber)
@react-three/drei
Three.js (via R3F)
Framer Motion 11
GSAP 3 (intro particle sequence only)
@studio-freight/lenis (smooth scroll)
Tailwind CSS 3
```

### Rule
- Three.js/R3F: **Intro scene + Hero 3D canvas only**
- Framer Motion: **All 2D section animations**
- GSAP: **Particle birth sequence only**
- CSS Keyframes: **Ambient loops (petals, glow pulses)**
- Lenis: **Smooth scroll, paused during intro**

---

## 7. PROJECT STRUCTURE

```
niva-portfolio/
├── public/
│   └── assets/
│       └── nova/
│           ├── nova_idle.glb
│           ├── nova_wave.glb
│           ├── nova_point.glb
│           ├── nova_fly.glb
│           ├── wings.glb
│           └── body.glb
│
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   │
│   │   ├── nova/
│   │   │   ├── NovaModel.jsx        ← loads GLB, applies materials, plays animation
│   │   │   ├── WingsModel.jsx       ← loads wings.glb, slow rotation + glow
│   │   │   └── NovaCanvas.jsx       ← R3F Canvas wrapper (hero + intro)
│   │   │
│   │   ├── intro/
│   │   │   └── IntroSequence.jsx    ← full cinematic intro orchestrator
│   │   │
│   │   ├── sections/
│   │   │   ├── Hero.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Skills.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── Research.jsx
│   │   │   ├── Achievements.jsx
│   │   │   └── Contact.jsx
│   │   │
│   │   └── ui/
│   │       ├── Button.jsx
│   │       ├── Tag.jsx
│   │       ├── SectionTitle.jsx
│   │       ├── AnimatedCounter.jsx
│   │       ├── ProjectCard.jsx
│   │       ├── SkillNode.jsx
│   │       └── AchievementCard.jsx
│   │
│   ├── context/
│   │   ├── IntroContext.jsx         ← introComplete boolean
│   │   └── ScrollContext.jsx        ← Lenis instance
│   │
│   ├── hooks/
│   │   ├── useScrollProgress.js
│   │   ├── useInView.js
│   │   └── useReducedMotion.js
│   │
│   ├── data/
│   │   ├── skills.js
│   │   ├── projects.js
│   │   ├── achievements.js
│   │   └── timeline.js
│   │
│   ├── animations/
│   │   ├── variants.js              ← all Framer Motion variants
│   │   └── easing.js               ← custom cubic bezier curves
│   │
│   └── styles/
│       ├── globals.css              ← CSS variables + resets
│       └── animations.css          ← keyframe library
│
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

---

## 8. THE STORY — FULL CINEMATIC FLOW

### Intro Sequence (12 seconds, skippable, shown every visit)

**Scene 1 — The Void (0–2s)**
- Pure deep cosmos black (`#0D0A1E`)
- Tiny star field fades in (CSS or GSAP simple dots)
- One bright star pulses at center screen
- No text. No UI. Just the star breathing.

**Scene 2 — Star Explosion (2–5s)**
- The center star rapidly expands (scale + glow)
- GSAP particle explosion: 3000–5000 gold + pink particles burst outward in all directions
- Particles scatter to random positions on screen
- Brief flash of white light at peak

**Scene 3 — Nova Forms (5–8s)**
- Particles reverse direction — each flies inward
- They converge and swirl into a humanoid silhouette shape
- Nova's GLB (`nova_idle.glb`) fades in opacity 0→1 exactly as particles settle
- Wings unfurl slowly (WingsModel.jsx rotates wing panels open)
- Her eyes glow (emissive material pulse in R3F)

**Scene 4 — World Reveals (8–10s)**
- Camera pulls back slightly
- Background transitions: deep cosmos → aurora gradient (violet + pink)
- Sakura petal particles begin falling from top
- Floating island platform fades in beneath Nova's feet
- Ambient gold firefly particles appear

**Scene 5 — Welcome (10–12s)**
- Nova raises hand (switch to nova_wave.glb animation)
- Text fades in staggered:
  - Line 1: `"Hi, I'm Niva Rani Deka"` (Nunito 800, large)
  - Line 2: `"AI Engineer · ML Researcher · Full-Stack Developer"` (DM Sans, subtitle)
- CTA button appears: **"Enter My Universe"** (sakura pink, pill shape)
- Skip button visible throughout entire intro (top right, subtle)

**Transition**
- Click CTA → intro unmounts → Lenis enabled → main content scrolls in
- Intro state saved in sessionStorage: shown every visit (not just first)

---

## 9. SECTION-BY-SECTION DESIGN

### Section 1 — HERO
**Background:** R3F canvas full screen. Aurora gradient sky. Floating sakura island. Petal particles.
**Nova:** Center frame, idle breathing animation, wings slowly pulse open/close.
**Text:** Left-aligned. `"Building AI that feels like magic"` — Niva's tagline.
**Scroll indicator:** Subtle animated down arrow at bottom.
**Navbar:** Hidden during intro, fades in as floating pill after intro complete.

---

### Section 2 — ABOUT
**Theme:** Celestial timeline — stars connected by glowing lines.
**Background:** `--mist-lavender` gradient, soft.
**Nova:** Right side, `nova_point.glb` animation (pointing at timeline items).
**Content:**
- Brief intro paragraph: *"I'm Niva, a B.Tech student at NIT Silchar building AI applications that solve real problems — with a touch of whimsy."*
- Timeline items (scroll-triggered, reveal one by one):
  1. 2020–2022 — Gurukul Grammar School, Guwahati (92.2% Grade 10, 85% Grade 12)
  2. Aug 2023 — Joined NIT Silchar, EIE Department
  3. Feb 2026 — Built StudyAI, first RAG product
  4. Apr 2026 — EduPilot at TenzorX National AI Hackathon
  5. May 2026 — Fake Research Paper Detector (97% F1)
  6. Jun 2026 — S.N. Bose ML Research Internship
**Animation:** Each timeline node fades + slides in on scroll. Connecting line draws itself.

---

### Section 3 — SKILLS LAB
**Theme:** Nova's technology constellation — floating holographic orbs in space.
**Background:** Deep violet gradient (`#1A0F2E` → `#2A1A2E`).
**Nova:** Center/left, surrounded by orbiting skill nodes.
**Layout:** Skill nodes float around Nova in loose orbital pattern. SVG lines connect related nodes.
**Skills (from resume):**

*AI/ML Core:*
- Python, PyTorch, LangChain, LangGraph, CrewAI, RAG, Gemini API, Pinecone, ChromaDB

*Frontend:*
- React.js, Vite, Tailwind CSS, TypeScript, Next.js

*Backend:*
- FastAPI, REST APIs, Async Python

*Tools:*
- Git, Docker, Vercel, Railway

**Each node:** Circular, glassmorphism style, icon + label. Hover → expands, shows description.
**Animation:** Nodes float with staggered CSS animation-delay. Hover = Framer Motion scale.

---

### Section 4 — PROJECTS
**Theme:** Portal doors floating in the aurora sky.
**Background:** `--cream-light` with aurora gradient top edge.
**Nova:** Small, beside each card as visitor hovers.
**Layout:** 3 large cards in a row (desktop), stacked (mobile).

**Card 1 — Fake Research Paper Detector**
- Tags: RoBERTa · PyTorch · FastAPI · Chrome Extension
- Metric highlight: **97% F1 Score**, processes in under 3s
- Description: Fine-tuned RoBERTa on 10K+ samples. Chrome Extension auto-analyzes arXiv papers.
- Links: GitHub repo

**Card 2 — StudyAI**
- Tags: RAG · LangChain · ChromaDB · Gemini · FastAPI · React
- Metric highlight: **100+ active users**, 40% latency reduction
- Description: RAG pipeline with semantic chunking over PDFs. MCQ generation + auto-scoring.
- Links: GitHub repo

**Card 3 — EduPilot**
- Tags: LangGraph · Claude API · Pinecone · LangChain · ML
- Metric highlight: **60% research time cut**, 85%+ model accuracy
- Description: Multi-agent AI platform. Semantic search over 50K+ program embeddings.
- Links: GitHub repo

**Bonus Card (4th, smaller) — App Compiler**
- Tags: Next.js · FastAPI · Groq · LangChain · TypeScript
- Description: Natural language → full app blueprint with live iframe preview.

**Card animation:** Framer Motion whileInView stagger. Hover = scale 1.03 + glow border.

---

### Section 5 — RESEARCH STATION
**Theme:** AI Data Observatory — holographic sensor panels floating in space.
**Background:** Dark violet (`#0F0A1E`) with subtle grid lines.
**Nova:** `nova_point.glb`, pointing at data panels.
**Content:** S.N. Bose Research Project — Wind Turbine Fault Detection

**Animated metrics (count up on scroll into view):**
- 99.7% Accuracy
- 0.98 ROC-AUC
- 10,000 Training Samples
- 6 Sensor Features analyzed
- 30% Training time reduction

**Visual:** Simple animated bar chart SVG showing feature importance (nacelle temp, gearbox temp as top bars).
**Tags:** Random Forest · XGBoost · LIME Explainability · SMOTE · SelectKBest · Python

---

### Section 6 — ACHIEVEMENTS
**Theme:** Star collection — each achievement is a glowing star card.
**Background:** `--mist-lavender`.
**Layout:** Grid of achievement cards, each with icon + title + description.

**Achievement Cards:**
1. 🏆 1st Runner-Up — UI/UX Track, NITS Hack 2024, NIT Silchar
2. 🔬 S.N. Bose Research Internship — ML Research, Jun–Jul 2026
3. 🤖 TenzorX 2026 National AI Hackathon — Team BrownCookie, Poonawalla Fincorp
4. 🎨 GDG UI/UX Member — Mentored 150+ juniors (May 2024–Jul 2025)
5. 💻 600+ DSA Problems — LeetCode, GeeksforGeeks, Codeforces
6. ✍️ E-Cell Content Writer — Blogs, events, social media (Aug 2023–Feb 2024)

**Certifications strip:**
- Python Essentials 1 & 2 — Cisco
- Multi AI Agent Systems — DeepLearning.AI

**Animation:** Cards float in staggered. Counter animates on view.

---

### Section 7 — CONTACT (Launch Pad)
**Theme:** Nova ascends back to the stars.
**Background:** Returns to deep cosmos gradient. Aurora streaks.
**Nova:** `nova_fly.glb` animation — she slowly rises upward.
**Headline:** `"Let's Build The Future Together"`
**Subtext:** `"Whether it's a research collaboration, internship, or just a conversation about AI — I'm here."`

**Contact links (pill buttons, glassmorphism):**
- 📧 niva_ug23@ei.nits.ac.in
- 💼 LinkedIn — Niva Rani Deka
- 🐙 GitHub — Nivadeka222
- 📄 Resume (PDF download)

**CTA Button:** `"Get In Touch"` → opens email client
**Animation:** Nova slowly rises as user scrolls. Wings fully open. Gold particles trail upward.

---

## 10. NAVBAR

**Style:** Floating pill, centered, appears after intro completes on first scroll.
**Background:** Glassmorphism (`rgba(248, 244, 255, 0.15)` + blur)
**Links:** About · Skills · Projects · Research · Achievements · Contact
**Active state:** Sakura pink underline/dot
**Mobile:** Hamburger → slide-in drawer

---

## 11. ANIMATION RULES

| Type | Tool | When |
|---|---|---|
| Intro particle birth | GSAP | Intro sequence only |
| 3D Nova rendering | React Three Fiber | Intro + Hero canvas |
| Section reveal | Framer Motion whileInView | All 2D sections |
| Hover interactions | Framer Motion whileHover | Cards, buttons, nodes |
| Ambient loops | CSS @keyframes | Petals, glow, float |
| Smooth scroll | Lenis | After intro completes |
| Counter animations | Custom hook + requestAnimationFrame | Achievements, Research |

**Core easing curve:** `[0.22, 1, 0.36, 1]` — use for all Framer transitions.
**Standard duration:** 0.7s reveals, 0.3s hovers, 1.2s hero elements.

---

## 12. PERFORMANCE RULES

- Lighthouse target: **90+**
- R3F canvas only in Hero section — unmount when scrolled past
- All sections below hero: `React.lazy()` + Suspense
- Fonts: preconnect + preload in index.html
- Images: none (all SVG or 3D)
- Particle count: 5000 intro, 200 ambient petals, halved on mobile
- Lenis `lerp: 0.08` (cinematic slow smooth)
- `prefers-reduced-motion`: replace all animations with simple opacity fades

---

## 13. RESUME DATA — COMPLETE

### Education
```
NIT Silchar — B.Tech EIE — CGPA 7.9 — Aug 2023–Jun 2027
Gurukul Grammar School — Grade 12: 85%, Grade 10: 92.2% — 2020–2022
```

### Experience
```
S.N. Bose Research Project — ML Research Intern — Jun–Jul 2026
- XAI fault detection: Random Forest + XGBoost, 99.7% accuracy, 10K samples
- LIME across 6 sensor features (nacelle + gearbox temp = top indicators)
- SMOTE + SelectKBest pipeline, 30% training time reduction
- F1 + ROC-AUC: 0.98 AUC

TenzorX 2026 National AI Hackathon — AI/ML Developer, Team BrownCookie — Apr–May 2026
- EduPilot: Claude API + LangChain + LangGraph, 60% research time reduction
- 50K+ program embeddings in Pinecone
- 2 ML models: 85%+ accuracy (Admit Predictor, ROI Forecaster)
- LangGraph agent auto-fills ~80% loan application fields
```

### Projects
```
Fake Research Paper Detector — May–Jun 2026
RoBERTa fine-tuned on 10K+ samples
97% F1 Score, under 3s processing
Chrome Extension MV3 for arXiv
FastAPI backend, Swagger docs

App Compiler — Apr–Jun 2026
Next.js 16 + FastAPI + Groq (Llama 3.1)
Natural language → app blueprint
Live iframe preview, SSE streaming
Pydantic-validated 5+ stage pipeline

StudyAI — Feb–Mar 2026
RAG: LangChain + ChromaDB + Gemini 2.5 Flash
40% latency reduction, 35% hallucination reduction
MCQ generation + auto-scoring
100+ active users, deployed Railway + Vercel

EduPilot (part of TenzorX) — Apr–May 2026
Multi-agent LangGraph platform
50K+ embeddings Pinecone
Career recommendations across 3 domains
```

### Skills
```
Languages: Python, JavaScript, TypeScript, SQL, C++
Frontend: React.js, Vite, Tailwind CSS, HTML5, Next.js
Backend: FastAPI, REST APIs, Async Python
Databases: PostgreSQL, ChromaDB, Vector Databases
DevOps: Git, GitHub, Docker, Vercel, Railway
AI/ML: PyTorch, LangChain, CrewAI, RAG, LangGraph, Gemini API, Pinecone
DSA: 600+ problems
```

### Achievements
```
1st Runner-Up — UI/UX Track, NITS Hack 2024
S.N. Bose Research Internship 2026
TenzorX National AI Hackathon 2026
GDG UI/UX Member — mentored 150+ juniors
600+ DSA problems
E-Cell Junior Content Writer 2023–2024
Certifications: Python Essentials 1&2 (Cisco), Multi AI Agent Systems (DeepLearning.AI)
```

---

## 14. DAY-BY-DAY BUILD PLAN

### DAY 1 — Foundation ✅ COMPLETE
- [x] Vite + React scaffold created
- [x] All packages installed (R3F, Drei, Framer, GSAP, Lenis, Tailwind)
- [x] `tailwind.config.js` — superseded by `@theme` block in `globals.css` (Tailwind v4 pattern)
- [x] `vite.config.js` — confirmed, manualChunks fixed for rolldown build engine
- [x] `index.html` — Google Fonts preload (Nunito 800, DM Sans 400/500, JetBrains Mono)
- [x] `src/styles/globals.css` — CSS variables, resets, Tailwind v4 theme tokens
- [x] `src/styles/animations.css` — keyframe library (float, petal-fall, glow-pulse)
- [x] `src/animations/variants.js` — all Framer Motion variants
- [x] `src/animations/easing.js` — custom curves
- [x] `src/data/skills.js` — full skills array
- [x] `src/data/projects.js` — 4 projects with all details
- [x] `src/data/achievements.js` — 6 achievements + 2 certs
- [x] `src/data/timeline.js` — 6 timeline events
- [x] `src/context/IntroContext.jsx`
- [x] `src/context/ScrollContext.jsx` (Lenis)
- [x] `src/main.jsx` — wrap with contexts
- [x] `src/App.jsx` — basic shell
- [x] `src/utils/cn.js` — Tailwind class merger

**End state:** Empty app runs, Tailwind works, contexts ready, data files complete. ✅ Verified with clean production build.

---

### DAY 2 — Nova 3D Setup ✅ COMPLETE
- [x] `src/components/nova/NovaModel.jsx` — loads any Nova GLB, applies pearl-white/near-black materials via meshStandardMaterial, plays animation via useAnimations, uses SkeletonUtils.clone to preserve Mixamo bone bindings
- [x] `src/components/nova/WingsModel.jsx` — built, but **wings removed from production scope** (see note below)
- [x] `src/components/nova/NovaCanvas.jsx` — R3F Canvas, no OrbitControls, ambient + directional + pink/cyan point lights, Nova composed
- [x] Nova renders correctly at `localhost:5173` on a plain white page
- [x] Colors applied via R3F materials (NOT Blender — all in code)
- [x] Idle breathing animation confirmed playing

**Scope change:** Wings (`wings.glb`) could not be reliably posed open/closed as a separate rig relative to Nova's body — positioning and animation fought constantly and never seated correctly on her back. **Decision: ship Nova body-only for now.** `WingsModel.jsx` remains in the codebase unused in case the wing rig gets fixed later (e.g. exported as a proper child bone of Nova's armature instead of a standalone GLB).

**End state:** Nova renders in browser, correct colors, idle animation playing. Wings deferred.

---

### DAY 3 — Intro Sequence
- [ ] `src/components/intro/IntroSequence.jsx` — master orchestrator
- [ ] Scene 1: Black screen + star field (CSS) + pulsing center star (GSAP scale/opacity)
- [ ] Scene 2: Star explosion — GSAP particle burst (3000 particles, gold + pink, scatter outward)
- [ ] Scene 3: Particles converge inward → Nova GLB fades in (opacity 0→1). *(Wing unfurl step removed — wings deferred, see Day 2 note.)*
- [ ] Scene 4: Background transitions to aurora gradient → petals begin falling → island fades in
- [ ] Scene 5: nova_wave.glb plays → text fades in staggered → CTA button appears
- [ ] Skip button: always visible top-right, skips to main content
- [ ] sessionStorage: `introSeen` NOT used — show every visit per spec
- [ ] On CTA click: intro unmounts, Lenis enables, main content mounts
- [ ] `src/context/IntroContext.jsx` — `introComplete` toggles

**End state:** Full 12-second cinematic intro plays end to end. Skip works. Transition to main content works.

---

### DAY 4 — Hero Section
- [ ] `src/components/sections/Hero.jsx`
- [ ] R3F canvas full screen (reuse NovaCanvas, switch to idle animation)
- [ ] Aurora gradient sky background (CSS, behind canvas)
- [ ] Floating island (simple SVG or Three.js plane with texture beneath Nova)
- [ ] Sakura petal particle system (R3F Points or CSS absolute positioned divs with animation)
- [ ] Gold firefly particles (small glowing spheres, random drift in useFrame)
- [ ] Left-aligned hero text: `"Building AI that feels like magic"` + name + subtitle
- [ ] `"Explore My Universe"` scroll button — smooth scrolls to About
- [ ] Parallax: petals move at different speed than Nova on scroll
- [ ] Navbar: `src/components/layout/Navbar.jsx` — appears on first scroll, glassmorphism pill
- [ ] Lenis enabled, smooth scroll working

**End state:** Hero is a living celestial scene. Navbar appears on scroll. Feels premium.

---

### DAY 5 — About + Skills
- [ ] `src/components/sections/About.jsx`
- [ ] Mist lavender background
- [ ] Intro paragraph about Niva
- [ ] Timeline component: 6 events from `data/timeline.js`
- [ ] Each timeline node: circle + line + card, reveals on scroll (Framer whileInView)
- [ ] SVG connecting line draws itself (strokeDashoffset animation)
- [ ] Nova (2D illustration or small 3D canvas): pointing pose — `nova_point.glb`
- [ ] `src/components/sections/Skills.jsx`
- [ ] Dark violet background
- [ ] `src/components/ui/SkillNode.jsx` — glassmorphism circle, icon + label
- [ ] Nodes arranged in loose constellation (absolute positioned with CSS)
- [ ] CSS float animation with staggered delays
- [ ] SVG lines connecting related skill clusters
- [ ] Hover: Framer scale + tooltip description
- [ ] Skills data from `data/skills.js`

**End state:** About timeline reveals smoothly. Skills constellation floats and glows.

---

### DAY 6 — Projects Section
- [ ] `src/components/sections/Projects.jsx`
- [ ] Cream light background with aurora gradient top edge
- [ ] `src/components/ui/ProjectCard.jsx`
- [ ] 4 cards (3 main + 1 smaller App Compiler)
- [ ] Each card: gradient border (sakura pink → cyan), glassmorphism bg
- [ ] Tech tags: `src/components/ui/Tag.jsx` — pill shaped, colored by category
- [ ] Metric badges: highlighted numbers (97% F1, 100+ users etc.)
- [ ] GitHub link button on each card
- [ ] Hover: scale 1.03 + glow border intensifies + subtle shadow
- [ ] Scroll reveal: cards stagger in from bottom (Framer whileInView, 0.15s stagger)
- [ ] Mobile: single column stack

**End state:** Projects section looks like premium SaaS showcase, not a resume list.

---

### DAY 7 — Research + Achievements
- [ ] `src/components/sections/Research.jsx`
- [ ] Dark violet background, subtle grid lines (CSS)
- [ ] S.N. Bose project details
- [ ] `src/components/ui/AnimatedCounter.jsx` — counts up when in view
- [ ] 5 animated metrics: 99.7%, 0.98, 10K, 6, 30%
- [ ] Simple SVG bar chart: feature importance visualization (nacelle temp + gearbox temp as top bars)
- [ ] Tech tags
- [ ] Nova pointing (small, positioned right side)
- [ ] `src/components/sections/Achievements.jsx`
- [ ] Mist lavender background
- [ ] `src/components/ui/AchievementCard.jsx` — star/glow card style
- [ ] 6 achievement cards + certifications strip
- [ ] Cards float in staggered on scroll
- [ ] Emoji icons for each achievement

**End state:** Research feels like a data observatory. Achievements feel celebratory.

---

### DAY 8 — Contact + Footer
- [ ] `src/components/sections/Contact.jsx`
- [ ] Deep cosmos background (back to dark, cinematic end)
- [ ] Aurora streaks (CSS animation)
- [ ] Nova flying upward — `nova_fly.glb` in small R3F canvas OR CSS positioned PNG
- [ ] Gold particle trail rising with Nova
- [ ] Headline: `"Let's Build The Future Together"`
- [ ] 4 contact link pills (email, LinkedIn, GitHub, Resume PDF)
- [ ] `"Get In Touch"` CTA → `mailto:niva_ug23@ei.nits.ac.in`
- [ ] `src/components/layout/Footer.jsx` — minimal, name + copyright + social icons
- [ ] Resume PDF: place in `public/assets/Niva_Resume.pdf`
- [ ] All external links working

**End state:** Site is functionally complete end to end.

---

### DAY 9 — Mobile Responsive + Performance
- [ ] Full mobile pass (375px iPhone SE as baseline)
- [ ] Navbar: hamburger menu → slide drawer on mobile
- [ ] Hero: text repositions, Nova smaller
- [ ] Skills: nodes reflow to 3-column grid on mobile (not constellation)
- [ ] Projects: single column
- [ ] R3F canvas: reduce particle count on mobile via `window.matchMedia`
- [ ] `useReducedMotion` hook: replace animations with simple fades if preferred
- [ ] React.lazy() on all sections except Hero
- [ ] Suspense fallbacks
- [ ] Run Lighthouse — fix anything below 90
- [ ] Check all console errors

**End state:** Site works beautifully on mobile. Lighthouse 90+.

---

### DAY 10 — Polish + Deploy
- [ ] Full walkthrough desktop + mobile
- [ ] Timing review: slow down any animation that feels rushed
- [ ] Consistent easing curves throughout
- [ ] Check Nova materials look correct on different screens
- [ ] All links verified (GitHub, LinkedIn, email, resume PDF)
- [ ] `public/favicon.svg` — update to Nova-themed or sakura icon
- [ ] `README.md` — write proper README
- [ ] Vite build: `npm run build` → fix any build errors
- [ ] Deploy to Vercel: connect GitHub repo → auto-deploy
- [ ] Test live URL on desktop + mobile + different browsers
- [ ] Share live URL

**End state:** Live portfolio deployed at Vercel URL.

---

## 15. KEY DECISIONS REFERENCE

| Decision | Choice | Reason |
|---|---|---|
| Character format | GLB via R3F | Full 3D, animatable, premium |
| Animation source | Mixamo with skin | Correct bone binding to Nova mesh |
| Intro engine | GSAP | Particle timeline precision |
| Section animations | Framer Motion | Declarative, component-scoped |
| Ambient | CSS keyframes | GPU composited, zero JS overhead |
| Scroll | Lenis lerp 0.08 | Cinematic slow feel |
| Colors | Applied in R3F code | Mixamo strips Blender materials |
| 3D scope | Hero + Intro only | Lighthouse 90+ protection |
| Wings | Separate GLB | Independent animation control |
| State | React Context only | Only 2 global states needed |

---

## 16. CLAUDE BEHAVIOUR RULES

- **Never assume the user's idea is technically feasible.** Always think critically before implementing. If an asset is too large, a technique won't work on web, or an approach will hurt performance — say so immediately with the reason and a real alternative.
- **Always think about web performance first.** A 200MB video, 400MB GLB, or 4K texture is never acceptable as-is. Question it before writing a single line of code.
- **Asset size targets:** Video bg ≤ 5MB (WebM loop), Hero GLB ≤ 8MB (Draco compressed), Textures ≤ 2K.
- **The website must feel premium.** Every decision — typography, easing, lighting, spacing — should feel intentional and cinematic, not templated.

---

## 17. ASSET DECISIONS (updated per session)

| Asset | Decision |
|---|---|
| Nebula background | `public/assets/nebula.mp4` — loaded as VideoTexture in R3F. Must be compressed to ≤5MB before deploy. |
| Island | `public/assets/island.glb` — Draco-compressed GLB. Must be ≤8MB. Emissive cyan/pink veins added in Three.js code, not baked. |
| Intro engine | Switched from GSAP 2D canvas to **R3F Points + postprocessing Bloom** for particle burst. Looks dramatically better. |

---

## 18. HOW TO USE THIS FILE IN NEW CHATS

Start every new chat with:

> *"I am building Niva's portfolio. Here is the master instruction file: [paste this entire file]. Today is Day X. Day X-1 is complete. Begin Day X tasks now, write all code."*

Then paste the full contents of this file. The AI will have complete context and begin coding immediately without re-explanation.

---

*Master instruction file. Last updated: Day 3 complete, starting Day 4. Update the "completed" checkboxes as each day finishes.*