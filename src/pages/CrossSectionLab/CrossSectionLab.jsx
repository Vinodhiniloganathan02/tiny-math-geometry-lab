import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid, Edges } from '@react-three/drei';
import * as THREE from 'three';
import { RotateCcw } from 'lucide-react';
import { buildSolidGeometry } from '../../utils/geometryHelpers';
import { computeCrossSection } from '../../utils/crossSectionMath';
import { formatNumber } from '../../utils/geometryCalculations';

const CROSS_SHAPES = [
  { id: 'cube', name: 'Cube', dims: { a: 3.0 } },
  { id: 'cuboid', name: 'Cuboid', dims: { l: 3.8, b: 2.6, h: 2.2 } },
  { id: 'sphere', name: 'Sphere', dims: { r: 2.2 } },
  { id: 'cylinder', name: 'Cylinder', dims: { r: 1.8, h: 3.6 } },
  { id: 'cone', name: 'Cone', dims: { r: 2.0, h: 3.8 } },
  { id: 'square-pyramid', name: 'Square Pyramid', dims: { a: 3.2, h: 3.4 } }
];

const PRESETS = [
  { label: 'Horizontal', tiltX: 0, rotY: 0, offset: 0 },
  { label: 'Vertical', tiltX: 90, rotY: 0, offset: 0 },
  { label: 'Oblique 45°', tiltX: 45, rotY: 25, offset: 0.2 },
  { label: 'Hexagon Cube Cut', tiltX: 54.7, rotY: 45, offset: 0 }
];

