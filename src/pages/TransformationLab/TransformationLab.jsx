import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid, Edges } from '@react-three/drei';
import * as THREE from 'three';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { formatNumber } from '../../utils/geometryCalculations';

const MODES = [
  {
    id: 'square-cube',
    title: 'Square → Cube',
    from2D: 'Square (side a)',
    to3D: 'Cube (a × a × a)',
    relationship: 'Extruding or folding 6 identical squares perpendicular to one another forms a Cube of volume V = a² × a = a³.',
    formula: '2D Area = a²  →  3D Volume = a³  |  TSA = 6a²',
    dims: [{ key: 'a', label: 'Side (a)', min: 1.2, max: 4.0, step: 0.1, defaultValue: 2.6 }]
  },
  {
    id: 'rect-cuboid',
    title: 'Rectangle → Cuboid',
    from2D: 'Rectangle (l × b)',
    to3D: 'Cuboid (l × b × h)',
    relationship: 'Sweeping a rectangle of area (l × b) vertically through height h traces a Cuboid of volume V = (l × b) × h.',
    formula: '2D Area = l × b  →  3D Volume = l × b × h',
    dims: [
      { key: 'l', label: 'Length (l)', min: 1.5, max: 4.5, step: 0.1, defaultValue: 3.4 },
      { key: 'b', label: 'Breadth (b)', min: 1.2, max: 4.0, step: 0.1, defaultValue: 2.2 },
      { key: 'h', label: 'Target Height (h)', min: 1.0, max: 4.0, step: 0.1, defaultValue: 2.4 }
    ]
  },
  {
    id: 'circle-cylinder',
    title: 'Circle → Cylinder',
    from2D: 'Circle (radius r)',
    to3D: 'Cylinder (r, h)',
    relationship: 'Translating a circular disk of area πr² perpendicularly through height h sweeps out a right circular Cylinder.',
    formula: '2D Area = πr²  →  3D Volume = πr²h  |  CSA = 2πrh',
    dims: [
      { key: 'r', label: 'Radius (r)', min: 0.8, max: 2.8, step: 0.1, defaultValue: 1.6 },
      { key: 'h', label: 'Height (h)', min: 1.2, max: 4.5, step: 0.1, defaultValue: 3.2 }
    ]
  },
  {
    id: 'sector-cone',
    title: 'Sector → Cone',
    from2D: 'Circular Sector (radius l, angle θ)',
    to3D: 'Cone (base r = l·θ/360°)',
    relationship: 'Joining the two straight radii of a flat circular sector curls it isometrically into a Cone. The sector’s arc length becomes the cone’s base circumference!',
    formula: 'Arc Length = (θ/360°)2πl = 2πr  →  CSA = πrl',
    dims: [
      { key: 'l', label: 'Sector Radius / Slant (l)', min: 1.8, max: 4.2, step: 0.1, defaultValue: 3.2 },
      { key: 'theta', label: 'Sector Angle θ (°)', min: 90, max: 300, step: 5, defaultValue: 210 }
    ]
  },
  {
    id: 'semicircle-sphere',
    title: 'Semicircle → Sphere',
    from2D: 'Semicircle (radius r)',
    to3D: 'Sphere (radius r)',
    relationship: 'Revolving a flat semicircle 360° around its straight diameter axis sweeps out a solid Sphere of radius r.',
    formula: '2D Semicircle Area = ½πr²  →  3D Sphere Volume = (4/3)πr³',
    dims: [{ key: 'r', label: 'Radius (r)', min: 1.0, max: 3.0, step: 0.1, defaultValue: 2.1 }]
  }
];

