import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid, Edges } from '@react-three/drei';
import * as THREE from 'three';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { calculate3DShape, formatNumber } from '../../utils/geometryCalculations';

const NET_SHAPES = [
  { id: 'cube', name: 'Cube Net', desc: '6 congruent square faces arranged in a cross net.' },
  { id: 'cuboid', name: 'Cuboid Net', desc: '6 rectangular faces (2 bases + 4 lateral rectangles) preserving exact l, b, h.' },
  { id: 'cylinder', name: 'Cylinder Net', desc: '2 circular bases + 1 unrolling rectangle of width 2πr and height h.' },
  { id: 'cone', name: 'Cone Net', desc: '1 circular base + 1 unrolling circular sector of radius l and arc 2πr.' },
  { id: 'square-pyramid', name: 'Square Pyramid Net', desc: '1 square base + 4 hinged isosceles triangular faces.' }
];

function FaceRect({ w, h, color = '#00f0ff', position = [0, 0, 0] }) {
  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[w, h]} />
      <meshPhysicalMaterial color={color} transparent opacity={0.78} roughness={0.25} side={THREE.DoubleSide} />
      <Edges color="#e0f7ff" />
    </mesh>
  );
}

function CubeOrCuboidNet({ l, b, h, fold }) {
  // fold = 0 (flat 2D net) -> 1 (closed 3D box)
  const angle = (Math.PI / 2) * fold;
  return (
    <group position={[0, -h * 0.25, 0]}>
      {/* Bottom Base (l x b) */}
      <FaceRect w={l} h={b} color="#00f0ff" />

      {/* Front face (+Z edge) */}
      <group position={[0, 0, b / 2]} rotation={[-angle, 0, 0]}>
        <FaceRect w={l} h={h} color="#3b82f6" position={[0, 0, h / 2]} />
      </group>

      {/* Back face (-Z edge) */}
      <group position={[0, 0, -b / 2]} rotation={[angle, 0, 0]}>
        <FaceRect w={l} h={h} color="#3b82f6" position={[0, 0, -h / 2]} />
        {/* Top lid hinged from Back face */}
        <group position={[0, 0, -h]} rotation={[angle, 0, 0]}>
          <FaceRect w={l} h={b} color="#22d3ee" position={[0, 0, -b / 2]} />
        </group>
      </group>

      {/* Right face (+X edge) */}
      <group position={[l / 2, 0, 0]} rotation={[0, 0, angle]}>
        <FaceRect w={h} h={b} color="#818cf8" position={[h / 2, 0, 0]} />
      </group>

      {/* Left face (-X edge) */}
      <group position={[-l / 2, 0, 0]} rotation={[0, 0, -angle]}>
        <FaceRect w={h} h={b} color="#818cf8" position={[-h / 2, 0, 0]} />
      </group>
    </group>
  );
}

function CylinderNet({ r, h, fold }) {
  // Parametric unrolling wall: width = 2*pi*r, height = h
  const wallGeo = useMemo(() => {
    const circ = 2 * Math.PI * r;
    const segsX = 48;
    const positions = [];
    const indices = [];

    for (let ix = 0; ix <= segsX; ix++) {
      const s = ix / segsX - 0.5; // -0.5 .. 0.5
      let x, z;
      if (fold < 0.001) {
        x = s * circ;
        z = 0;
      } else {
        const thetaMax = 2 * Math.PI * fold;
        const R = circ / thetaMax;
        const theta = s * thetaMax;
        x = R * Math.sin(theta);
        z = R * (Math.cos(theta) - 1);
      }
      positions.push(x, -h / 2, z);
      positions.push(x, h / 2, z);
    }

    for (let ix = 0; ix < segsX; ix++) {
      const a = ix * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, c, b, b, c, d);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }, [r, h, fold]);

  useEffect(() => () => wallGeo.dispose(), [wallGeo]);

  // Caps fold from vertical plane (at fold=0) to horizontal caps at y = +-h/2 (at fold=1)
  const capAngle = (Math.PI / 2) * fold;
  return (
    <group position={[0, 0, fold * r]}>
      <mesh geometry={wallGeo}>
        <meshPhysicalMaterial color="#06b6d4" transparent opacity={0.78} roughness={0.25} side={THREE.DoubleSide} />
      </mesh>

      {/* Top circular cap hinged at (0, +h/2, 0) */}
      <group position={[0, h / 2, 0]} rotation={[capAngle, 0, 0]}>
        <mesh position={[0, r, 0]}>
          <circleGeometry args={[r, 40]} />
          <meshPhysicalMaterial color="#38bdf8" transparent opacity={0.82} side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* Bottom circular cap hinged at (0, -h/2, 0) */}
      <group position={[0, -h / 2, 0]} rotation={[-capAngle, 0, 0]}>
        <mesh position={[0, -r, 0]}>
          <circleGeometry args={[r, 40]} />
          <meshPhysicalMaterial color="#38bdf8" transparent opacity={0.82} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  );
}

