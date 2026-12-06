export const SHAPES_3D = [
  {
    id: 'cube',
    name: 'Cube',
    category: 'Polyhedron (Platonic)',
    shortDesc: 'Six congruent square faces meeting at right angles.',
    faces: 6,
    edges: 12,
    vertices: 8,
    hasFlatPolyhedronTopology: true,
    accent: '#00f0ff',
    dimensions: [
      { key: 'a', label: 'Side Length', symbol: 'a', min: 0.8, max: 5.5, step: 0.1, defaultValue: 3.0 }
    ],
    formulaSummary: [
      'Volume = a³',
      'Total Surface Area = 6a²',
      'Lateral Surface Area = 4a²'
    ]
  },
  {
    id: 'cuboid',
    name: 'Cuboid',
    category: 'Polyhedron',
    shortDesc: 'Six rectangular faces with opposite faces congruent and parallel.',
    faces: 6,
    edges: 12,
    vertices: 8,
    hasFlatPolyhedronTopology: true,
    accent: '#3b82f6',
    dimensions: [
      { key: 'l', label: 'Length', symbol: 'l', min: 1.0, max: 6.0, step: 0.1, defaultValue: 4.0 },
      { key: 'b', label: 'Breadth', symbol: 'b', min: 1.0, max: 5.5, step: 0.1, defaultValue: 2.6 },
      { key: 'h', label: 'Height', symbol: 'h', min: 1.0, max: 5.5, step: 0.1, defaultValue: 2.2 }
    ],
    formulaSummary: [
      'Volume = l × b × h',
      'Total Surface Area = 2(lb + bh + hl)',
      'Lateral Surface Area = 2h(l + b)'
    ]
  },
  {
    id: 'sphere',
    name: 'Sphere',
    category: 'Curved Solid',
    shortDesc: 'Every point on the surface is equidistant from its center.',
    faces: '1 (curved)',
    edges: 0,
    vertices: 0,
    hasFlatPolyhedronTopology: false,
    accent: '#38bdf8',
    dimensions: [
      { key: 'r', label: 'Radius', symbol: 'r', min: 0.6, max: 3.5, step: 0.1, defaultValue: 2.2 }
    ],
    formulaSummary: [
      'Volume = (4/3)πr³',
      'Surface Area = 4πr²'
    ]
  },
  {
    id: 'hemisphere',
    name: 'Hemisphere',
    category: 'Curved Solid',
    shortDesc: 'Exact half of a sphere bounded by one flat circular base and a dome.',
    faces: '2 (1 flat + 1 curved)',
    edges: 1,
    vertices: 0,
    hasFlatPolyhedronTopology: false,
    accent: '#22d3ee',
    dimensions: [
      { key: 'r', label: 'Radius', symbol: 'r', min: 0.8, max: 3.5, step: 0.1, defaultValue: 2.4 }
    ],
    formulaSummary: [
      'Volume = (2/3)πr³',
      'Curved Surface Area = 2πr²',
      'Total Surface Area = 3πr²'
    ]
  },
  {
    id: 'cylinder',
    name: 'Cylinder',
    category: 'Curved Solid',
    shortDesc: 'Two parallel congruent circular bases joined by a curved lateral surface.',
    faces: '3 (2 flat + 1 curved)',
    edges: 2,
    vertices: 0,
    hasFlatPolyhedronTopology: false,
    accent: '#06b6d4',
    dimensions: [
      { key: 'r', label: 'Radius', symbol: 'r', min: 0.6, max: 3.2, step: 0.1, defaultValue: 1.8 },
      { key: 'h', label: 'Height', symbol: 'h', min: 1.0, max: 6.0, step: 0.1, defaultValue: 3.6 }
    ],
    formulaSummary: [
      'Volume = πr²h',
      'Curved Surface Area = 2πrh',
      'Total Surface Area = 2πr(r + h)'
    ]
  },
  {
    id: 'cone',
    name: 'Cone',
    category: 'Curved Solid',
    shortDesc: 'Tapers smoothly from a circular base to a single apex vertex.',
    faces: '2 (1 flat + 1 curved)',
    edges: 1,
    vertices: 1,
    hasFlatPolyhedronTopology: false,
    accent: '#818cf8',
    dimensions: [
      { key: 'r', label: 'Radius', symbol: 'r', min: 0.6, max: 3.2, step: 0.1, defaultValue: 2.0 },
      { key: 'h', label: 'Height', symbol: 'h', min: 1.0, max: 6.0, step: 0.1, defaultValue: 3.8 }
    ],
    formulaSummary: [
      'Volume = (1/3)πr²h',
      'Curved Surface Area = πrl',
      'Total Surface Area = πr(l + r)'
    ]
  },
  {
    id: 'frustum',
    name: 'Frustum',
    category: 'Truncated Cone',
    shortDesc: 'Portion of a cone remaining after slicing parallel to its base.',
    faces: '3 (2 flat + 1 curved)',
    edges: 2,
    vertices: 0,
    hasFlatPolyhedronTopology: false,
    accent: '#a855f7',
    dimensions: [
      { key: 'r1', label: 'Bottom Radius', symbol: 'r₁', min: 1.0, max: 3.5, step: 0.1, defaultValue: 2.4 },
      { key: 'r2', label: 'Top Radius', symbol: 'r₂', min: 0.4, max: 2.8, step: 0.1, defaultValue: 1.2 },
      { key: 'h', label: 'Height', symbol: 'h', min: 1.0, max: 5.5, step: 0.1, defaultValue: 3.0 }
    ],
    formulaSummary: [
      'Volume = (1/3)πh(r₁² + r₁r₂ + r₂²)',
      'Curved Surface Area = π(r₁ + r₂)l',
      'Total Surface Area = π(r₁ + r₂)l + πr₁² + πr₂²'
    ]
  },
  {
    id: 'square-pyramid',
    name: 'Square Pyramid',
    category: 'Pyramid',
    shortDesc: 'Square base with four triangular faces converging at an apex.',
    faces: 5,
    edges: 8,
    vertices: 5,
    hasFlatPolyhedronTopology: true,
    accent: '#f59e0b',
    dimensions: [
      { key: 'a', label: 'Base Side', symbol: 'a', min: 1.0, max: 5.0, step: 0.1, defaultValue: 3.2 },
      { key: 'h', label: 'Height', symbol: 'h', min: 1.0, max: 5.8, step: 0.1, defaultValue: 3.4 }
    ],
    formulaSummary: [
      'Volume = (1/3)a²h',
      'Lateral Surface Area = 2al',
      'Total Surface Area = a² + 2al'
    ]
  },
  {
    id: 'triangular-pyramid',
    name: 'Triangular Pyramid',
    category: 'Pyramid (Tetrahedron)',
    shortDesc: 'Equilateral triangular base with three triangular lateral faces.',
    faces: 4,
    edges: 6,
    vertices: 4,
    hasFlatPolyhedronTopology: true,
    accent: '#10b981',
    dimensions: [
      { key: 'a', label: 'Base Side', symbol: 'a', min: 1.0, max: 5.2, step: 0.1, defaultValue: 3.4 },
      { key: 'h', label: 'Height', symbol: 'h', min: 1.0, max: 5.5, step: 0.1, defaultValue: 3.0 }
    ],
    formulaSummary: [
      'Volume = (1/3) × (√3/4)a² × h',
      'Lateral Surface Area = (3/2)al',
      'Total Surface Area = (√3/4)a² + (3/2)al'
    ]
  },
  {
    id: 'triangular-prism',
    name: 'Triangular Prism',
    category: 'Prism',
    shortDesc: 'Two congruent triangular bases connected by three rectangular faces.',
    faces: 5,
    edges: 9,
    vertices: 6,
    hasFlatPolyhedronTopology: true,
    accent: '#14b8a6',
    dimensions: [
      { key: 'a', label: 'Triangle Side', symbol: 'a', min: 1.0, max: 4.8, step: 0.1, defaultValue: 2.8 },
      { key: 'h', label: 'Prism Length', symbol: 'h', min: 1.0, max: 6.0, step: 0.1, defaultValue: 3.8 }
    ],
    formulaSummary: [
      'Volume = (√3/4)a²h',
      'Lateral Surface Area = 3ah',
      'Total Surface Area = (√3/2)a² + 3ah'
    ]
  },
  {
    id: 'rectangular-prism',
    name: 'Rectangular Prism',
    category: 'Prism',
    shortDesc: 'Right prism whose cross-section perpendicular to height is a rectangle.',
    faces: 6,
    edges: 12,
    vertices: 8,
    hasFlatPolyhedronTopology: true,
    accent: '#60a5fa',
    dimensions: [
      { key: 'l', label: 'Length', symbol: 'l', min: 1.0, max: 6.0, step: 0.1, defaultValue: 3.2 },
      { key: 'b', label: 'Width', symbol: 'b', min: 1.0, max: 5.5, step: 0.1, defaultValue: 2.0 },
      { key: 'h', label: 'Height', symbol: 'h', min: 1.0, max: 6.0, step: 0.1, defaultValue: 4.0 }
    ],
    formulaSummary: [
      'Volume = l × b × h',
      'Total Surface Area = 2(lb + bh + hl)',
      'Lateral Surface Area = 2h(l + b)'
    ]
  }
];

export function getShapeById(id) {
  return SHAPES_3D.find((s) => s.id === id) || SHAPES_3D[0];
}

export function getDefaultDimensions(shapeId) {
  const shape = getShapeById(shapeId);
  const out = {};
  for (const d of shape.dimensions) {
    out[d.key] = d.defaultValue;
  }
  return out;
}
