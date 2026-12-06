import React from 'react';
import { Link } from 'react-router-dom';
import {
  Box,
  Camera,
  Sparkles,
  Scissors,
  Layers,
  Sigma,
  Compass,
  Trophy,
  GraduationCap,
  Calculator,
  ArrowRight
} from 'lucide-react';
import useAR from '../../hooks/useAR';

const MODULES = [
  {
    to: '/explorer',
    tag: 'Module 1',
    title: '3D Geometry Explorer',
    icon: Box,
    accent: '#00f0ff',
    desc: '11 solids with live vertex/edge/face inspection, dimension sliders, wireframe mode, and measurement labels.'
  },
  {
    to: '/ar-lab',
    tag: 'Module 2',
    title: 'Augmented Reality Lab',
    icon: Camera,
    accent: '#3b82f6',
    desc: 'WebXR hit-testing for real-world surface placement, scaling, rotation, and camera-assisted fallback.'
  },
  {
    to: '/transform',
    tag: 'Module 3',
    title: '2D → 3D Transformation Lab',
    icon: Sparkles,
    accent: '#22d3ee',
    desc: 'Watch squares, rectangles, circles, sectors, and semicircles morph into 3D solids.'
  },
  {
    to: '/cross-sections',
    tag: 'Module 4',
    title: 'Cross-Section Explorer',
    icon: Scissors,
    accent: '#818cf8',
    desc: 'Move and tilt a real-time clipping plane across solids and analyze the resulting 2D intersection.'
  },
  {
    to: '/nets',
    tag: 'Module 5',
    title: '3D Net Visualizer',
    icon: Layers,
    accent: '#10b981',
    desc: 'Play, pause, and control folding speed of Cube, Cuboid, Cylinder, Cone, and Pyramid nets.'
  },
  {
    to: '/formulas',
    tag: 'Module 6',
    title: 'Geometry Formula Lab',
    icon: Sigma,
    accent: '#f59e0b',
    desc: 'Interactive 2D, 3D, and coordinate geometry formulas with instant live calculation.'
  },
  {
    to: '/construction',
    tag: 'Module 7',
    title: 'Geometry Construction Lab',
    icon: Compass,
    accent: '#14b8a6',
    desc: 'Interactive coordinate grid canvas to construct segments, rays, angles, triangles, and circles.'
  },
  {
    to: '/quiz',
    tag: 'Module 8',
    title: 'Quiz Arena',
    icon: Trophy,
    accent: '#a855f7',
    desc: 'Timed Easy, Medium, and Difficult geometry challenges with instant mathematical explanations.'
  },
  {
    to: '/learn',
    tag: 'Module 9',
    title: 'Guided Learning',
    icon: GraduationCap,
    accent: '#60a5fa',
    desc: 'Structured step-by-step interactive lessons on Cubes, Cylinders, Cones, Spheres, and Pyramids.'
  },
  {
    to: '/calculator',
    tag: 'Utility',
    title: 'Interactive Geometry Calculator',
    icon: Calculator,
    accent: '#f43f5e',
    desc: 'Enter custom dimensions with decimal validation and view full step-by-step derivations.'
  }
];

export default function Dashboard() {
  const { support } = useAR();

  return (
    <div>
      <div className="page-header">
        <div>
          <span className="page-eyebrow">CONTROL CENTER</span>
          <h1 className="page-title">Laboratory Dashboard</h1>
          <p className="page-subtitle">
            Select a module below to visualize 3D geometry, launch WebXR Augmented Reality, or test your skills.
          </p>
        </div>

        <div className="glass-panel" style={{ padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>WebXR AR Status:</span>
          {support.checking ? (
            <span className="badge">Checking...</span>
          ) : support.supported ? (
            <span className="badge badge-emerald">WebXR Supported</span>
          ) : (
            <span className="badge badge-amber">Fallback Ready (No WebXR AR)</span>
          )}
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
          gap: '18px'
        }}
      >
        {MODULES.map(({ to, tag, title, icon: Icon, accent, desc }) => (
          <Link
            key={to}
            to={to}
            className="glass-card"
            style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 11,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: `${accent}1f`,
                  border: `1px solid ${accent}55`,
                  color: accent
                }}
              >
                <Icon size={21} />
              </div>
              <span className="badge" style={{ color: accent, borderColor: `${accent}44`, background: `${accent}14` }}>
                {tag}
              </span>
            </div>

            <div>
              <h2 style={{ fontSize: '1.08rem', fontWeight: 700, color: '#fff', marginBottom: '6px' }}>{title}</h2>
              <p style={{ fontSize: '0.87rem', color: 'var(--text-secondary)' }}>{desc}</p>
            </div>

            <div
              style={{
                marginTop: 'auto',
                paddingTop: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.84rem',
                fontWeight: 600,
                color: accent
              }}
            >
              Open Module <ArrowRight size={14} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
