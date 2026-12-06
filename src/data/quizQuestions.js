export const QUIZ_QUESTIONS = [
  // EASY
  {
    id: 'q1',
    level: 'easy',
    topic: '3D Properties',
    question: 'How many edges does a cube have?',
    options: ['6', '8', '12', '10'],
    correctIndex: 2,
    explanation: 'A cube has 6 square faces, 8 vertices, and 12 equal edges (Euler: V − E + F = 8 − 12 + 6 = 2).'
  },
  {
    id: 'q2',
    level: 'easy',
    topic: 'Area & Perimeter',
    question: 'What is the area of a square whose side length is 7 cm?',
    options: ['28 cm²', '49 cm²', '14 cm²', '21 cm²'],
    correctIndex: 1,
    explanation: 'Area of a square = a² = 7² = 49 cm².'
  },
  {
    id: 'q3',
    level: 'easy',
    topic: '2D Shapes',
    question: 'What is the sum of interior angles of any triangle?',
    options: ['90°', '270°', '180°', '360°'],
    correctIndex: 2,
    explanation: 'In Euclidean geometry, the three interior angles of every triangle always sum to 180°.'
  },
  {
    id: 'q4',
    level: 'easy',
    topic: 'Formulas',
    question: 'Which formula gives the circumference of a circle with radius r?',
    options: ['πr²', '2πr', '4πr²', '(4/3)πr³'],
    correctIndex: 1,
    explanation: 'Circumference = 2πr (or πd), whereas πr² is the area of the circle.'
  },
  {
    id: 'q5',
    level: 'easy',
    topic: '3D Properties',
    question: 'Which 3D solid has 1 circular flat face, 1 curved surface, and 1 apex vertex?',
    options: ['Cylinder', 'Sphere', 'Cone', 'Hemisphere'],
    correctIndex: 2,
    explanation: 'A cone has a circular base, one curved lateral surface, one curved edge, and a single apex vertex.'
  },
  {
    id: 'q6',
    level: 'easy',
    topic: 'Volume',
    question: 'What is the volume of a cuboid with l = 5 cm, b = 3 cm, and h = 2 cm?',
    options: ['10 cm³', '30 cm³', '62 cm³', '15 cm³'],
    correctIndex: 1,
    explanation: 'Volume of a cuboid = l × b × h = 5 × 3 × 2 = 30 cm³.'
  },

  // MEDIUM
  {
    id: 'q7',
    level: 'medium',
    topic: 'Surface Area',
    question: 'A hemisphere has radius r = 7 cm. What is its TOTAL surface area in terms of π?',
    options: ['98π cm²', '147π cm²', '49π cm²', '196π cm²'],
    correctIndex: 1,
    explanation: 'Total surface area of a solid hemisphere = 2πr² (dome) + πr² (base) = 3πr² = 3 × π × 49 = 147π cm².'
  },
  {
    id: 'q8',
    level: 'medium',
    topic: 'Cross-Sections',
    question: 'If a plane slices a cylinder parallel to its axis (perpendicular to its circular bases), what 2D cross-section is formed?',
    options: ['Circle', 'Triangle', 'Rectangle', 'Pentagon'],
    correctIndex: 2,
    explanation: 'A vertical cut parallel to the cylinder’s axis intersects both parallel bases and the vertical walls along straight segments, producing a rectangle.'
  },
  {
    id: 'q9',
    level: 'medium',
    topic: 'Pythagoras & Cones',
    question: 'A right circular cone has radius r = 6 cm and height h = 8 cm. What is its slant height l?',
    options: ['14 cm', '10 cm', '12 cm', '48 cm'],
    correctIndex: 1,
    explanation: 'Slant height l = √(r² + h²) = √(6² + 8²) = √(36 + 64) = √100 = 10 cm.'
  },
  {
    id: 'q10',
    level: 'medium',
    topic: 'Area & Perimeter',
    question: 'What is the area of a rhombus whose diagonals measure 10 cm and 14 cm?',
    options: ['140 cm²', '70 cm²', '48 cm²', '35 cm²'],
    correctIndex: 1,
    explanation: 'Area of a rhombus = ½ × d₁ × d₂ = ½ × 10 × 14 = 70 cm².'
  },
  {
    id: 'q11',
    level: 'medium',
    topic: '3D Nets',
    question: 'When a cylinder is unfolded into a 2D net, what shape does its curved lateral surface become?',
    options: ['A triangle', 'A sector of a circle', 'A rectangle of width 2πr and height h', 'A trapezium'],
    correctIndex: 2,
    explanation: 'Unrolling the lateral wall of a cylinder forms a rectangle whose width equals the base circumference (2πr) and height equals h.'
  },
  {
    id: 'q12',
    level: 'medium',
    topic: 'Volume',
    question: 'How does the volume of a cone compare to a cylinder with the exact same radius and height?',
    options: ['It is half the cylinder’s volume', 'It is one-third the cylinder’s volume', 'It is one-fourth the cylinder’s volume', 'They are equal'],
    correctIndex: 1,
    explanation: 'V_cone = (1/3)πr²h, which is exactly 1/3 of V_cylinder = πr²h.'
  },

  // DIFFICULT
  {
    id: 'q13',
    level: 'difficult',
    topic: 'Cross-Sections',
    question: 'What is the maximum number of sides a planar cross-section of a cube can have?',
    options: ['4 (Square)', '5 (Pentagon)', '6 (Hexagon)', '8 (Octagon)'],
    correctIndex: 2,
    explanation: 'A cube has 6 faces. A plane can intersect at most 6 faces (e.g., passing through the midpoints of 6 edges perpendicular to a space diagonal), forming a regular hexagon.'
  },
  {
    id: 'q14',
    level: 'difficult',
    topic: 'Frustum',
    question: 'A frustum has bottom radius r₁ = 5 cm, top radius r₂ = 2 cm, and height h = 4 cm. What is its curved surface area?',
    options: ['28π cm²', '35π cm²', '40π cm²', '21π cm²'],
    correctIndex: 1,
    explanation: 'Slant height l = √((5 − 2)² + 4²) = √(9 + 16) = 5 cm. CSA = π(r₁ + r₂)l = π(5 + 2)(5) = 35π cm².'
  },
  {
    id: 'q15',
    level: 'difficult',
    topic: 'Sphere Scaling',
    question: 'If the radius of a sphere is doubled, by what factor does its volume increase?',
    options: ['2×', '4×', '6×', '8×'],
    correctIndex: 3,
    explanation: 'Because V = (4/3)πr³, replacing r with 2r multiplies volume by 2³ = 8.'
  },
  {
    id: 'q16',
    level: 'difficult',
    topic: 'Coordinate Geometry',
    question: 'What is the distance between points A(−2, 1) and B(4, 9)?',
    options: ['10', '14', '8', '√52'],
    correctIndex: 0,
    explanation: 'd = √((4 − (−2))² + (9 − 1)²) = √(6² + 8²) = √(36 + 64) = √100 = 10.'
  },
  {
    id: 'q17',
    level: 'difficult',
    topic: 'Sectors & Cones',
    question: 'A circular sector of radius 10 cm and central angle 180° is rolled into a cone. What is the radius of the resulting cone’s base?',
    options: ['10 cm', '5 cm', '2.5 cm', '5π cm'],
    correctIndex: 1,
    explanation: 'The arc length of the sector becomes the cone’s base circumference: (180°/360°) × 2π(10) = 10π. Setting 2πr_cone = 10π gives r_cone = 5 cm.'
  },
  {
    id: 'q18',
    level: 'difficult',
    topic: 'Polyhedra',
    question: 'A square pyramid has base side a = 6 cm and vertical height h = 4 cm. What is its Total Surface Area?',
    options: ['96 cm²', '84 cm²', '72 cm²', '108 cm²'],
    correctIndex: 0,
    explanation: 'Face slant height l = √(4² + (6/2)²) = √(16 + 9) = 5 cm. Base area = 36 cm². Lateral area = 4 × (½ × 6 × 5) = 60 cm². TSA = 36 + 60 = 96 cm².'
  }
];