function CrossSectionCap({ points3D }) {
  const capGeo = useMemo(() => {
    if (points3D.length < 3) return null;
    const centroid = new THREE.Vector3();
    points3D.forEach((p) => centroid.add(p));
    centroid.divideScalar(points3D.length);

    const positions = [];
    for (let i = 0; i < points3D.length; i++) {
      const curr = points3D[i];
      const next = points3D[(i + 1) % points3D.length];
      positions.push(
        centroid.x, centroid.y, centroid.z,
        curr.x, curr.y, curr.z,
        next.x, next.y, next.z
      );
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    g.computeVertexNormals();
    return g;
  }, [points3D]);

  const outlineGeo = useMemo(() => {
    if (points3D.length < 3) return null;
    const pts = [...points3D, points3D[0]];
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, [points3D]);

  useEffect(() => {
    return () => {
      capGeo?.dispose();
      outlineGeo?.dispose();
    };
  }, [capGeo, outlineGeo]);

  if (!capGeo || !outlineGeo) return null;

  return (
    <group>
      <mesh geometry={capGeo}>
        <meshBasicMaterial color="#f59e0b" transparent opacity={0.62} side={THREE.DoubleSide} />
      </mesh>
      <line geometry={outlineGeo}>
        <lineBasicMaterial color="#fef08a" linewidth={2} />
      </line>
    </group>
  );
}

function ClippedScene({ shapeId, dims, plane, normal, offset }) {
  const geometry = useMemo(() => buildSolidGeometry(shapeId, dims), [shapeId, dims]);
  const section = useMemo(() => computeCrossSection(geometry, plane, shapeId), [geometry, plane, shapeId]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  // Plane visual orientation
  const planeQuat = useMemo(() => {
    const q = new THREE.Quaternion();
    q.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
    return q;
  }, [normal]);

  const planePos = useMemo(() => normal.clone().multiplyScalar(-offset), [normal, offset]);

  return (
    <group>
      {/* Kept half of solid */}
      <mesh geometry={geometry}>
        <meshPhysicalMaterial
          color="#00f0ff"
          transparent
          opacity={0.78}
          roughness={0.22}
          clippingPlanes={[plane]}
          side={THREE.DoubleSide}
        />
        <Edges threshold={18} color="#e0f7ff" />
      </mesh>

      {/* Ghosted wireframe of full solid for spatial context */}
      <mesh geometry={geometry}>
        <meshBasicMaterial color="#3b82f6" wireframe transparent opacity={0.14} />
      </mesh>

      {/* Exact computed 2D cross-section cap */}
      {section.hasIntersection && <CrossSectionCap points3D={section.points3D} />}

      {/* Translucent virtual cutting plane */}
      <mesh position={planePos} quaternion={planeQuat}>
        <planeGeometry args={[6.4, 6.4]} />
        <meshBasicMaterial color="#f59e0b" transparent opacity={0.14} side={THREE.DoubleSide} depthWrite={false} />
        <Edges color="#fbbf24" />
      </mesh>
    </group>
  );
}

function Section2DPreview({ section }) {
  if (!section.hasIntersection || section.points2D.length < 3) {
    return (
      <div
        style={{
          height: 210,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--text-muted)',
          fontSize: '0.86rem',
          borderRadius: 12,
          background: 'rgba(4, 9, 24, 0.8)',
          border: '1px solid rgba(0, 240, 255, 0.14)'
        }}
      >
        Move the plane into the solid to view the 2D cross-section.
      </div>
    );
  }

  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  section.points2D.forEach((p) => {
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.y > maxY) maxY = p.y;
  });

  const span = Math.max(maxX - minX, maxY - minY, 0.5);
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  const scale = 140 / span;

  const pointsAttr = section.points2D
    .map((p) => `${110 + (p.x - cx) * scale},${105 - (p.y - cy) * scale}`)
    .join(' ');

  return (
    <svg
      viewBox="0 0 220 210"
      style={{
        width: '100%',
        height: 210,
        borderRadius: 12,
        background: 'rgba(4, 9, 24, 0.85)',
        border: '1px solid rgba(0, 240, 255, 0.18)'
      }}
    >
      <defs>
        <pattern id="csGrid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(0,240,255,0.08)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="220" height="210" fill="url(#csGrid)" />
      <polygon
        points={pointsAttr}
        fill="rgba(245, 158, 11, 0.28)"
        stroke="#fbbf24"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function CrossSectionLab() {
  const [searchParams] = useSearchParams();
  const initial = searchParams.get('shape') || 'cube';
  const [shapeId, setShapeId] = useState(() =>
    CROSS_SHAPES.some((s) => s.id === initial) ? initial : 'cube'
  );

  const [tiltX, setTiltX] = useState(0); // 0 = horizontal normal (0,1,0)
  const [rotY, setRotY] = useState(0);
  const [offset, setOffset] = useState(0);

  const activeShape = CROSS_SHAPES.find((s) => s.id === shapeId) || CROSS_SHAPES[0];

  const { normal, plane } = useMemo(() => {
    const euler = new THREE.Euler(
      THREE.MathUtils.degToRad(tiltX),
      THREE.MathUtils.degToRad(rotY),
      0,
      'YXZ'
    );
    const n = new THREE.Vector3(0, 1, 0).applyEuler(euler).normalize();
    const p = new THREE.Plane(n, offset);
    return { normal: n, plane: p };
  }, [tiltX, rotY, offset]);

  const section = useMemo(() => {
    const geo = buildSolidGeometry(shapeId, activeShape.dims);
    const res = computeCrossSection(geo, plane, shapeId);
    geo.dispose();
    return res;
  }, [shapeId, activeShape, plane]);

  return (
    <div>
      <div className="page-header">
        <div>
          <span className="page-eyebrow">MODULE 4 • PLANAR SLICING</span>
          <h1 className="page-title">Cross-Section Explorer</h1>
          <p className="page-subtitle">
            Slice 3D solids with an interactive cutting plane to observe real-time 2D cross-sections, areas, and perimeters.
          </p>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '14px 16px', marginBottom: '20px' }}>
        <div className="chip-list">
          {CROSS_SHAPES.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`chip-btn ${shapeId === s.id ? 'active' : ''}`}
              onClick={() => setShapeId(s.id)}
            >
              {s.name}
            </button>
          ))}
        </div>
      </div>

      <div className="lab-grid">
        <div className="viewport-frame">
          <div className="viewport-hud-top">
            <span className="badge badge-amber">
              Resulting 2D Section: {section.shapeName}
            </span>
            <button
              type="button"
              className="btn btn-sm btn-ghost"
              onClick={() => {
                setTiltX(0);
                setRotY(0);
                setOffset(0);
              }}
            >
              <RotateCcw size={13} /> Reset Plane
            </button>
          </div>

          <Canvas
            gl={{ localClippingEnabled: true }}
            camera={{ position: [5.5, 4.2, 6.0], fov: 45 }}
            dpr={[1, 2]}
          >
            <color attach="background" args={['#040917']} />
            <ambientLight intensity={0.72} />
            <directionalLight position={[7, 11, 7]} intensity={1.25} />
            <pointLight position={[-6, -4, -6]} intensity={0.55} color="#00f0ff" />

            <ClippedScene
              shapeId={shapeId}
              dims={activeShape.dims}
              plane={plane}
              normal={normal}
              offset={offset}
            />

            <Grid
              position={[0, -2.5, 0]}
              args={[16, 16]}
              cellSize={0.5}
              cellColor="#132b57"
              sectionColor="#00f0ff"
              infiniteGrid
            />
            <OrbitControls enableDamping dampingFactor={0.08} />
          </Canvas>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Cutting Plane Controls */}
          <div className="glass-panel" style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <h3 style={{ fontSize: '1rem', color: '#fff' }}>Cutting Plane Controls</h3>

            <div className="chip-list">
              {PRESETS.map((pr) => (
                <button
                  key={pr.label}
                  type="button"
                  className="chip-btn"
                  onClick={() => {
                    setTiltX(pr.tiltX);
                    setRotY(pr.rotY);
                    setOffset(pr.offset);
                  }}
                >
                  {pr.label}
                </button>
              ))}
            </div>

            <div className="control-group">
              <div className="control-label-row">
                <span>Plane Position (Offset)</span>
                <span className="control-value">{formatNumber(-offset, 2)} u</span>
              </div>
              <input
                type="range"
                min={-2.5}
                max={2.5}
                step={0.05}
                value={offset}
                onChange={(e) => setOffset(parseFloat(e.target.value))}
              />
            </div>

            <div className="control-group">
              <div className="control-label-row">
                <span>Plane Tilt Angle</span>
                <span className="control-value">{formatNumber(tiltX, 1)}°</span>
              </div>
              <input
                type="range"
                min={0}
                max={90}
                step={1}
                value={tiltX}
                onChange={(e) => setTiltX(parseFloat(e.target.value))}
              />
            </div>

            <div className="control-group">
              <div className="control-label-row">
                <span>Plane Azimuth Rotation</span>
                <span className="control-value">{formatNumber(rotY, 0)}°</span>
              </div>
              <input
                type="range"
                min={0}
                max={180}
                step={1}
                value={rotY}
                onChange={(e) => setRotY(parseFloat(e.target.value))}
              />
            </div>
          </div>

          {/* 2D Cross-Section Inspector */}
          <div className="glass-panel" style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '1rem', color: '#fff' }}>2D Cross-Section Output</h3>
              <span className="badge badge-amber">{section.shapeName}</span>
            </div>

            <Section2DPreview section={section} />

            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              {section.description}
            </p>

            <div className="metric-grid">
              <div className="metric-tile">
                <div className="metric-tile-label">Section Area</div>
                <div className="metric-tile-value">{formatNumber(section.area, 2)} u²</div>
              </div>
              <div className="metric-tile">
                <div className="metric-tile-label">Section Perimeter</div>
                <div className="metric-tile-value">{formatNumber(section.perimeter, 2)} u</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