function ConeNet({ r, h, fold }) {
  const l = Math.sqrt(r * r + h * h);
  const alpha = (2 * Math.PI * r) / l; // sector angle in radians (<= 2pi)

  const sectorGeo = useMemo(() => {
    const phi = alpha + (Math.PI * 2 - alpha) * fold;
    const R = (l * alpha) / phi;
    const H = Math.sqrt(Math.max(0, l * l - R * R));
    const radSegs = 16;
    const angSegs = 44;
    const positions = [];
    const indices = [];

    for (let ir = 0; ir <= radSegs; ir++) {
      const u = (ir / radSegs) * l;
      for (let ia = 0; ia <= angSegs; ia++) {
        const v = ia / angSegs - 0.5;
        const ang = v * phi;
        const rho = u * (R / l);
        const y = (1 - u / l) * H;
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
  }, [l, alpha, fold]);

  useEffect(() => () => sectorGeo.dispose(), [sectorGeo]);

  // Base disk slides cleanly beneath the cone as fold approaches 1
  return (
    <group position={[0, -h * 0.35, 0]}>
      <mesh geometry={sectorGeo}>
        <meshPhysicalMaterial color="#818cf8" transparent opacity={0.8} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0, (1 - fold) * (l + r * 0.6)]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[r, 40]} />
        <meshPhysicalMaterial color="#38bdf8" transparent opacity={0.82} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function PyramidTriangleFace({ a, slant }) {
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const verts = new Float32Array([
      -a / 2, 0, 0,
      a / 2, 0, 0,
      0, 0, slant
    ]);
    g.setAttribute('position', new THREE.BufferAttribute(verts, 3));
    g.computeVertexNormals();
    return g;
  }, [a, slant]);

  useEffect(() => () => geo.dispose(), [geo]);

  return (
    <mesh geometry={geo}>
      <meshPhysicalMaterial color="#f59e0b" transparent opacity={0.8} side={THREE.DoubleSide} />
      <Edges color="#fef3c7" />
    </mesh>
  );
}

function SquarePyramidNet({ a, h, fold }) {
  const slant = Math.sqrt(h * h + Math.pow(a / 2, 2));
  // Closed fold angle from flat XZ outward (+Z) up toward apex:
  // When flat (fold=0), triangle lies outward along +Z (angle 0).
  // When closed (fold=1), triangle folds UP and INWARD by (PI - acos((a/2)/slant))
  const targetFold = Math.PI - Math.acos(Math.min(1, (a / 2) / slant));
  const angle = targetFold * fold;

  return (
    <group position={[0, -h * 0.25, 0]}>
      <FaceRect w={a} h={a} color="#fbbf24" />
      {[0, 1, 2, 3].map((i) => (
        <group key={i} rotation={[0, (i * Math.PI) / 2, 0]}>
          <group position={[0, 0, a / 2]} rotation={[-angle, 0, 0]}>
            <PyramidTriangleFace a={a} slant={slant} />
          </group>
        </group>
      ))}
    </group>
  );
}

