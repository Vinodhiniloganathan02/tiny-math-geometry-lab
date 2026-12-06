import React, { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid, Edges, Html } from '@react-three/drei';
import * as THREE from 'three';
import { buildSolidGeometry, extractUniqueVertices, getShapeExtent } from '../../utils/geometryHelpers';
import { formatNumber } from '../../utils/geometryCalculations';
import LoadingScreen from '../LoadingScreen/LoadingScreen';

function DimensionOverlay({ shapeId, dims }) {
  const items = useMemo(() => {
    switch (shapeId) {
      case 'cube': {
        const a = Number(dims.a ?? 3);
        return [{ pos: [0, -a / 2 - 0.3, a / 2 + 0.3], text: `a = ${formatNumber(a, 1)}` }];
      }
      case 'cuboid':
      case 'rectangular-prism': {
        const l = Number(dims.l ?? 4);
        const b = Number(dims.b ?? 2.6);
        const h = Number(dims.h ?? 2.2);
        return [
          { pos: [0, -h / 2 - 0.3, b / 2 + 0.2], text: `l = ${formatNumber(l, 1)}` },
          { pos: [l / 2 + 0.3, 0, b / 2 + 0.1], text: `h = ${formatNumber(h, 1)}` },
          { pos: [l / 2 + 0.3, -h / 2 - 0.2, 0], text: `b = ${formatNumber(b, 1)}` }
        ];
      }
      case 'sphere':
      case 'hemisphere': {
        const r = Number(dims.r ?? 2.2);
        return [{ pos: [r / 2, 0.25, 0], text: `r = ${formatNumber(r, 1)}` }];
      }
      case 'cylinder':
      case 'cone': {
        const r = Number(dims.r ?? 2);
        const h = Number(dims.h ?? 3.6);
        return [
          { pos: [r / 2, -h / 2 - 0.25, 0], text: `r = ${formatNumber(r, 1)}` },
          { pos: [r + 0.45, 0, 0], text: `h = ${formatNumber(h, 1)}` }
        ];
      }
      case 'frustum': {
        const r1 = Number(dims.r1 ?? 2.4);
        const r2 = Number(dims.r2 ?? 1.2);
        const h = Number(dims.h ?? 3);
        return [
          { pos: [r1 * 0.52, -h / 2 + 0.14, 0], text: `r₁ = ${formatNumber(r1, 1)}` },
          { pos: [r2 * 0.52, h / 2 + 0.18, 0], text: `r₂ = ${formatNumber(r2, 1)}` },
          { pos: [Math.max(r1, r2) + 0.45, 0, 0], text: `h = ${formatNumber(h, 1)}` }
        ];
      }
      default: {
        const a = Number(dims.a ?? 3);
        const h = Number(dims.h ?? 3.4);
        return [
          { pos: [0, -h / 2 - 0.3, a / 2], text: `a = ${formatNumber(a, 1)}` },
          { pos: [a / 2 + 0.45, 0, 0], text: `h = ${formatNumber(h, 1)}` }
        ];
      }
    }
  }, [shapeId, dims]);

  return (
    <>
      {items.map((item, idx) => (
        <Html key={idx} position={item.pos} center distanceFactor={10} zIndexRange={[1, 4]}>
          <div
            style={{
              background: 'rgba(4, 9, 24, 0.88)',
              border: '1px solid rgba(0, 240, 255, 0.5)',
              color: '#00f0ff',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '11px',
              padding: '2px 7px',
              borderRadius: '6px',
              whiteSpace: 'nowrap',
              pointerEvents: 'none',
              boxShadow: '0 0 10px rgba(0, 240, 255, 0.2)'
            }}
          >
            {item.text}
          </div>
        </Html>
      ))}
    </>
  );
}

function SolidMesh({
  shapeId,
  dims,
  color,
  wireframe,
  showFaces,
  showEdges,
  showVertices,
  showLabels,
  position,
  autoRotate
}) {
  const groupRef = useRef();

  const geometry = useMemo(() => buildSolidGeometry(shapeId, dims), [shapeId, dims]);
  const vertices = useMemo(
    () => (showVertices ? extractUniqueVertices(geometry, 48) : []),
    [geometry, showVertices]
  );

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useEffect(() => {
    let raf;
    let last = performance.now();
    const tick = (now) => {
      const dt = (now - last) / 1000;
      last = now;
      if (autoRotate && groupRef.current) {
        groupRef.current.rotation.y += dt * 0.45;
      }
      raf = requestAnimationFrame(tick);
    };
    if (autoRotate) {
      raf = requestAnimationFrame(tick);
    }
    return () => {
      if (raf) cancelAnimationFrame(raf);
    };
  }, [autoRotate]);

  return (
    <group ref={groupRef} position={position}>
      {showFaces && (
        <mesh geometry={geometry} castShadow receiveShadow>
          <meshPhysicalMaterial
            color={color}
            wireframe={wireframe}
            transparent
            opacity={wireframe ? 0.92 : 0.76}
            roughness={0.22}
            metalness={0.18}
            clearcoat={0.5}
            side={THREE.DoubleSide}
          />
          {showEdges && !wireframe && (
            <Edges threshold={15} color="#e0f7ff" />
          )}
        </mesh>
      )}

      {!showFaces && showEdges && (
        <mesh geometry={geometry}>
          <meshBasicMaterial wireframe color={color} />
        </mesh>
      )}

      {showVertices &&
        vertices.map((pt, i) => (
          <mesh key={i} position={pt}>
            <sphereGeometry args={[0.085, 12, 12]} />
            <meshBasicMaterial color="#fbbf24" />
          </mesh>
        ))}

      {showLabels && <DimensionOverlay shapeId={shapeId} dims={dims} />}
    </group>
  );
}

export default function ShapeViewer({
  shapeId,
  dims,
  color = '#00f0ff',
  wireframe = false,
  showFaces = true,
  showEdges = true,
  showVertices = true,
  showLabels = true,
  position = [0, 0, 0],
  autoRotate = false,
  resetSignal = 0
}) {
  const controlsRef = useRef();
  const extent = getShapeExtent(shapeId, dims);

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  }, [resetSignal]);

  return (
    <Suspense fallback={<LoadingScreen label="Loading WebGL Solid..." />}>
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [extent * 1.45, extent * 1.05, extent * 1.65], fov: 45, near: 0.1, far: 120 }}
        style={{ width: '100%', height: '100%' }}
      >
        <color attach="background" args={['#040917']} />
        <ambientLight intensity={0.65} />
        <directionalLight position={[8, 12, 8]} intensity={1.3} castShadow />
        <pointLight position={[-6, -4, -6]} intensity={0.6} color="#00f0ff" />

        <SolidMesh
          shapeId={shapeId}
          dims={dims}
          color={color}
          wireframe={wireframe}
          showFaces={showFaces}
          showEdges={showEdges}
          showVertices={showVertices}
          showLabels={showLabels}
          position={position}
          autoRotate={autoRotate}
        />

        <Grid
          position={[0, -extent / 2 - 0.4, 0]}
          args={[18, 18]}
          cellSize={0.6}
          cellThickness={0.6}
          cellColor="#132b57"
          sectionSize={3}
          sectionThickness={1}
          sectionColor="#00f0ff"
          fadeDistance={24}
          infiniteGrid
        />

        <OrbitControls
          ref={controlsRef}
          enableDamping
          dampingFactor={0.08}
          minDistance={2.2}
          maxDistance={24}
        />
      </Canvas>
    </Suspense>
  );
}