function SectorToConeMesh({ l, thetaDeg, progress }) {
  const geometry = useMemo(() => {
    const alpha = (thetaDeg * Math.PI) / 180;
    const phi = alpha + (Math.PI * 2 - alpha) * progress;
    const R = (l * alpha) / phi;
    const H = Math.sqrt(Math.max(0, l * l - R * R));

    const radSegs = 20;
    const angSegs = 48;
    const positions = [];
    const indices = [];

    for (let ir = 0; ir <= radSegs; ir++) {
      const u = (ir / radSegs) * l;
      for (let ia = 0; ia <= angSegs; ia++) {
        const v = ia / angSegs - 0.5;
        const ang = v * phi;
        const rho = u * (R / l);
        const y = (1 - u / l) * H - H * 0.45;
        positions.push(rho * Math.sin(ang), y, rho * Math.cos(ang));
      }
    }

    const row = angSegs + 1;
    for (let ir = 0; ir < radSegs; ir++) {
      for (let ia = 0; ia < angSegs; ia++) {
        const a = ir * row + ia;
        const b = a + 1;
        const c = (ir + 1) * row + ia;
        const d = c + 1;
        indices.push(a, c, b, b, c, d);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }, [l, thetaDeg, progress]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <mesh geometry={geometry}>
      <meshPhysicalMaterial
        color="#818cf8"
        transparent
        opacity={0.82}
        roughness={0.25}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function TransformScene({ modeId, dims, progress }) {
  if (modeId === 'square-cube') {
    const a = dims.a ?? 2.6;
    const currentH = Math.max(0.04, a * progress);
    return (
      <group>
        <mesh position={[0, -a / 2 + currentH / 2, 0]}>
          <boxGeometry args={[a, currentH, a]} />
          <meshPhysicalMaterial color="#00f0ff" transparent opacity={0.76} roughness={0.2} />
          <Edges color="#e0f7ff" />
        </mesh>
      </group>
    );
  }

  if (modeId === 'rect-cuboid') {
    const l = dims.l ?? 3.4;
    const b = dims.b ?? 2.2;
    const h = dims.h ?? 2.4;
    const currentH = Math.max(0.04, h * progress);
    return (
      <mesh position={[0, -h / 2 + currentH / 2, 0]}>
        <boxGeometry args={[l, currentH, b]} />
        <meshPhysicalMaterial color="#3b82f6" transparent opacity={0.76} roughness={0.2} />
        <Edges color="#e0f7ff" />
      </mesh>
    );
  }

  if (modeId === 'circle-cylinder') {
    const r = dims.r ?? 1.6;
    const h = dims.h ?? 3.2;
    const currentH = Math.max(0.04, h * progress);
    return (
      <mesh position={[0, -h / 2 + currentH / 2, 0]}>
        <cylinderGeometry args={[r, r, currentH, 48]} />
        <meshPhysicalMaterial color="#06b6d4" transparent opacity={0.78} roughness={0.2} />
        <Edges threshold={20} color="#cffafe" />
      </mesh>
    );
  }

  if (modeId === 'sector-cone') {
    return <SectorToConeMesh l={dims.l ?? 3.2} thetaDeg={dims.theta ?? 210} progress={progress} />;
  }

  // semicircle-sphere
  const r = dims.r ?? 2.1;
  const phiLength = Math.max(0.05, Math.PI * 2 * progress);
  return (
    <group>
      <mesh>
        <sphereGeometry args={[r, 40, 28, 0, phiLength, 0, Math.PI]} />
        <meshPhysicalMaterial color="#38bdf8" transparent opacity={0.78} roughness={0.22} side={THREE.DoubleSide} />
      </mesh>
      {/* Diameter axis */}
      <mesh>
        <cylinderGeometry args={[0.035, 0.035, r * 2.3, 12]} />
        <meshBasicMaterial color="#fbbf24" />
      </mesh>
    </group>
  );
}

export default function TransformationLab() {
  const [searchParams] = useSearchParams();
  const initialMode = searchParams.get('mode') || 'square-cube';
  const [modeId, setModeId] = useState(() =>
    MODES.some((m) => m.id === initialMode) ? initialMode : 'square-cube'
  );
  const mode = MODES.find((m) => m.id === modeId) || MODES[0];

  const [dims, setDims] = useState(() => {
    const obj = {};
    mode.dims.forEach((d) => (obj[d.key] = d.defaultValue));
    return obj;
  });
  const [progress, setProgress] = useState(0.0);
  const [playing, setPlaying] = useState(true);
  const [direction, setDirection] = useState(1);

  const handleSelectMode = (id) => {
    const next = MODES.find((m) => m.id === id) || MODES[0];
    setModeId(id);
    const obj = {};
    next.dims.forEach((d) => (obj[d.key] = d.defaultValue));
    setDims(obj);
    setProgress(0);
    setDirection(1);
    setPlaying(true);
  };

  useEffect(() => {
    if (!playing) return;
    let raf;
    let last = performance.now();
    const step = (now) => {
      const dt = (now - last) / 1000;
      last = now;
      setProgress((prev) => {
        let next = prev + direction * dt * 0.38;
        if (next >= 1) {
          next = 1;
          setDirection(-1);
        } else if (next <= 0) {
          next = 0;
          setDirection(1);
        }
        return next;
      });
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [playing, direction]);

  const coneStats = useMemo(() => {
    if (modeId !== 'sector-cone') return null;
    const l = dims.l ?? 3.2;
    const theta = dims.theta ?? 210;
    const r = (l * theta) / 360;
    const h = Math.sqrt(Math.max(0, l * l - r * r));
    return { r, h };
  }, [modeId, dims]);

  return (
    <div>
      <div className="page-header">
        <div>
          <span className="page-eyebrow">MODULE 3 • DIMENSIONAL GENESIS</span>
          <h1 className="page-title">2D to 3D Transformation Lab</h1>
          <p className="page-subtitle">
            Watch flat 2D shapes extrude, curl, or revolve into 3D solids and inspect how 2D measurements map to 3D formulas.
          </p>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '14px 16px', marginBottom: '20px' }}>
        <div className="chip-list">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              className={`chip-btn ${modeId === m.id ? 'active' : ''}`}
              onClick={() => handleSelectMode(m.id)}
            >
              {m.title}
            </button>
          ))}
        </div>
      </div>

      <div className="lab-grid">
        <div className="viewport-frame">
          <div className="viewport-hud-top">
            <span className="badge">
              {mode.title} • {Math.round(progress * 100)}% Transformed
            </span>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                type="button"
                className="btn btn-sm btn-secondary"
                onClick={() => setPlaying((p) => !p)}
              >
                {playing ? <Pause size={13} /> : <Play size={13} />}
                {playing ? 'Pause' : 'Animate'}
              </button>
              <button
                type="button"
                className="btn btn-sm btn-ghost"
                onClick={() => {
                  setPlaying(false);
                  setProgress(1);
                }}
              >
                <RotateCcw size={13} /> Full 3D
              </button>
            </div>
          </div>

          <Canvas camera={{ position: [4.5, 3.8, 5.2], fov: 45 }} dpr={[1, 2]}>
            <color attach="background" args={['#040917']} />
            <ambientLight intensity={0.7} />
            <directionalLight position={[7, 10, 6]} intensity={1.25} />
            <pointLight position={[-6, -4, -6]} intensity={0.6} color="#00f0ff" />
            <TransformScene modeId={modeId} dims={dims} progress={progress} />
            <Grid
              position={[0, -2.1, 0]}
              args={[14, 14]}
              cellSize={0.5}
              cellColor="#132b57"
              sectionColor="#00f0ff"
              infiniteGrid
            />
            <OrbitControls enableDamping dampingFactor={0.08} />
          </Canvas>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="glass-panel" style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <h3 style={{ fontSize: '1rem', color: '#fff' }}>Transformation Controls</h3>
            <div className="control-group">
              <div className="control-label-row">
                <span>2D → 3D Progress</span>
                <span className="control-value">{Math.round(progress * 100)}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={progress}
                onChange={(e) => {
                  setPlaying(false);
                  setProgress(parseFloat(e.target.value));
                }}
              />
            </div>

            {mode.dims.map((d) => (
              <div className="control-group" key={d.key}>
                <div className="control-label-row">
                  <span>{d.label}</span>
                  <span className="control-value">{formatNumber(dims[d.key] ?? d.defaultValue, 1)}</span>
                </div>
                <input
                  type="range"
                  min={d.min}
                  max={d.max}
                  step={d.step}
                  value={dims[d.key] ?? d.defaultValue}
                  onChange={(e) =>
                    setDims((prev) => ({ ...prev, [d.key]: parseFloat(e.target.value) }))
                  }
                />
              </div>
            ))}
          </div>

          <div className="glass-panel" style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div className="metric-grid">
              <div className="metric-tile">
                <div className="metric-tile-label">2D Source</div>
                <div style={{ fontSize: '0.9rem', fontWeight: 600, color: '#fff', marginTop: 4 }}>{mode.from2D}</div>
              </div>
              <div className="metric-tile">
                <div className="metric-tile-label">3D Result</div>
                <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--cyan)', marginTop: 4 }}>{mode.to3D}</div>
              </div>
            </div>

            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{mode.relationship}</p>

            <div className="formula-box">{mode.formula}</div>

            {coneStats && (
              <div className="metric-grid">
                <div className="metric-tile">
                  <div className="metric-tile-label">Resulting Cone Radius</div>
                  <div className="metric-tile-value">{formatNumber(coneStats.r, 2)} u</div>
                </div>
                <div className="metric-tile">
                  <div className="metric-tile-label">Resulting Cone Height</div>
                  <div className="metric-tile-value">{formatNumber(coneStats.h, 2)} u</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