export default function NetVisualizer() {
  const [searchParams] = useSearchParams();
  const initial = searchParams.get('shape') || 'cube';
  const [shapeId, setShapeId] = useState(() =>
    NET_SHAPES.some((n) => n.id === initial) ? initial : 'cube'
  );

  const [fold, setFold] = useState(0.15); // 0 = unfolded 2D net, 1 = folded 3D solid
  const [playing, setPlaying] = useState(true);
  const [direction, setDirection] = useState(1);
  const [speed, setSpeed] = useState(1);

  const [dims, setDims] = useState({ a: 2.2, l: 2.8, b: 2.0, h: 2.6, r: 1.3 });

  useEffect(() => {
    if (!playing) return;
    let raf;
    let last = performance.now();
    const tick = (now) => {
      const dt = (now - last) / 1000;
      last = now;
      setFold((prev) => {
        let next = prev + direction * dt * 0.35 * speed;
        if (next >= 1) {
          next = 1;
          setDirection(-1);
        } else if (next <= 0) {
          next = 0;
          setDirection(1);
        }
        return next;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, direction, speed]);

  const activeMeta = NET_SHAPES.find((n) => n.id === shapeId) || NET_SHAPES[0];
  const calc = calculate3DShape(shapeId, {
    a: dims.a,
    l: dims.l,
    b: dims.b,
    h: dims.h,
    r: dims.r
  });

  return (
    <div>
      <div className="page-header">
        <div>
          <span className="page-eyebrow">MODULE 5 • UNFOLDING &amp; SURFACE AREA</span>
          <h1 className="page-title">3D Net Visualizer</h1>
          <p className="page-subtitle">
            Unfold 3D solids into accurate 2D nets to see how every face connects and why surface area formulas work.
          </p>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '14px 16px', marginBottom: '20px' }}>
        <div className="chip-list">
          {NET_SHAPES.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`chip-btn ${shapeId === item.id ? 'active' : ''}`}
              onClick={() => {
                setShapeId(item.id);
                setFold(0);
                setDirection(1);
                setPlaying(true);
              }}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>

      <div className="lab-grid">
        <div className="viewport-frame">
          <div className="viewport-hud-top">
            <span className="badge">
              {fold < 0.1 ? 'Flat 2D Net' : fold > 0.95 ? 'Folded 3D Solid' : `Folding ${Math.round(fold * 100)}%`}
            </span>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                type="button"
                className="btn btn-sm btn-secondary"
                onClick={() => setPlaying((p) => !p)}
              >
                {playing ? <Pause size={13} /> : <Play size={13} />}
                {playing ? 'Pause' : 'Resume'}
              </button>
              <button
                type="button"
                className="btn btn-sm btn-ghost"
                onClick={() => {
                  setPlaying(false);
                  setFold(0);
                }}
              >
                <RotateCcw size={13} /> Flat Net
              </button>
            </div>
          </div>

          <Canvas camera={{ position: [6, 6.5, 7], fov: 46 }} dpr={[1, 2]}>
            <color attach="background" args={['#040917']} />
            <ambientLight intensity={0.75} />
            <directionalLight position={[8, 12, 8]} intensity={1.2} />
            <pointLight position={[-6, 4, -6]} intensity={0.5} color="#00f0ff" />

            {shapeId === 'cube' && (
              <CubeOrCuboidNet l={dims.a} b={dims.a} h={dims.a} fold={fold} />
            )}
            {shapeId === 'cuboid' && (
              <CubeOrCuboidNet l={dims.l} b={dims.b} h={dims.h} fold={fold} />
            )}
            {shapeId === 'cylinder' && (
              <CylinderNet r={dims.r} h={dims.h} fold={fold} />
            )}
            {shapeId === 'cone' && (
              <ConeNet r={dims.r} h={dims.h} fold={fold} />
            )}
            {shapeId === 'square-pyramid' && (
              <SquarePyramidNet a={dims.a} h={dims.h} fold={fold} />
            )}

            <Grid
              position={[0, -2.5, 0]}
              args={[20, 20]}
              cellSize={0.6}
              cellColor="#132b57"
              sectionColor="#00f0ff"
              infiniteGrid
            />
            <OrbitControls enableDamping dampingFactor={0.08} />
          </Canvas>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="glass-panel" style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <h3 style={{ fontSize: '1rem', color: '#fff' }}>Fold &amp; Speed Controls</h3>

            <div className="control-group">
              <div className="control-label-row">
                <span>Fold Progress (0% = 2D Net, 100% = 3D Solid)</span>
                <span className="control-value">{Math.round(fold * 100)}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={fold}
                onChange={(e) => {
                  setPlaying(false);
                  setFold(parseFloat(e.target.value));
                }}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Animation Speed</span>
              <div style={{ display: 'flex', gap: '6px' }}>
                {[0.5, 1, 2].map((sp) => (
                  <button
                    key={sp}
                    type="button"
                    className={`chip-btn ${speed === sp ? 'active' : ''}`}
                    onClick={() => setSpeed(sp)}
                  >
                    {sp}×
                  </button>
                ))}
              </div>
            </div>

            {/* Relevant Dimension Sliders */}
            {(shapeId === 'cube' || shapeId === 'square-pyramid') && (
              <div className="control-group">
                <div className="control-label-row">
                  <span>Side Length (a)</span>
                  <span className="control-value">{formatNumber(dims.a, 1)} u</span>
                </div>
                <input
                  type="range"
                  min={1.2}
                  max={3.4}
                  step={0.1}
                  value={dims.a}
                  onChange={(e) => setDims((d) => ({ ...d, a: parseFloat(e.target.value) }))}
                />
              </div>
            )}

            {shapeId === 'cuboid' && (
              <>
                <div className="control-group">
                  <div className="control-label-row">
                    <span>Length (l)</span>
                    <span className="control-value">{formatNumber(dims.l, 1)} u</span>
                  </div>
                  <input
                    type="range"
                    min={1.4}
                    max={4.0}
                    step={0.1}
                    value={dims.l}
                    onChange={(e) => setDims((d) => ({ ...d, l: parseFloat(e.target.value) }))}
                  />
                </div>
                <div className="control-group">
                  <div className="control-label-row">
                    <span>Breadth (b)</span>
                    <span className="control-value">{formatNumber(dims.b, 1)} u</span>
                  </div>
                  <input
                    type="range"
                    min={1.2}
                    max={3.5}
                    step={0.1}
                    value={dims.b}
                    onChange={(e) => setDims((d) => ({ ...d, b: parseFloat(e.target.value) }))}
                  />
                </div>
              </>
            )}

            {(shapeId === 'cylinder' || shapeId === 'cone') && (
              <div className="control-group">
                <div className="control-label-row">
                  <span>Radius (r)</span>
                  <span className="control-value">{formatNumber(dims.r, 1)} u</span>
                </div>
                <input
                  type="range"
                  min={0.8}
                  max={2.2}
                  step={0.1}
                  value={dims.r}
                  onChange={(e) => setDims((d) => ({ ...d, r: parseFloat(e.target.value) }))}
                />
              </div>
            )}

            {shapeId !== 'cube' && (
              <div className="control-group">
                <div className="control-label-row">
                  <span>Height (h)</span>
                  <span className="control-value">{formatNumber(dims.h, 1)} u</span>
                </div>
                <input
                  type="range"
                  min={1.4}
                  max={3.8}
                  step={0.1}
                  value={dims.h}
                  onChange={(e) => setDims((d) => ({ ...d, h: parseFloat(e.target.value) }))}
                />
              </div>
            )}
          </div>

          <div className="glass-panel" style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h3 style={{ fontSize: '1rem', color: '#fff' }}>{activeMeta.name}</h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>{activeMeta.desc}</p>
            <div className="metric-grid">
              {calc.labels
                .filter((l) => l.key !== 'volume')
                .map((item) => (
                  <div className="metric-tile" key={item.key}>
                    <div className="metric-tile-label">{item.label}</div>
                    <div className="metric-tile-value">
                      {formatNumber(item.value, 2)} <span style={{ fontSize: '0.75rem' }}>{item.unit}</span>
                    </div>
                    <div style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                      {item.formula}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
