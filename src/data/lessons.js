export const LESSONS = [
  {
    id: 'lesson-cube',
    title: 'Understanding a Cube',
    shapeId: 'cube',
    dims: { a: 3 },
    color: '#00f0ff',
    level: 'Foundation',
    duration: '5 min',
    summary: 'Master faces, edges, vertices, volume, total surface area, 2D net unfolding, and AR placement of a cube.',
    steps: [
      {
        title: 'Introduce the Cube',
        body: 'A cube is a regular hexahedron—one of the five Platonic solids. Every face is an identical square, and every interior angle between adjacent faces is 90°.',
        highlight: 'solid',
        mathCallout: 'All 3 dimensions are equal: length = breadth = height = a'
      },
      {
        title: 'Explore Its Six Faces',
        body: 'Count the flat boundary surfaces: Top, Bottom, Front, Back, Left, and Right. That makes F = 6 congruent square faces.',
        highlight: 'faces',
        mathCallout: 'F = 6 faces, each with area a²'
      },
      {
        title: 'Highlight Its Twelve Edges',
        body: 'Edges are the line segments where two faces meet. A cube has 4 edges on the bottom square, 4 on the top square, and 4 vertical edges: E = 12.',
        highlight: 'edges',
        mathCallout: 'E = 12 equal edges of length a'
      },
      {
        title: 'Identify Its Eight Vertices',
        body: 'Vertices are the corner points where three edges intersect. A cube has 4 corners on the bottom and 4 on the top: V = 8. Notice Euler’s formula: V − E + F = 8 − 12 + 6 = 2.',
        highlight: 'vertices',
        mathCallout: 'V = 8 vertices | V − E + F = 2'
      },
      {
        title: 'Demonstrate Dimensions (a = 3)',
        body: 'Suppose each edge has length a = 3 units. Because all edges are equal, knowing just one edge length determines the entire solid.',
        highlight: 'dimensions',
        mathCallout: 'a = 3 units'
      },
      {
        title: 'Calculate Volume',
        body: 'Volume measures how much 3D space the cube encloses. Multiply length × width × height = a × a × a = a³.',
        highlight: 'solid',
        mathCallout: 'V = a³ = 3³ = 27 cubic units'
      },
      {
        title: 'Calculate Total Surface Area',
        body: 'Total Surface Area (TSA) is the sum of areas of all 6 square faces. Lateral Surface Area (LSA) counts only the 4 side walls (4a²).',
        highlight: 'faces',
        mathCallout: 'TSA = 6a² = 6 × 9 = 54 u²  |  LSA = 4a² = 36 u²'
      },
      {
        title: 'Explore Its 2D Net',
        body: 'Slice along 7 edges and flatten the 6 squares onto a table—you get a 2D cross-shaped net! Open the 3D Net Visualizer to animate this unfolding.',
        highlight: 'net',
        actionLink: '/nets?shape=cube',
        actionLabel: 'Open Cube in Net Visualizer'
      },
      {
        title: 'Place the Cube in AR',
        body: 'Bring this cube onto your real desk using the Augmented Reality Lab on a WebXR-capable device (or inspect it in the 3D Tabletop fallback).',
        highlight: 'ar',
        actionLink: '/ar-lab?shape=cube',
        actionLabel: 'Launch Cube in AR Lab'
      }
    ]
  },
  {
    id: 'lesson-cylinder',
    title: 'Understanding a Cylinder',
    shapeId: 'cylinder',
    dims: { r: 1.8, h: 3.6 },
    color: '#06b6d4',
    level: 'Intermediate',
    duration: '5 min',
    summary: 'Visualize circular bases, curved lateral surface unrolling, volume πr²h, and cross-sections of a cylinder.',
    steps: [
      {
        title: 'Introduce the Cylinder',
        body: 'A right circular cylinder consists of two parallel, congruent circular bases joined by a smooth curved lateral surface perpendicular to the bases.',
        highlight: 'solid',
        mathCallout: 'Defined by radius r and perpendicular height h'
      },
      {
        title: 'Analyze Surfaces & Edges',
        body: 'A cylinder has 3 surfaces (2 flat circular faces + 1 curved wall), 2 circular curved edges, and 0 sharp vertices.',
        highlight: 'edges',
        mathCallout: 'Faces: 2 flat + 1 curved | Edges: 2 | Vertices: 0'
      },
      {
        title: 'Calculate Base Area & Volume',
        body: 'Think of a cylinder as stacking circular disks of area πr² up to height h. Multiplying base area by height gives Volume = πr²h.',
        highlight: 'solid',
        mathCallout: 'V = πr²h  (for r = 1.8, h = 3.6 → V ≈ 36.64 u³)'
      },
      {
        title: 'Curved & Total Surface Area',
        body: 'Unrolling the curved wall creates a rectangle of width 2πr (circumference) and height h, so CSA = 2πrh. Adding both circular caps yields TSA = 2πr(r + h).',
        highlight: 'faces',
        mathCallout: 'CSA = 2πrh  |  TSA = 2πr(r + h)'
      },
      {
        title: 'Unfold & Slice in 3D',
        body: 'See the lateral rectangle unroll in the Net Visualizer or slice vertically/horizontally in the Cross-Section Explorer.',
        highlight: 'net',
        actionLink: '/nets?shape=cylinder',
        actionLabel: 'Open Cylinder Net'
      },
      {
        title: 'Place the Cylinder in AR',
        body: 'Project the cylinder into your physical environment using the AR Lab.',
        highlight: 'ar',
        actionLink: '/ar-lab?shape=cylinder',
        actionLabel: 'Launch Cylinder in AR Lab'
      }
    ]
  },
  {
    id: 'lesson-cone',
    title: 'Understanding a Cone',
    shapeId: 'cone',
    dims: { r: 2.0, h: 3.8 },
    color: '#818cf8',
    level: 'Intermediate',
    duration: '5 min',
    summary: 'Connect slant height via Pythagoras, curved surface πrl, and conic sections.',
    steps: [
      {
        title: 'Introduce the Cone',
        body: 'A right circular cone tapers smoothly from a flat circular base of radius r to a single point called the apex at vertical height h.',
        highlight: 'solid',
        mathCallout: '1 circular base + 1 curved surface + 1 apex vertex'
      },
      {
        title: 'Slant Height via Pythagoras',
        body: 'The radius r, vertical height h, and slant height l form a right-angled triangle inside the cone: l = √(r² + h²).',
        highlight: 'edges',
        mathCallout: 'l = √(r² + h²)'
      },
      {
        title: 'One-Third of a Cylinder',
        body: 'Exactly three cones of water fill a cylinder with the same radius and height. Therefore, Volume = (1/3)πr²h.',
        highlight: 'solid',
        mathCallout: 'V = (1/3)πr²h'
      },
      {
        title: 'Curved & Total Surface Area',
        body: 'Unfolding a cone’s curved surface produces a circular sector of radius l and arc length 2πr, giving CSA = πrl and TSA = πr(l + r).',
        highlight: 'faces',
        mathCallout: 'CSA = πrl  |  TSA = πr(l + r)'
      },
      {
        title: 'Explore Conic Sections & AR',
        body: 'Slice the cone at different angles in Cross-Section Explorer to see circles, ellipses, and triangles, or view it in AR.',
        highlight: 'ar',
        actionLink: '/cross-sections?shape=cone',
        actionLabel: 'Slice Cone in Cross-Section Lab'
      }
    ]
  },
  {
    id: 'lesson-sphere',
    title: 'Understanding a Sphere',
    shapeId: 'sphere',
    dims: { r: 2.2 },
    color: '#38bdf8',
    level: 'Foundation',
    duration: '4 min',
    summary: 'Discover symmetry in every direction, surface area 4πr², and volume (4/3)πr³.',
    steps: [
      {
        title: 'Perfect 3D Symmetry',
        body: 'A sphere is the set of all points in 3D space at a fixed distance r (radius) from a center point. Every plane through its center creates a Great Circle.',
        highlight: 'solid',
        mathCallout: '1 continuous curved surface, 0 edges, 0 vertices'
      },
      {
        title: 'Surface Area = 4 Great Circles',
        body: 'Archimedes proved that a sphere’s surface area equals the lateral area of its circumscribing cylinder: 4πr²—exactly 4 times the area of a circle of radius r.',
        highlight: 'faces',
        mathCallout: 'Surface Area = 4πr²'
      },
      {
        title: 'Volume of a Sphere',
        body: 'Integrating thin concentric shells or comparing to a double cone + cylinder yields V = (4/3)πr³.',
        highlight: 'solid',
        mathCallout: 'V = (4/3)πr³'
      },
      {
        title: 'Inspect Sphere in AR',
        body: 'Place a sphere in your room or transform a spinning semicircle into a sphere in the 2D-to-3D Transformation Lab.',
        highlight: 'ar',
        actionLink: '/transform?mode=semicircle-sphere',
        actionLabel: 'Revolve Semicircle to Sphere'
      }
    ]
  },
  {
    id: 'lesson-pyramid',
    title: 'Understanding a Square Pyramid',
    shapeId: 'square-pyramid',
    dims: { a: 3.2, h: 3.4 },
    color: '#f59e0b',
    level: 'Intermediate',
    duration: '5 min',
    summary: 'Study triangular lateral faces, face slant height, Euler’s formula, and pyramid volume.',
    steps: [
      {
        title: 'Introduce the Square Pyramid',
        body: 'A square pyramid has a square base (side a) and 4 congruent isosceles triangular faces meeting at the apex.',
        highlight: 'solid',
        mathCallout: 'Faces = 5  |  Edges = 8  |  Vertices = 5  (5 − 8 + 5 = 2)'
      },
      {
        title: 'Distinguish Height vs. Slant Height',
        body: 'Vertical height h drops straight to the base center. Face slant height l runs along a triangular face from the apex to a base edge midpoint: l = √(h² + (a/2)²).',
        highlight: 'edges',
        mathCallout: 'l = √(h² + (a/2)²)'
      },
      {
        title: 'Volume & Surface Area',
        body: 'Like a cone, a pyramid’s volume is one-third of its enclosing prism: V = (1/3)a²h. Its 4 triangular faces have total area 2al.',
        highlight: 'faces',
        mathCallout: 'V = (1/3)a²h  |  TSA = a² + 2al'
      },
      {
        title: 'Unfold the Pyramid Net',
        body: 'See the square base unfold its 4 triangular petals like a star in the 3D Net Visualizer.',
        highlight: 'net',
        actionLink: '/nets?shape=square-pyramid',
        actionLabel: 'Unfold Square Pyramid Net'
      }
    ]
  }
];
