import * as THREE from 'three';

/**
 * Builds an exact closed Three.js BufferGeometry for each supported 3D solid
 * matching the mathematical dimensions specified by the user.
 */
export function buildSolidGeometry(shapeId, dims = {}) {
  switch (shapeId) {
    case 'cube': {
      const a = Number(dims.a ?? 3);
      return new THREE.BoxGeometry(a, a, a);
    }

    case 'cuboid':
    case 'rectangular-prism': {
      const l = Number(dims.l ?? 4);
      const b = Number(dims.b ?? 2.6);
      const h = Number(dims.h ?? 2.2);
      return new THREE.BoxGeometry(l, h, b);
    }

    case 'sphere': {
      const r = Number(dims.r ?? 2.2);
      return new THREE.SphereGeometry(r, 48, 32);
    }

    case 'hemisphere': {
      const r = Number(dims.r ?? 2.4);
      // Merge upper dome and closed circular base cap
      const dome = new THREE.SphereGeometry(r, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2);
      const cap = new THREE.CircleGeometry(r, 48);
      cap.rotateX(Math.PI / 2);
      return mergeSimpleGeometries([dome, cap]);
    }

    case 'cylinder': {
      const r = Number(dims.r ?? 1.8);
      const h = Number(dims.h ?? 3.6);
      return new THREE.CylinderGeometry(r, r, h, 48, 1);
    }

    case 'cone': {
      const r = Number(dims.r ?? 2.0);
      const h = Number(dims.h ?? 3.8);
      return new THREE.ConeGeometry(r, h, 48, 1);
    }

    case 'frustum': {
      const r1 = Number(dims.r1 ?? 2.4);
      const r2 = Number(dims.r2 ?? 1.2);
      const h = Number(dims.h ?? 3.0);
      return new THREE.CylinderGeometry(r2, r1, h, 48, 1);
    }

    case 'square-pyramid': {
      const a = Number(dims.a ?? 3.2);
      const h = Number(dims.h ?? 3.4);
      // For a square with side a, circumradius is a / sqrt(2)
      const r = a / Math.SQRT2;
      const geo = new THREE.ConeGeometry(r, h, 4, 1);
      geo.rotateY(Math.PI / 4);
      return geo;
    }

    case 'triangular-pyramid': {
      const a = Number(dims.a ?? 3.4);
      const h = Number(dims.h ?? 3.0);
      // Equilateral triangle circumradius = a / sqrt(3)
      const r = a / Math.sqrt(3);
      return new THREE.ConeGeometry(r, h, 3, 1);
    }

    case 'triangular-prism': {
      const a = Number(dims.a ?? 2.8);
      const h = Number(dims.h ?? 3.8);
      const r = a / Math.sqrt(3);
      return new THREE.CylinderGeometry(r, r, h, 3, 1);
    }

    default:
      return new THREE.BoxGeometry(2, 2, 2);
  }
}

/**
 * Extracts unique vertex positions (rounded to deduplicate seams) for display
 * as vertex markers in 3D Geometry Explorer.
 */
export function extractUniqueVertices(geometry, maxPoints = 64) {
  const posAttr = geometry.getAttribute('position');
  if (!posAttr) return [];
  const seen = new Set();
  const points = [];
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const y = posAttr.getY(i);
    const z = posAttr.getZ(i);
    const key = `${x.toFixed(3)},${y.toFixed(3)},${z.toFixed(3)}`;
    if (!seen.has(key)) {
      seen.add(key);
      points.push([x, y, z]);
      if (points.length >= maxPoints) break;
    }
  }
  return points;
}

/**
 * Lightweight indexed/non-indexed geometry merger without external addons.
 */
export function mergeSimpleGeometries(geometries) {
  const nonIndexed = geometries.map((g) => (g.index ? g.toNonIndexed() : g.clone()));
  let totalVerts = 0;
  for (const g of nonIndexed) {
    totalVerts += g.getAttribute('position').count;
  }

  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  let offset = 0;

  for (const g of nonIndexed) {
    const pos = g.getAttribute('position');
    if (!g.getAttribute('normal')) g.computeVertexNormals();
    const norm = g.getAttribute('normal');
    for (let i = 0; i < pos.count; i++) {
      const idx = (offset + i) * 3;
      positions[idx] = pos.getX(i);
      positions[idx + 1] = pos.getY(i);
      positions[idx + 2] = pos.getZ(i);
      normals[idx] = norm.getX(i);
      normals[idx + 1] = norm.getY(i);
      normals[idx + 2] = norm.getZ(i);
    }
    offset += pos.count;
    g.dispose();
  }

  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  return merged;
}

/**
 * Computes approximate bounding box size for camera distance / label placement.
 */
export function getShapeExtent(shapeId, dims = {}) {
  switch (shapeId) {
    case 'cube':
      return Number(dims.a ?? 3);
    case 'cuboid':
    case 'rectangular-prism':
      return Math.max(Number(dims.l ?? 4), Number(dims.b ?? 2.6), Number(dims.h ?? 2.2));
    case 'sphere':
    case 'hemisphere':
      return Number(dims.r ?? 2.2) * 2;
    case 'cylinder':
    case 'cone':
      return Math.max(Number(dims.r ?? 2) * 2, Number(dims.h ?? 3.6));
    case 'frustum':
      return Math.max(Number(dims.r1 ?? 2.4) * 2, Number(dims.r2 ?? 1.2) * 2, Number(dims.h ?? 3));
    default:
      return Math.max(Number(dims.a ?? 3), Number(dims.h ?? 3.4));
  }
}
