# Task: Diagnose grey Nova bug + rework intro sequence (Niva Portfolio, Day 9 complete)

I am working on a React/Vite + R3F portfolio site (full spec below). Days 1–9 are built. Two things need fixing. **Do not refactor anything outside what's described here. Make minimal, targeted changes — preserve existing variable/component names. If something looks technically risky or you're not sure why a piece of code was written a certain way, STOP and ask me before changing it.**

---

## BUG 1 — Nova renders flat grey everywhere, always, from first load

This is NOT a styling preference issue — something is actually broken. Two known suspects, investigate both before fixing:

**Suspect A — multiple WebGL contexts.**
Run a project-wide search for `<Canvas` (react-three-fiber). I already know of at least Hero.jsx, Contact.jsx, and the intro using separate `<Canvas>` elements — there may be more (About/Research with `nova_point`, etc.). The browser console shows:
```
THREE.WebGLRenderer: Context Lost.
```
firing twice on load. Browsers cap simultaneous WebGL contexts (~8–16); too many mounted at once causes the browser to kill contexts, which renders as flat grey with no lighting/materials — exactly the symptom reported. Check:
- How many `<Canvas>` instances exist total across all sections.
- Whether they are all mounted simultaneously (not lazy/conditionally mounted via `react-three-fiber`'s `<Canvas frameloop="demand">`, viewport-based unmounting, or `IntersectionObserver`).
- If this is the cause, consolidate to the minimum number of canvases necessary, or implement mount/unmount based on scroll visibility so off-screen sections don't hold a live WebGL context.

**Suspect B — material assignment logic doesn't match real mesh names.**
`src/components/nova/NovaModel.jsx` assigns materials based on substring-matching `node.name` (looking for `'wing'`, `'joint'`, `'dark'`, `'black'`, `'gap'`). If the actual exported GLB mesh names don't contain these substrings (common with Mixamo/Blender exports — often generic like `Object_2` or a single merged mesh), every mesh silently falls through to one default near-white material, which combined with weak lighting reads as grey.
- Add a temporary `console.log(node.name)` inside the `cloned.traverse()` loop in NovaModel.jsx, load the page, and report the actual mesh names back before editing the matching logic.
- Fix `getMaterial()` to correctly target the real mesh names (exact match or correct substring) so: body = `#F8F4FF` white / `#1A1A2E` black joints (NO pink on body), wings = `#FFB7C5` pink blades with `#A8F0FF` cyan glow strips only.

**Do both diagnostics and report which one (or both) was the actual cause before applying the permanent fix.**

---

## TASK 2 — Rework the intro sequence

Current files: `src/components/intro/IntroSequence.jsx` (orchestrator) and `src/components/intro/IntroScene3D.jsx` (NebulaBackground, CenterStar, ParticleBurst, Fireflies, LightingRig). Note: **Nova is currently NOT rendered anywhere in the intro at all** — Scene 3 "particles converge into Nova" was never wired up. You're building that now, not just modifying it.

### Required flow (confirmed, do not deviate without checking with me):
1. **Scene 1** — Nebula video swirls in background (existing `NebulaBackground`, keep as is unless Bug 1 fix requires changes), stars/particles sparkle in front of it.
2. **Scene 2** — Center star explodes into ~3000–5000 tiny sharp white/gold dust particles (1.5–2px, not confetti-sized), nebula still visible behind.
3. **Scene 3** — Dust converges inward and **Nova materializes** (add `<NovaModel animationName="nova_idle">` here, fade opacity 0→1 in sync with particle convergence), lit by a `SpotLight` god-ray from directly above. **No island. No ground plane of any kind.** She's just centered in space.
4. **Scene 4** — `nova_wave.glb` plays (swap animation to wave).
5. **Scene 5** — After the wave completes, animate the camera (position + fov, via `useFrame`, NOT a CSS transform) to push in on Nova until her head fills roughly 50% of the viewport height. While this happens, "Niva Rani Deka" fades in **large and blurred, behind her head** (depth-of-field text effect — render as a 2D DOM/CSS layer behind the canvas or as a Three.js text plane at a further z-depth with reduced opacity/blur, your call on implementation, but it must read as "behind/distant" not "in front/sharp"). The "Enter My Universe" CTA appears after the name.

### Constraints:
- Keep existing tech-stack rules: R3F/Three for intro 3D only, Framer Motion for 2D overlays, GSAP not required if R3F handles particle timing already (current code already does this via `useFrame`, don't introduce GSAP unless genuinely needed).
- Mobile: keep the existing `isMobile` particle-count reduction pattern; the close-up camera push-in must still look good on a 375px viewport — test framing at that width.
- Asset budget: nebula video ≤5MB, no new GLBs beyond what's listed in the master file's asset table.
- Skip button must keep working from any point in this new sequence.
- Don't touch Hero.jsx, Contact.jsx, or other sections beyond whatever Bug 1's fix requires.

---

## Full project context (for style/color/character accuracy)

**Character — Nova:** celestial mech-angel AI guardian. Body: white (`#F8F4FF`) + black (`#1A1A2E`) armored suit, NO pink on body. Wings (separate GLB, not used in intro yet unless you find it already wired in): solid pink (`#FFB7C5`) with cyan (`#A8F0FF`) glow strips. Full helmet, no visible face. Matte armor, not shiny.

**Color palette:**
```
--sakura-pink: #FFB7C5
--pearl-white: #F8F4FF
--celestial-violet: #C9B8FF
--star-gold: #FFE8A3
--soft-cyan: #A8F0FF
--deep-cosmos: #0D0A1E
--deep-violet: #2A1A2E
--earth-rose: #E8739A
```

**Typography:** Nunito 800 (headline), Nunito 700 (section titles), DM Sans 400/500 (body), JetBrains Mono (metrics).

**Vibe:** Pixar/Honkai Star Rail premium, warm and cinematic — NOT cyberpunk/dark/hacker aesthetic. Aurora/nebula gradients, god-rays, soft particle magic.

**GLB files available** (`public/assets/nova/`): `nova_idle.glb`, `nova_wave.glb`, `nova_point.glb`, `nova_fly.glb`, `wings.glb`, `body.glb`.

---

## Deliverable format
For each file you touch, show me a diff-style summary of what changed and why, not just the full rewritten file. Confirm Bug 1's root cause before moving to Task 2. Flag anything in this prompt that seems technically risky (e.g. if depth-of-field text-behind-head is hard to pull off cleanly) with a concrete alternative, rather than just attempting it silently.
