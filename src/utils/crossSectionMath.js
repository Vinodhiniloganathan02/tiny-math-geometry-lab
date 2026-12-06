import * as THREE from 'three';

/**
 * Intersects a Three.js BufferGeometry with a plane n·p + d = 0.
 * Returns ordered 3D boundary points, projected 2D (u, v) polygon points,
 * Shoelace area, perimeter, and exact geometric classification.
 */
export function computeCrossSection(geometry, plane, shapeId) {
  const nonIdx = geometry.index ? geometry.toNonIndexed() : geometry;
  const pos = nonIdx.getAttribute('position');
  const n = plane.normal.clone().normalize();
  const d = plane.constant;

  const rawPoints = [];
  const EPS = 1e-5;

  const vA = new THREE.Vector3();
  const vB = new THREE.Vector3();
  const vC = new THREE.Vector3();

  const checkEdge = (p1, s1, p2, s2) => {
    if ((s1 > EPS && s2 < -EPS) || (s1 < -EPS && s2 > EPS)) {
      const t = s1 / (s1 - s2);
      rawPoints.push(new THREE.Vector3().lerpVectors(p1, p2, t));
    } else if (Math.abs(s1) <= EPS) {
      rawPoints.push(p1.clone());
    } else if (Math.abs(s2) <= EPS) {
      rawPoints.push(p2.clone());
    }
  };

  for (let i = 0; i < pos.count; i += 3) {
    vA.fromBufferAttribute(pos, i);
    vB.fromBufferAttribute(pos, i + 1);
    vC.fromBufferAttribute(pos, i + 2);

    const sA = n.dot(vA) + d;
    const sB = n.dot(vB) + d;
    const sC = n.dot(vC) + d;

    const allPos = sA > EPS && sB > EPS && sC > EPS;
    const allNeg = sA < -EPS && sB < -EPS && sC < -EPS;
    if (allPos || allNeg) continue;

    checkEdge(vA, sA, vB, sB);
    checkEdge(vB, sB, vC, sC);
    checkEdge(vC, sC, vA, sA);
  }

  if (nonIdx !== geometry) nonIdx.dispose();

  if (rawPoints.length < 3) {
    return {
      hasIntersection: false,
      points3D: [],
      points2D: [],
      area: 0,
      perimeter: 0,
      shapeName: 'No Intersection',
      description: 'The cutting plane does not intersect the solid.'
    };
  }

  // Deduplicate 3D points
  const unique3D = [];
  for (const pt of rawPoints) {
    if (!unique3D.some((u) => u.distanceToSquared(pt) < 1e-5)) {
      unique3D.push(pt);
    }
  }

  if (unique3D.length < 3) {
    return {
      hasIntersection: false,
      points3D: [],
      points2D: [],
      area: 0,
      perimeter: 0,
      shapeName: 'Tangent Point / Edge',
      description: 'Plane touches the solid only at a single point or edge.'
    };
  }

  // Build orthonormal basis (uAxis, vAxis) on the plane
  const upRef = Math.abs(n.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
  const uAxis = new THREE.Vector3().crossVectors(upRef, n).normalize();
  const vAxis = new THREE.Vector3().crossVectors(n, uAxis).normalize();

  // Compute centroid in 3D
  const centroid = new THREE.Vector3();
  unique3D.forEach((p) => centroid.add(p));
  centroid.divideScalar(unique3D.length);

  // Project and sort polarly around centroid
  const paired = unique3D.map((p3) => {
    const rel = p3.clone().sub(centroid);
    const u = rel.dot(uAxis);
    const v = rel.dot(vAxis);
    return { p3, u, v, angle: Math.atan2(v, u) };
  });

  paired.sort((a, b) => a.angle - b.angle);

  const ordered3D = paired.map((p) => p.p3);
  const ordered2D = paired.map((p) => ({ x: p.u, y: p.v }));

  // Compute Shoelace Area & Perimeter
  let areaSum = 0;
  let perimeter = 0;
  for (let i = 0; i < ordered2D.length; i++) {
    const curr = ordered2D[i];
    const next = ordered2D[(i + 1) % ordered2D.length];
    areaSum += curr.x * next.y - next.x * curr.y;
    perimeter += Math.hypot(next.x - curr.x, next.y - curr.y);
  }
  const area = Math.abs(areaSum) * 0.5;

  // Simplify collinear vertices for polyhedron classification
  const simplified2D = simplifyCollinear(ordered2D);
  const cornerCount = simplified2D.length;
  const classification = classifyCrossSection(shapeId, n, cornerCount, simplified2D);

  return {
    hasIntersection: true,
    points3D: ordered3D,
    points2D: ordered2D,
    area,
    perimeter,
    cornerCount,
    ...classification
  };
}

function simplifyCollinear(pts) {
  if (pts.length <= 3) return pts;
  const corners = [];
  for (let i = 0; i < pts.length; i++) {
    const prev = pts[(i - 1 + pts.length) % pts.length];
    const curr = pts[i];
    const next = pts[(i + 1) % pts.length];
    const dx1 = curr.x - prev.x;
    const dy1 = curr.y - prev.y;
    const dx2 = next.x - curr.x;
    const dy2 = next.y - curr.y;
    const len1 = Math.hypot(dx1, dy1);
    const len2 = Math.hypot(dx2, dy2);
    if (len1 < 1e-4 || len2 < 1e-4) continue;
    const dot = (dx1 * dx2 + dy1 * dy2) / (len1 * len2);
    // Angle change > ~4 degrees means a distinct polygon corner
    if (dot < 0.997) corners.push(curr);
  }
  return corners.length >= 3 ? corners : pts;
}

function classifyCrossSection(shapeId, normal, cornerCount, pts2D) {
  const absY = Math.abs(normal.y);
  const absX = Math.abs(normal.x);
  const absZ = Math.abs(normal.z);

  if (shapeId === 'sphere') {
    return {
      shapeName: 'Circle',
      description: 'Every planar slice through a sphere produces a circle (a Great Circle when passing through the center).'
    };
  }

  if (shapeId === 'cylinder') {
    if (absY > 0.995) {
      return {
        shapeName: 'Circle',
        description: 'Horizontal slice parallel to the circular bases produces a congruent circle of radius r.'
      };
    }
    if (absY < 0.03) {
      return {
        shapeName: 'Rectangle',
        description: 'Vertical slice parallel to the cylinder’s axis cuts straight down both walls and across both bases, forming a rectangle.'
      };
    }
    if (cornerCount <= 10) {
      return {
        shapeName: 'Truncated Ellipse',
        description: 'Steep oblique slice intersects both the curved wall and a flat base, creating an ellipse truncated by a straight chord.'
      };
    }
    return {
      shapeName: 'Ellipse',
      description: 'Oblique slice angled through the curved wall (without clipping the bases) forms an ellipse.'
    };
  }

  if (shapeId === 'cone') {
    if (absY > 0.995) {
      return {
        shapeName: 'Circle',
        description: 'Horizontal cut parallel to the base creates a circle whose radius scales linearly with distance from the apex.'
      };
    }
    if (absY < 0.15 && Math.abs(pts2D[0]?.x ?? 0) >= 0) {
      return {
        shapeName: cornerCount === 3 ? 'Triangle' : 'Conic Section (Hyperbolic / Parabolic Segment)',
        description: 'A steep vertical cut through a cone produces a triangle (if passing through the apex) or a hyperbolic arc bounded by the base.'
      };
    }
    if (cornerCount === 3) {
      return {
        shapeName: 'Triangle',
        description: 'A plane passing through the cone’s apex and base produces an isosceles triangle.'
      };
    }
    return {
      shapeName: absY > 0.55 ? 'Ellipse' : 'Parabolic / Elliptic Conic Segment',
      description: 'Tilting the cutting plane across the cone produces conic sections (ellipse, parabola, or hyperbola segment).'
    };
  }

  // Polyhedra (cube, cuboid, square-pyramid)
  const names = {
    3: 'Triangle',
    4: checkRectangleOrSquare(pts2D),
    5: 'Pentagon',
    6: 'Hexagon'
  };
  const label = names[cornerCount] || `${cornerCount}-gon`;
  return {
    shapeName: label,
    description: `The plane intersects ${cornerCount} faces of the ${shapeId.replace('-', ' ')}, forming a ${label.toLowerCase()}.`
  };
}

function checkRectangleOrSquare(pts) {
  if (pts.length < 4) return 'Quadrilateral';
  // Check side lengths & right angles on simplified 4 corners
  const sides = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    sides.push(Math.hypot(b.x - a.x, b.y - a.y));
  }
  const minS = Math.min(...sides);
  const maxS = Math.max(...sides);
  // Check opposite sides parallel/equal and perpendicularity
  if (pts.length === 4) {
    const v01 = { x: pts[1].x - pts[0].x, y: pts[1].y - pts[0].y };
    const v12 = { x: pts[2].x - pts[1].x, y: pts[2].y - pts[1].y };
    const dot = Math.abs(v01.x * v12.x + v01.y * v12.y);
    const denom = Math.hypot(v01.x, v01.y) * Math.hypot(v12.x, v12.y) || 1;
    if (dot / denom < 0.04) {
      return Math.abs(maxS - minS) < 0.08 ? 'Square' : 'Rectangle';
    }
    return 'Trapezium / Quadrilateral';
  }
  return 'Quadrilateral';
}
