# GEOMETRY LAB
### *Visualize. Explore. Understand Geometry.*

An interactive 3D and WebXR Augmented Reality mathematics laboratory built with **React**, **Vite**, **Three.js**, **React Three Fiber**, and **WebXR Device API**.

---

## Key Modules

1. **Home & Laboratory Dashboard** — Futuristic dark-navy UI with animated 3D hero geometry and quick status diagnostics.
2. **3D Geometry Explorer (11 Solids)** — Cube, Cuboid, Sphere, Hemisphere, Cylinder, Cone, Frustum, Square Pyramid, Triangular Pyramid, Triangular Prism, and Rectangular Prism with 360° orbit, zoom, X/Y/Z offset, dimension sliders, color customization, solid/wireframe toggle, vertex/edge/face inspection, and measurement labels.
3. **Augmented Reality Lab (WebXR + Hit Testing)** — Requests camera/XR capabilities, detects real-world surfaces with WebXR Hit Test (`immersive-ar`), anchors 3D solids at detected surface poses, and supports scaling, rotation, shape switching, and live measurement overlays. Includes an honest, clearly labeled **Interactive 3D Tabletop Fallback** (and optional Camera Reference Preview) when WebXR is unavailable on the current browser/device.
4. **2D → 3D Transformation Lab** — Smooth animations transforming Square → Cube, Rectangle → Cuboid, Circle → Cylinder, Circular Sector → Cone (isometric bending), and Semicircle → Sphere.
5. **Cross-Section Explorer** — Real-time WebGL clipping plane with exact 3D-to-2D intersection polygon extraction, Shoelace area/perimeter calculation, and 2D cross-section classification.
6. **3D Net Visualizer** — Interactive folding & unfolding nets for Cube, Cuboid, Cylinder, Cone, and Square Pyramid with play/pause, speed controls (`0.5×`, `1×`, `2×`), and surface area calculations.
7. **Geometry Formula Lab** — Categorized 2D, 3D, and Coordinate Geometry formulas with diagrams, worked examples, and instant live computation.
8. **Geometry Construction Lab** — Interactive coordinate grid canvas to place points, segments, rays, lines, parallel & perpendicular lines, triangles, circles, and measure angles & distances.
9. **Quiz Arena** — Multiple-choice geometry challenges across Easy, Medium, and Difficult levels with optional 30-second countdown timer, explanations, and score breakdown.
10. **Guided Learning** — Step-by-step interactive 3D lessons for Cube, Cylinder, Cone, Sphere, and Square Pyramid.
11. **Interactive Geometry Calculator** — Decimal-aware inputs with validation and full step-by-step derivations.

---

## Installation & Local Development

```bash
# 1. Navigate to project directory
cd geometry-lab

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Run unit tests (mathematical engine, geometry builders, cross-section math)
npm test

# 5. Build production bundle
npm run build
```

---

## Deployment Instructions

1. Run `npm run build` to generate the optimized static bundle inside `dist/`.
2. Deploy `dist/` to any static host with **HTTPS enabled** (such as Vercel, Netlify, Cloudflare Pages, or GitHub Pages).
3. Configure SPA fallback rewrites so all client-side routes (e.g. `/ar-lab`, `/explorer`) resolve to `index.html`.
   > **Important:** HTTPS is mandatory in production browsers for WebXR (`navigator.xr`) and Camera (`getUserMedia`) permissions.

---

## Device & Browser Compatibility

| Platform / Browser | 3D WebGL Modules | WebXR Augmented Reality (`immersive-ar`) |
| --- | --- | --- |
| **Android Chrome / Edge (ARCore device)** | Full Support | **Full WebXR Hit-Test AR** |
| **Desktop Chrome / Edge / Firefox** | Full Support | Not natively supported without AR hardware; **Interactive 3D Fallback** active |
| **iOS Safari** | Full Support | WebXR Hit Test not exposed by Safari; **Interactive 3D Fallback** active |
| **Insecure HTTP (non-localhost)** | Full Support | Blocked by browser security policy (requires HTTPS) |
