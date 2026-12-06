import { describe, it, expect } from 'vitest';
import * as THREE from 'three';
import {
  calculate3DShape,
  calculateFormula,
  validatePositiveNumber,
  PI
} from '../geometryCalculations';
import { buildSolidGeometry } from '../geometryHelpers';
import { computeCrossSection } from '../crossSectionMath';
import { SHAPES_3D } from '../../data/shapes';

describe('Geometry Calculations', () => {
  it('computes Cube properties accurately', () => {
    const res = calculate3DShape('cube', { a: 3 });
    expect(res.metrics.volume).toBeCloseTo(27, 6);
    expect(res.metrics.tsa).toBeCloseTo(54, 6);
    expect(res.metrics.lsa).toBeCloseTo(36, 6);
  });

  it('computes Cuboid properties accurately', () => {
    const res = calculate3DShape('cuboid', { l: 4, b: 3, h: 2 });
    expect(res.metrics.volume).toBeCloseTo(24, 6);
    expect(res.metrics.tsa).toBeCloseTo(52, 6);
    expect(res.metrics.lsa).toBeCloseTo(28, 6);
  });

  it('computes Sphere & Hemisphere properties accurately', () => {
    const s = calculate3DShape('sphere', { r: 3 });
    expect(s.metrics.volume).toBeCloseTo(36 * PI, 6);
    expect(s.metrics.tsa).toBeCloseTo(36 * PI, 6);

    const h = calculate3DShape('hemisphere', { r: 3 });
    expect(h.metrics.volume).toBeCloseTo(18 * PI, 6);
    expect(h.metrics.csa).toBeCloseTo(18 * PI, 6);
    expect(h.metrics.tsa).toBeCloseTo(27 * PI, 6);
  });

  it('computes Cylinder, Cone & Frustum properties accurately', () => {
    const cyl = calculate3DShape('cylinder', { r: 3, h: 5 });
    expect(cyl.metrics.volume).toBeCloseTo(45 * PI, 6);
    expect(cyl.metrics.csa).toBeCloseTo(30 * PI, 6);
    expect(cyl.metrics.tsa).toBeCloseTo(48 * PI, 6);

    const cone = calculate3DShape('cone', { r: 3, h: 4 });
    expect(cone.metrics.slantHeight).toBeCloseTo(5, 6);
    expect(cone.metrics.volume).toBeCloseTo(12 * PI, 6);
    expect(cone.metrics.csa).toBeCloseTo(15 * PI, 6);
    expect(cone.metrics.tsa).toBeCloseTo(24 * PI, 6);

    const frustum = calculate3DShape('frustum', { r1: 5, r2: 2, h: 4 });
    expect(frustum.metrics.slantHeight).toBeCloseTo(5, 6);
    expect(frustum.metrics.csa).toBeCloseTo(35 * PI, 6);
  });

  it('computes Square Pyramid, Triangular Pyramid & Triangular Prism accurately', () => {
    const sqP = calculate3DShape('square-pyramid', { a: 6, h: 4 });
    expect(sqP.metrics.slantHeight).toBeCloseTo(5, 6);
    expect(sqP.metrics.volume).toBeCloseTo(48, 6);
    expect(sqP.metrics.tsa).toBeCloseTo(96, 6);

    const triPrism = calculate3DShape('triangular-prism', { a: 4, h: 10 });
    expect(triPrism.metrics.baseArea).toBeCloseTo(4 * Math.sqrt(3), 5);
    expect(triPrism.metrics.volume).toBeCloseTo(40 * Math.sqrt(3), 5);
    expect(triPrism.metrics.lsa).toBeCloseTo(120, 5);
  });

  it('evaluates 2D & coordinate formulas accurately', () => {
    expect(calculateFormula('pythagoras', { a: 3, b: 4 }).primary.value).toBeCloseTo(5, 6);
    expect(calculateFormula('distance-formula', { x1: -2, y1: 1, x2: 4, y2: 9 }).primary.value).toBeCloseTo(10, 6);
    expect(calculateFormula('rhombus', { d1: 10, d2: 14 }).primary.value).toBeCloseTo(70, 6);
    expect(calculateFormula('sector-area', { r: 6, theta: 60 }).primary.value).toBeCloseTo(6 * PI, 6);
  });

  it('validates positive numeric inputs cleanly', () => {
    expect(validatePositiveNumber('', 'Radius').valid).toBe(false);
    expect(validatePositiveNumber('-5', 'Radius').valid).toBe(false);
    expect(validatePositiveNumber('0', 'Radius').valid).toBe(false);
    expect(validatePositiveNumber('3.75', 'Radius')).toEqual({ valid: true, value: 3.75 });
  });
});

describe('3D Geometry Builders & Cross-Section Math', () => {
  it('builds valid non-empty BufferGeometry for all 11 solids', () => {
    for (const shape of SHAPES_3D) {
      const geo = buildSolidGeometry(shape.id);
      const pos = geo.getAttribute('position');
      expect(pos.count).toBeGreaterThan(0);
      geo.dispose();
    }
  });

  it('computes exact square cross-section for horizontal cube cut', () => {
    const cube = buildSolidGeometry('cube', { a: 4 });
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const section = computeCrossSection(cube, plane, 'cube');
    cube.dispose();

    expect(section.hasIntersection).toBe(true);
    expect(section.shapeName).toBe('Square');
    expect(section.area).toBeCloseTo(16, 2);
    expect(section.perimeter).toBeCloseTo(16, 2);
  });

  it('computes hexagonal cross-section for diagonal cube cut', () => {
    const cube = buildSolidGeometry('cube', { a: 3 });
    const n = new THREE.Vector3(1, 1, 1).normalize();
    const plane = new THREE.Plane(n, 0);
    const section = computeCrossSection(cube, plane, 'cube');
    cube.dispose();

    expect(section.hasIntersection).toBe(true);
    expect(section.shapeName).toBe('Hexagon');
  });

  it('computes circular cross-section for horizontal cylinder cut', () => {
    const cyl = buildSolidGeometry('cylinder', { r: 2, h: 4 });
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const section = computeCrossSection(cyl, plane, 'cylinder');
    cyl.dispose();

    expect(section.hasIntersection).toBe(true);
    expect(section.shapeName).toBe('Circle');
    expect(section.area).toBeCloseTo(Math.PI * 4, 0);
  });
});
