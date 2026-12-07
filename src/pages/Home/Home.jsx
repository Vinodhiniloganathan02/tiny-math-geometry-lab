import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  ArrowRight,
  Camera,
  Box,
  Sparkles,
  Scissors,
  Layers,
  Sigma,
  Compass,
  Trophy,
  GraduationCap,
  Calculator
} from 'lucide-react';
import './Home.css';

function FloatingSolid({ position, speed, color, geometryType }) {
  const ref = useRef();
  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x += delta * speed * 0.45;
    ref.current.rotation.y += delta * speed * 0.65;
    ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed + position[0]) * 0.35;
  });

  return (
    <mesh ref={ref} position={position}>
      {geometryType === 'icosa' && <icosahedronGeometry args={[1.15, 0]} />}
      {geometryType === 'torus' && <torusKnotGeometry args={[0.8, 0.25, 96, 16]} />}
      {geometryType === 'octa' && <octahedronGeometry args={[1.05, 0]} />}
      {geometryType === 'dodeca' && <dodecahedronGeometry args={[0.95, 0]} />}
      <meshStandardMaterial
        color={color}
        wireframe
        emissive={color}
        emissiveIntensity={0.45}
        transparent
        opacity={0.52}
      />
    </mesh>
  );
}

const FEATURES = [
  {
    to: '/explorer',
    icon: Box,
    title: '3D Geometry Explorer',
    desc: 'Inspect 11 interactive 3D solids, vertices, edges, faces, dimensions, and real-time formulas.'
  },
  {
    to: '/ar-lab',
    icon: Camera,
    title: 'Augmented Reality Lab',
    desc: 'Place, scale, and rotate geometric solids on real surfaces using WebXR Hit Testing.'
  },
  {
    to: '/transform',
    icon: Sparkles,
    title: '2D → 3D Transformation',
    desc: 'Animate squares, circles, sectors, and semicircles folding or revolving into 3D solids.'
  },
  {
    to: '/cross-sections',
    icon: Scissors,
    title: 'Cross-Section Explorer',
    desc: 'Slice solids with a dynamic cutting plane and inspect live 2D cross-section polygons & ellipses.'
  },
  {
    to: '/nets',
    icon: Layers,
    title: '3D Net Visualizer',
    desc: 'Unfold cubes, cuboids, cylinders, cones, and pyramids into accurate 2D nets with area breakdowns.'
  },
  {
    to: '/formulas',
    icon: Sigma,
    title: 'Formula Lab',
    desc: 'Explore 2D, 3D, and coordinate geometry formulas with live interactive variable calculators.'
  },
  {
    to: '/construction',
    icon: Compass,
    title: 'Construction Lab',
    desc: 'Draw segments, rays, perpendiculars, triangles, and circles on a coordinate grid with live protractors.'
  },
  {
    to: '/quiz',
    icon: Trophy,
    title: 'Quiz Arena',
    desc: 'Test mastery across Easy, Medium, and Difficult timed challenges with detailed explanations.'
  },
  {
    to: '/learn',
    icon: GraduationCap,
    title: 'Guided Learning',
    desc: 'Step-by-step interactive lessons linking 3D inspection, nets, formulas, and AR placement.'
  },
  {
    to: '/calculator',
    icon: Calculator,
    title: 'Geometry Calculator',
    desc: 'Compute volume, CSA, TSA, and slant heights with step-by-step derivations and decimal support.'
  }
];

export default function Home() {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-canvas-bg" aria-hidden="true">
          <Canvas camera={{ position: [0, 0, 8], fov: 50 }} dpr={[1, 1.5]}>
            <ambientLight intensity={0.5} />
            <pointLight position={[6, 6, 6]} intensity={1.2} color="#00f0ff" />
            <FloatingSolid position={[-4.2, 1.4, -1]} speed={0.7} color="#00f0ff" geometryType="icosa" />
            <FloatingSolid position={[4.3, -1.0, -1.5]} speed={0.55} color="#3b82f6" geometryType="octa" />
            <FloatingSolid position={[3.4, 2.2, -3]} speed={0.45} color="#818cf8" geometryType="dodeca" />
            <FloatingSolid position={[-3.3, -2.0, -2.5]} speed={0.5} color="#22d3ee" geometryType="torus" />
          </Canvas>
        </div>

        <div className="hero-content">
          <div className="hero-logo-lockup">
            <img src={`${import.meta.env.BASE_URL}icons/logo.svg`} alt="GEOMETRY LAB" className="hero-logo-img" />
            <span className="badge">INTERACTIVE AR MATHEMATICS LABORATORY</span>
          </div>

          <h1 className="hero-title">
            GEOMETRY <span className="hero-title-accent">LAB</span>
          </h1>
          <p className="hero-tagline">Visualize. Explore. Understand Geometry.</p>

          <p className="hero-intro">
            Transform abstract mathematical formulas into tangible spatial understanding. Inspect 3D solids,
            slice cross-sections in real time, unfold geometric nets, construct Euclidean proofs, and place
            shapes onto your desk with WebXR Augmented Reality.
          </p>

          <div className="hero-actions">
            <Link to="/explorer" className="btn btn-primary btn-lg">
              Start Exploring <ArrowRight size={18} />
            </Link>
            <Link to="/ar-lab" className="btn btn-secondary btn-lg">
              <Camera size={18} /> Enter AR Lab
            </Link>
            <Link to="/dashboard" className="btn btn-ghost btn-lg">
              Open Module Dashboard
            </Link>
          </div>

          <div className="hero-metrics">
            <div className="hero-metric-item">
              <strong>11</strong>
              <span>Interactive 3D Solids</span>
            </div>
            <div className="hero-metric-item">
              <strong>9</strong>
              <span>Specialized Lab Modules</span>
            </div>
            <div className="hero-metric-item">
              <strong>WebXR</strong>
              <span>Hit-Test Surface AR</span>
            </div>
            <div className="hero-metric-item">
              <strong>21+</strong>
              <span>Live Formulas &amp; Proofs</span>
            </div>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="section-heading">
          <span className="page-eyebrow">LABORATORY SUITE</span>
          <h2>Explore Features</h2>
          <p>Every module combines accurate mathematical computation with real-time 3D or 2D visualization.</p>
        </div>

        <div className="features-grid">
          {FEATURES.map(({ to, icon: Icon, title, desc }) => (
            <Link to={to} key={to} className="glass-card feature-card">
              <div className="feature-icon-wrap">
                <Icon size={22} />
              </div>
              <h3>{title}</h3>
              <p>{desc}</p>
              <span className="feature-cta">
                Launch Module <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
