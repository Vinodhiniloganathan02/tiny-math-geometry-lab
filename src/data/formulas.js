export const FORMULA_CATEGORIES = [
  { id: '2d', label: '2D Geometry' },
  { id: '3d', label: '3D Geometry' },
  { id: 'additional', label: 'Additional Geometry' }
];

export const FORMULAS_DATA = [
  // A. 2D GEOMETRY
  {
    id: 'square',
    category: '2d',
    name: 'Square',
    formula: 'Area = a²   |   Perimeter = 4a   |   Diagonal = a√2',
    variables: [{ symbol: 'a', name: 'Side length', defaultValue: 5 }],
    example: 'For a = 5 cm: Area = 5² = 25 cm², Perimeter = 4 × 5 = 20 cm.',
    visualType: 'square'
  },
  {
    id: 'rectangle',
    category: '2d',
    name: 'Rectangle',
    formula: 'Area = l × b   |   Perimeter = 2(l + b)   |   Diagonal = √(l² + b²)',
    variables: [
      { symbol: 'l', name: 'Length', defaultValue: 8 },
      { symbol: 'b', name: 'Breadth', defaultValue: 4 }
    ],
    example: 'For l = 8, b = 4: Area = 32 u², Perimeter = 2(8 + 4) = 24 u.',
    visualType: 'rectangle'
  },
  {
    id: 'triangle',
    category: '2d',
    name: 'Triangle',
    formula: 'Area = ½ × b × h',
    variables: [
      { symbol: 'b', name: 'Base', defaultValue: 6 },
      { symbol: 'h', name: 'Height', defaultValue: 4 }
    ],
    example: 'For b = 6, h = 4: Area = ½ × 6 × 4 = 12 u².',
    visualType: 'triangle'
  },
  {
    id: 'equilateral-triangle',
    category: '2d',
    name: 'Equilateral Triangle',
    formula: 'Area = (√3 / 4)a²   |   Perimeter = 3a   |   Altitude = (√3 / 2)a',
    variables: [{ symbol: 'a', name: 'Side length', defaultValue: 6 }],
    example: 'For a = 6: Area = (√3 / 4) × 36 = 9√3 ≈ 15.59 u².',
    visualType: 'equilateral'
  },
  {
    id: 'parallelogram',
    category: '2d',
    name: 'Parallelogram',
    formula: 'Area = b × h   |   Perimeter = 2(b + s)',
    variables: [
      { symbol: 'b', name: 'Base', defaultValue: 7 },
      { symbol: 'h', name: 'Perpendicular height', defaultValue: 4 },
      { symbol: 's', name: 'Slant side', defaultValue: 5 }
    ],
    example: 'For b = 7, h = 4, s = 5: Area = 28 u², Perimeter = 24 u.',
    visualType: 'parallelogram'
  },
  {
    id: 'rhombus',
    category: '2d',
    name: 'Rhombus',
    formula: 'Area = ½ × d₁ × d₂   |   Side = √((d₁/2)² + (d₂/2)²)',
    variables: [
      { symbol: 'd1', name: 'Diagonal 1 (d₁)', defaultValue: 8 },
      { symbol: 'd2', name: 'Diagonal 2 (d₂)', defaultValue: 6 }
    ],
    example: 'For d₁ = 8, d₂ = 6: Area = ½ × 8 × 6 = 24 u², Side = 5 u.',
    visualType: 'rhombus'
  },
  {
    id: 'trapezium',
    category: '2d',
    name: 'Trapezium',
    formula: 'Area = ½(a + b) × h',
    variables: [
      { symbol: 'a', name: 'Top parallel side', defaultValue: 5 },
      { symbol: 'b', name: 'Bottom parallel side', defaultValue: 9 },
      { symbol: 'h', name: 'Height', defaultValue: 4 }
    ],
    example: 'For a = 5, b = 9, h = 4: Area = ½(5 + 9) × 4 = 28 u².',
    visualType: 'trapezium'
  },
  {
    id: 'circle',
    category: '2d',
    name: 'Circle',
    formula: 'Area = πr²   |   Circumference = 2πr',
    variables: [{ symbol: 'r', name: 'Radius', defaultValue: 5 }],
    example: 'For r = 5: Area = 25π ≈ 78.54 u², Circumference = 10π ≈ 31.42 u.',
    visualType: 'circle'
  },
  {
    id: 'semicircle',
    category: '2d',
    name: 'Semicircle',
    formula: 'Area = ½πr²   |   Perimeter = πr + 2r',
    variables: [{ symbol: 'r', name: 'Radius', defaultValue: 5 }],
    example: 'For r = 5: Area = 12.5π ≈ 39.27 u², Perimeter ≈ 25.71 u.',
    visualType: 'semicircle'
  },

  // B. 3D GEOMETRY
  {
    id: 'cube',
    category: '3d',
    name: 'Cube',
    formula: 'V = a³   |   TSA = 6a²   |   LSA = 4a²',
    variables: [{ symbol: 'a', name: 'Edge length', defaultValue: 3 }],
    example: 'For a = 3: V = 27 u³, TSA = 54 u², LSA = 36 u².',
    visualType: 'cube'
  },
  {
    id: 'cuboid',
    category: '3d',
    name: 'Cuboid',
    formula: 'V = l × b × h   |   TSA = 2(lb + bh + hl)   |   LSA = 2h(l + b)',
    variables: [
      { symbol: 'l', name: 'Length', defaultValue: 4 },
      { symbol: 'b', name: 'Breadth', defaultValue: 3 },
      { symbol: 'h', name: 'Height', defaultValue: 2 }
    ],
    example: 'For l = 4, b = 3, h = 2: V = 24 u³, TSA = 52 u².',
    visualType: 'cuboid'
  },
  {
    id: 'cylinder',
    category: '3d',
    name: 'Cylinder',
    formula: 'V = πr²h   |   CSA = 2πrh   |   TSA = 2πr(r + h)',
    variables: [
      { symbol: 'r', name: 'Radius', defaultValue: 3 },
      { symbol: 'h', name: 'Height', defaultValue: 5 }
    ],
    example: 'For r = 3, h = 5: V = 45π ≈ 141.37 u³, TSA = 48π ≈ 150.80 u².',
    visualType: 'cylinder'
  },
  {
    id: 'cone',
    category: '3d',
    name: 'Cone',
    formula: 'V = (1/3)πr²h   |   CSA = πrl   |   TSA = πr(l + r)   |   l = √(r² + h²)',
    variables: [
      { symbol: 'r', name: 'Radius', defaultValue: 3 },
      { symbol: 'h', name: 'Height', defaultValue: 4 }
    ],
    example: 'For r = 3, h = 4: l = 5, V = 12π ≈ 37.70 u³, TSA = 24π ≈ 75.40 u².',
    visualType: 'cone'
  },
  {
    id: 'sphere',
    category: '3d',
    name: 'Sphere',
    formula: 'V = (4/3)πr³   |   SA = 4πr²',
    variables: [{ symbol: 'r', name: 'Radius', defaultValue: 3 }],
    example: 'For r = 3: V = 36π ≈ 113.10 u³, SA = 36π ≈ 113.10 u².',
    visualType: 'sphere'
  },
  {
    id: 'hemisphere',
    category: '3d',
    name: 'Hemisphere',
    formula: 'V = (2/3)πr³   |   CSA = 2πr²   |   TSA = 3πr²',
    variables: [{ symbol: 'r', name: 'Radius', defaultValue: 3 }],
    example: 'For r = 3: V = 18π ≈ 56.55 u³, CSA = 18π, TSA = 27π ≈ 84.82 u².',
    visualType: 'hemisphere'
  },
  {
    id: 'frustum',
    category: '3d',
    name: 'Frustum of a Cone',
    formula: 'V = (1/3)πh(r₁² + r₁r₂ + r₂²)   |   CSA = π(r₁ + r₂)l',
    variables: [
      { symbol: 'r1', name: 'Bottom radius (r₁)', defaultValue: 5 },
      { symbol: 'r2', name: 'Top radius (r₂)', defaultValue: 2 },
      { symbol: 'h', name: 'Height', defaultValue: 4 }
    ],
    example: 'For r₁ = 5, r₂ = 2, h = 4: l = 5, V ≈ 163.36 u³, CSA = 35π ≈ 109.96 u².',
    visualType: 'frustum'
  },

  // C. ADDITIONAL GEOMETRY
  {
    id: 'pythagoras',
    category: 'additional',
    name: 'Pythagoras Theorem',
    formula: 'c² = a² + b²   |   c = √(a² + b²)',
    variables: [
      { symbol: 'a', name: 'Leg a', defaultValue: 3 },
      { symbol: 'b', name: 'Leg b', defaultValue: 4 }
    ],
    example: 'For a = 3, b = 4: c = √(9 + 16) = √25 = 5.',
    visualType: 'pythagoras'
  },
  {
    id: 'distance-formula',
    category: 'additional',
    name: 'Distance Formula',
    formula: 'd = √((x₂ - x₁)² + (y₂ - y₁)²)',
    variables: [
      { symbol: 'x1', name: 'x₁', defaultValue: 1 },
      { symbol: 'y1', name: 'y₁', defaultValue: 2 },
      { symbol: 'x2', name: 'x₂', defaultValue: 5 },
      { symbol: 'y2', name: 'y₂', defaultValue: 6 }
    ],
    example: 'Between (1, 2) and (5, 6): d = √(16 + 16) = √32 ≈ 5.66.',
    visualType: 'coordinate'
  },
  {
    id: 'section-formula',
    category: 'additional',
    name: 'Section Formula (Internal)',
    formula: 'P(x, y) = ( (mx₂ + nx₁)/(m + n), (my₂ + ny₁)/(m + n) )',
    variables: [
      { symbol: 'x1', name: 'x₁', defaultValue: 2 },
      { symbol: 'y1', name: 'y₁', defaultValue: 3 },
      { symbol: 'x2', name: 'x₂', defaultValue: 8 },
      { symbol: 'y2', name: 'y₂', defaultValue: 9 },
      { symbol: 'm', name: 'Ratio m', defaultValue: 1 },
      { symbol: 'n', name: 'Ratio n', defaultValue: 2 }
    ],
    example: 'Dividing (2, 3) to (8, 9) in ratio 1:2 gives P(4, 5).',
    visualType: 'coordinate'
  },
  {
    id: 'sector-area',
    category: 'additional',
    name: 'Area of a Sector',
    formula: 'Area = (θ / 360°) × πr²',
    variables: [
      { symbol: 'r', name: 'Radius', defaultValue: 6 },
      { symbol: 'theta', name: 'Central Angle θ (°)', defaultValue: 60 }
    ],
    example: 'For r = 6, θ = 60°: Area = (60/360) × 36π = 6π ≈ 18.85 u².',
    visualType: 'sector'
  },
  {
    id: 'arc-length',
    category: 'additional',
    name: 'Arc Length',
    formula: 'L = (θ / 360°) × 2πr',
    variables: [
      { symbol: 'r', name: 'Radius', defaultValue: 6 },
      { symbol: 'theta', name: 'Central Angle θ (°)', defaultValue: 90 }
    ],
    example: 'For r = 6, θ = 90°: L = (1/4) × 12π = 3π ≈ 9.42 u.',
    visualType: 'sector'
  }
];
