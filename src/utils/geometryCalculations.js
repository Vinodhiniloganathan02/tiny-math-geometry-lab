export const PI = Math.PI;

export function roundVal(value, decimals = 2) {
  if (!Number.isFinite(value)) return 0;
  const factor = Math.pow(10, decimals);
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

export function formatNumber(value, decimals = 2) {
  if (!Number.isFinite(value)) return '—';
  return roundVal(value, decimals).toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals
  });
}

export function validatePositiveNumber(raw, label = 'Value') {
  if (raw === '' || raw === null || raw === undefined) {
    return { valid: false, error: `${label} is required.` };
  }
  const num = Number(raw);
  if (!Number.isFinite(num)) {
    return { valid: false, error: `${label} must be a valid number.` };
  }
  if (num <= 0) {
    return { valid: false, error: `${label} must be greater than 0.` };
  }
  if (num > 100000) {
    return { valid: false, error: `${label} must be ≤ 100,000.` };
  }
  return { valid: true, value: num };
}

/**
 * Computes exact mathematical properties and step-by-step derivations
 * for all 11 supported 3D solids.
 */
export function calculate3DShape(shapeId, dims) {
  const d = dims || {};
  switch (shapeId) {
    case 'cube': {
      const a = Number(d.a ?? 3);
      const volume = Math.pow(a, 3);
      const lsa = 4 * Math.pow(a, 2);
      const tsa = 6 * Math.pow(a, 2);
      const spaceDiagonal = a * Math.sqrt(3);
      return {
        metrics: {
          volume,
          lsa,
          tsa,
          spaceDiagonal
        },
        labels: [
          { key: 'volume', label: 'Volume', formula: 'a³', value: volume, unit: 'u³' },
          { key: 'tsa', label: 'Total Surface Area', formula: '6a²', value: tsa, unit: 'u²' },
          { key: 'lsa', label: 'Lateral Surface Area', formula: '4a²', value: lsa, unit: 'u²' },
          { key: 'spaceDiagonal', label: 'Space Diagonal', formula: 'a√3', value: spaceDiagonal, unit: 'u' }
        ],
        steps: [
          `Given side length a = ${formatNumber(a, 3)}`,
          `Volume = a³ = (${formatNumber(a, 3)})³ = ${formatNumber(volume, 4)} u³`,
          `Lateral Surface Area = 4a² = 4 × (${formatNumber(a, 3)})² = ${formatNumber(lsa, 4)} u²`,
          `Total Surface Area = 6a² = 6 × (${formatNumber(a, 3)})² = ${formatNumber(tsa, 4)} u²`,
          `Space Diagonal = a√3 = ${formatNumber(a, 3)} × 1.7321 = ${formatNumber(spaceDiagonal, 4)} u`
        ]
      };
    }

    case 'cuboid':
    case 'rectangular-prism': {
      const l = Number(d.l ?? 4);
      const b = Number(d.b ?? 2.6);
      const h = Number(d.h ?? 2.2);
      const volume = l * b * h;
      const lsa = 2 * h * (l + b);
      const tsa = 2 * (l * b + b * h + h * l);
      const spaceDiagonal = Math.sqrt(l * l + b * b + h * h);
      return {
        metrics: { volume, lsa, tsa, spaceDiagonal },
        labels: [
          { key: 'volume', label: 'Volume', formula: 'l × b × h', value: volume, unit: 'u³' },
          { key: 'tsa', label: 'Total Surface Area', formula: '2(lb + bh + hl)', value: tsa, unit: 'u²' },
          { key: 'lsa', label: 'Lateral Surface Area', formula: '2h(l + b)', value: lsa, unit: 'u²' },
          { key: 'spaceDiagonal', label: 'Space Diagonal', formula: '√(l² + b² + h²)', value: spaceDiagonal, unit: 'u' }
        ],
        steps: [
          `Given l = ${formatNumber(l, 3)}, b = ${formatNumber(b, 3)}, h = ${formatNumber(h, 3)}`,
          `Volume = l × b × h = ${formatNumber(l, 3)} × ${formatNumber(b, 3)} × ${formatNumber(h, 3)} = ${formatNumber(volume, 4)} u³`,
          `Lateral Surface Area = 2h(l + b) = 2 × ${formatNumber(h, 3)} × (${formatNumber(l, 3)} + ${formatNumber(b, 3)}) = ${formatNumber(lsa, 4)} u²`,
          `Total Surface Area = 2(lb + bh + hl) = 2(${formatNumber(l * b, 3)} + ${formatNumber(b * h, 3)} + ${formatNumber(h * l, 3)}) = ${formatNumber(tsa, 4)} u²`,
          `Space Diagonal = √(l² + b² + h²) = ${formatNumber(spaceDiagonal, 4)} u`
        ]
      };
    }

    case 'sphere': {
      const r = Number(d.r ?? 2.2);
      const volume = (4 / 3) * PI * Math.pow(r, 3);
      const tsa = 4 * PI * Math.pow(r, 2);
      const circumference = 2 * PI * r;
      return {
        metrics: { volume, tsa, circumference },
        labels: [
          { key: 'volume', label: 'Volume', formula: '(4/3)πr³', value: volume, unit: 'u³' },
          { key: 'tsa', label: 'Surface Area', formula: '4πr²', value: tsa, unit: 'u²' },
          { key: 'circumference', label: 'Great Circle Circumference', formula: '2πr', value: circumference, unit: 'u' }
        ],
        steps: [
          `Given radius r = ${formatNumber(r, 3)}`,
          `Volume = (4/3)πr³ = (4/3) × π × (${formatNumber(r, 3)})³ = ${formatNumber(volume, 4)} u³`,
          `Surface Area = 4πr² = 4 × π × (${formatNumber(r, 3)})² = ${formatNumber(tsa, 4)} u²`,
          `Great Circle Circumference = 2πr = ${formatNumber(circumference, 4)} u`
        ]
      };
    }

    case 'hemisphere': {
      const r = Number(d.r ?? 2.4);
      const volume = (2 / 3) * PI * Math.pow(r, 3);
      const csa = 2 * PI * Math.pow(r, 2);
      const tsa = 3 * PI * Math.pow(r, 2);
      const baseArea = PI * Math.pow(r, 2);
      return {
        metrics: { volume, csa, tsa, baseArea },
        labels: [
          { key: 'volume', label: 'Volume', formula: '(2/3)πr³', value: volume, unit: 'u³' },
          { key: 'csa', label: 'Curved Surface Area', formula: '2πr²', value: csa, unit: 'u²' },
          { key: 'tsa', label: 'Total Surface Area', formula: '3πr²', value: tsa, unit: 'u²' },
          { key: 'baseArea', label: 'Circular Base Area', formula: 'πr²', value: baseArea, unit: 'u²' }
        ],
        steps: [
          `Given radius r = ${formatNumber(r, 3)}`,
          `Volume = (2/3)πr³ = (2/3) × π × (${formatNumber(r, 3)})³ = ${formatNumber(volume, 4)} u³`,
          `Curved Surface Area = 2πr² = 2 × π × (${formatNumber(r, 3)})² = ${formatNumber(csa, 4)} u²`,
          `Total Surface Area = CSA + Base Area = 2πr² + πr² = 3πr² = ${formatNumber(tsa, 4)} u²`
        ]
      };
    }

    case 'cylinder': {
      const r = Number(d.r ?? 1.8);
      const h = Number(d.h ?? 3.6);
      const volume = PI * r * r * h;
      const csa = 2 * PI * r * h;
      const tsa = 2 * PI * r * (r + h);
      return {
        metrics: { volume, csa, tsa },
        labels: [
          { key: 'volume', label: 'Volume', formula: 'πr²h', value: volume, unit: 'u³' },
          { key: 'csa', label: 'Curved Surface Area', formula: '2πrh', value: csa, unit: 'u²' },
          { key: 'tsa', label: 'Total Surface Area', formula: '2πr(r + h)', value: tsa, unit: 'u²' }
        ],
        steps: [
          `Given radius r = ${formatNumber(r, 3)}, height h = ${formatNumber(h, 3)}`,
          `Volume = πr²h = π × (${formatNumber(r, 3)})² × ${formatNumber(h, 3)} = ${formatNumber(volume, 4)} u³`,
          `Curved Surface Area = 2πrh = 2 × π × ${formatNumber(r, 3)} × ${formatNumber(h, 3)} = ${formatNumber(csa, 4)} u²`,
          `Total Surface Area = 2πr(r + h) = 2 × π × ${formatNumber(r, 3)} × (${formatNumber(r + h, 3)}) = ${formatNumber(tsa, 4)} u²`
        ]
      };
    }

    case 'cone': {
      const r = Number(d.r ?? 2.0);
      const h = Number(d.h ?? 3.8);
      const l = Math.sqrt(r * r + h * h);
      const volume = (1 / 3) * PI * r * r * h;
      const csa = PI * r * l;
      const tsa = PI * r * (l + r);
      return {
        metrics: { volume, csa, tsa, slantHeight: l },
        labels: [
          { key: 'volume', label: 'Volume', formula: '(1/3)πr²h', value: volume, unit: 'u³' },
          { key: 'csa', label: 'Curved Surface Area', formula: 'πrl', value: csa, unit: 'u²' },
          { key: 'tsa', label: 'Total Surface Area', formula: 'πr(l + r)', value: tsa, unit: 'u²' },
          { key: 'slantHeight', label: 'Slant Height (l)', formula: '√(r² + h²)', value: l, unit: 'u' }
        ],
        steps: [
          `Given radius r = ${formatNumber(r, 3)}, height h = ${formatNumber(h, 3)}`,
          `Slant Height l = √(r² + h²) = √(${formatNumber(r * r, 3)} + ${formatNumber(h * h, 3)}) = ${formatNumber(l, 4)} u`,
          `Volume = (1/3)πr²h = (1/3) × π × (${formatNumber(r, 3)})² × ${formatNumber(h, 3)} = ${formatNumber(volume, 4)} u³`,
          `Curved Surface Area = πrl = π × ${formatNumber(r, 3)} × ${formatNumber(l, 4)} = ${formatNumber(csa, 4)} u²`,
          `Total Surface Area = πr(l + r) = ${formatNumber(tsa, 4)} u²`
        ]
      };
    }

    case 'frustum': {
      const r1 = Number(d.r1 ?? 2.4);
      const r2 = Number(d.r2 ?? 1.2);
      const h = Number(d.h ?? 3.0);
      const slantHeight = Math.sqrt(Math.pow(r1 - r2, 2) + h * h);
      const volume = (1 / 3) * PI * h * (r1 * r1 + r1 * r2 + r2 * r2);
      const csa = PI * (r1 + r2) * slantHeight;
      const tsa = csa + PI * r1 * r1 + PI * r2 * r2;
      return {
        metrics: { volume, csa, tsa, slantHeight },
        labels: [
          { key: 'volume', label: 'Volume', formula: '(1/3)πh(r₁² + r₁r₂ + r₂²)', value: volume, unit: 'u³' },
          { key: 'csa', label: 'Curved Surface Area', formula: 'π(r₁ + r₂)l', value: csa, unit: 'u²' },
          { key: 'tsa', label: 'Total Surface Area', formula: 'π(r₁ + r₂)l + πr₁² + πr₂²', value: tsa, unit: 'u²' },
          { key: 'slantHeight', label: 'Slant Height (l)', formula: '√((r₁ - r₂)² + h²)', value: slantHeight, unit: 'u' }
        ],
        steps: [
          `Given bottom radius r₁ = ${formatNumber(r1, 3)}, top radius r₂ = ${formatNumber(r2, 3)}, height h = ${formatNumber(h, 3)}`,
          `Slant Height l = √((r₁ - r₂)² + h²) = √(${formatNumber(Math.pow(r1 - r2, 2), 3)} + ${formatNumber(h * h, 3)}) = ${formatNumber(slantHeight, 4)} u`,
          `Volume = (1/3)πh(r₁² + r₁r₂ + r₂²) = ${formatNumber(volume, 4)} u³`,
          `Curved Surface Area = π(r₁ + r₂)l = ${formatNumber(csa, 4)} u²`,
          `Total Surface Area = CSA + πr₁² + πr₂² = ${formatNumber(tsa, 4)} u²`
        ]
      };
    }

    case 'square-pyramid': {
      const a = Number(d.a ?? 3.2);
      const h = Number(d.h ?? 3.4);
      const slantHeight = Math.sqrt(h * h + Math.pow(a / 2, 2));
      const baseArea = a * a;
      const volume = (1 / 3) * baseArea * h;
      const lsa = 2 * a * slantHeight;
      const tsa = baseArea + lsa;
      return {
        metrics: { volume, lsa, tsa, slantHeight },
        labels: [
          { key: 'volume', label: 'Volume', formula: '(1/3)a²h', value: volume, unit: 'u³' },
          { key: 'lsa', label: 'Lateral Surface Area', formula: '2al', value: lsa, unit: 'u²' },
          { key: 'tsa', label: 'Total Surface Area', formula: 'a² + 2al', value: tsa, unit: 'u²' },
          { key: 'slantHeight', label: 'Face Slant Height (l)', formula: '√(h² + (a/2)²)', value: slantHeight, unit: 'u' }
        ],
        steps: [
          `Given base side a = ${formatNumber(a, 3)}, height h = ${formatNumber(h, 3)}`,
          `Face Slant Height l = √(h² + (a/2)²) = ${formatNumber(slantHeight, 4)} u`,
          `Volume = (1/3)a²h = (1/3) × ${formatNumber(baseArea, 3)} × ${formatNumber(h, 3)} = ${formatNumber(volume, 4)} u³`,
          `Lateral Surface Area = 4 × (½ a l) = 2al = ${formatNumber(lsa, 4)} u²`,
          `Total Surface Area = a² + 2al = ${formatNumber(tsa, 4)} u²`
        ]
      };
    }

    case 'triangular-pyramid': {
      const a = Number(d.a ?? 3.4);
      const h = Number(d.h ?? 3.0);
      const baseArea = (Math.sqrt(3) / 4) * a * a;
      const inradius = a / (2 * Math.sqrt(3));
      const slantHeight = Math.sqrt(h * h + inradius * inradius);
      const volume = (1 / 3) * baseArea * h;
      const lsa = 1.5 * a * slantHeight;
      const tsa = baseArea + lsa;
      return {
        metrics: { volume, lsa, tsa, slantHeight },
        labels: [
          { key: 'volume', label: 'Volume', formula: '(1/3) × (√3/4)a² × h', value: volume, unit: 'u³' },
          { key: 'lsa', label: 'Lateral Surface Area', formula: '(3/2)al', value: lsa, unit: 'u²' },
          { key: 'tsa', label: 'Total Surface Area', formula: '(√3/4)a² + (3/2)al', value: tsa, unit: 'u²' },
          { key: 'slantHeight', label: 'Face Slant Height (l)', formula: '√(h² + (a/(2√3))²)', value: slantHeight, unit: 'u' }
        ],
        steps: [
          `Given equilateral base side a = ${formatNumber(a, 3)}, height h = ${formatNumber(h, 3)}`,
          `Base Area B = (√3/4)a² = ${formatNumber(baseArea, 4)} u²`,
          `Base Inradius r_in = a/(2√3) = ${formatNumber(inradius, 4)} u`,
          `Face Slant Height l = √(h² + r_in²) = ${formatNumber(slantHeight, 4)} u`,
          `Volume = (1/3)Bh = ${formatNumber(volume, 4)} u³`,
          `Total Surface Area = B + 3 × (½ a l) = ${formatNumber(tsa, 4)} u²`
        ]
      };
    }

    case 'triangular-prism': {
      const a = Number(d.a ?? 2.8);
      const h = Number(d.h ?? 3.8);
      const baseArea = (Math.sqrt(3) / 4) * a * a;
      const volume = baseArea * h;
      const lsa = 3 * a * h;
      const tsa = 2 * baseArea + lsa;
      return {
        metrics: { volume, lsa, tsa, baseArea },
        labels: [
          { key: 'volume', label: 'Volume', formula: '(√3/4)a²h', value: volume, unit: 'u³' },
          { key: 'lsa', label: 'Lateral Surface Area', formula: '3ah', value: lsa, unit: 'u²' },
          { key: 'tsa', label: 'Total Surface Area', formula: '(√3/2)a² + 3ah', value: tsa, unit: 'u²' },
          { key: 'baseArea', label: 'Triangular Base Area', formula: '(√3/4)a²', value: baseArea, unit: 'u²' }
        ],
        steps: [
          `Given equilateral triangle side a = ${formatNumber(a, 3)}, prism length h = ${formatNumber(h, 3)}`,
          `Base Area B = (√3/4)a² = ${formatNumber(baseArea, 4)} u²`,
          `Volume = B × h = ${formatNumber(volume, 4)} u³`,
          `Lateral Surface Area = 3ah = 3 × ${formatNumber(a, 3)} × ${formatNumber(h, 3)} = ${formatNumber(lsa, 4)} u²`,
          `Total Surface Area = 2B + 3ah = ${formatNumber(tsa, 4)} u²`
        ]
      };
    }

    default:
      return { metrics: {}, labels: [], steps: [] };
  }
}

/**
 * 2D & Coordinate Geometry formula evaluator for Formula Lab
 */
export function calculateFormula(formulaId, inputs) {
  const v = inputs || {};
  switch (formulaId) {
    case 'square': {
      const a = Number(v.a ?? 5);
      return {
        primary: { label: 'Area', value: a * a, unit: 'u²' },
        secondary: [
          { label: 'Perimeter', value: 4 * a, unit: 'u' },
          { label: 'Diagonal', value: a * Math.SQRT2, unit: 'u' }
        ],
        steps: [
          `Area = a² = ${a}² = ${formatNumber(a * a, 4)} u²`,
          `Perimeter = 4a = 4 × ${a} = ${formatNumber(4 * a, 4)} u`,
          `Diagonal = a√2 = ${formatNumber(a * Math.SQRT2, 4)} u`
        ]
      };
    }
    case 'rectangle': {
      const l = Number(v.l ?? 8);
      const b = Number(v.b ?? 4);
      return {
        primary: { label: 'Area', value: l * b, unit: 'u²' },
        secondary: [
          { label: 'Perimeter', value: 2 * (l + b), unit: 'u' },
          { label: 'Diagonal', value: Math.hypot(l, b), unit: 'u' }
        ],
        steps: [
          `Area = l × b = ${l} × ${b} = ${formatNumber(l * b, 4)} u²`,
          `Perimeter = 2(l + b) = 2(${l} + ${b}) = ${formatNumber(2 * (l + b), 4)} u`,
          `Diagonal = √(l² + b²) = ${formatNumber(Math.hypot(l, b), 4)} u`
        ]
      };
    }
    case 'triangle': {
      const b = Number(v.b ?? 6);
      const h = Number(v.h ?? 4);
      return {
        primary: { label: 'Area', value: 0.5 * b * h, unit: 'u²' },
        secondary: [],
        steps: [`Area = ½ × base × height = 0.5 × ${b} × ${h} = ${formatNumber(0.5 * b * h, 4)} u²`]
      };
    }
    case 'equilateral-triangle': {
      const a = Number(v.a ?? 6);
      const area = (Math.sqrt(3) / 4) * a * a;
      const height = (Math.sqrt(3) / 2) * a;
      return {
        primary: { label: 'Area', value: area, unit: 'u²' },
        secondary: [
          { label: 'Perimeter', value: 3 * a, unit: 'u' },
          { label: 'Altitude', value: height, unit: 'u' }
        ],
        steps: [
          `Area = (√3 / 4)a² = ${formatNumber(area, 4)} u²`,
          `Perimeter = 3a = ${formatNumber(3 * a, 4)} u`,
          `Altitude h = (√3 / 2)a = ${formatNumber(height, 4)} u`
        ]
      };
    }
    case 'parallelogram': {
      const b = Number(v.b ?? 7);
      const h = Number(v.h ?? 4);
      const s = Number(v.s ?? 5);
      return {
        primary: { label: 'Area', value: b * h, unit: 'u²' },
        secondary: [{ label: 'Perimeter', value: 2 * (b + s), unit: 'u' }],
        steps: [
          `Area = b × h = ${b} × ${h} = ${formatNumber(b * h, 4)} u²`,
          `Perimeter = 2(b + s) = 2(${b} + ${s}) = ${formatNumber(2 * (b + s), 4)} u`
        ]
      };
    }
    case 'rhombus': {
      const d1 = Number(v.d1 ?? 8);
      const d2 = Number(v.d2 ?? 6);
      const side = Math.hypot(d1 / 2, d2 / 2);
      return {
        primary: { label: 'Area', value: 0.5 * d1 * d2, unit: 'u²' },
        secondary: [
          { label: 'Side Length', value: side, unit: 'u' },
          { label: 'Perimeter', value: 4 * side, unit: 'u' }
        ],
        steps: [
          `Area = ½ × d₁ × d₂ = 0.5 × ${d1} × ${d2} = ${formatNumber(0.5 * d1 * d2, 4)} u²`,
          `Side = √((d₁/2)² + (d₂/2)²) = ${formatNumber(side, 4)} u`,
          `Perimeter = 4 × Side = ${formatNumber(4 * side, 4)} u`
        ]
      };
    }
    case 'trapezium': {
      const a = Number(v.a ?? 5);
      const b = Number(v.b ?? 9);
      const h = Number(v.h ?? 4);
      const area = 0.5 * (a + b) * h;
      return {
        primary: { label: 'Area', value: area, unit: 'u²' },
        secondary: [{ label: 'Midsegment', value: 0.5 * (a + b), unit: 'u' }],
        steps: [
          `Area = ½(a + b)h = 0.5 × (${a} + ${b}) × ${h} = ${formatNumber(area, 4)} u²`
        ]
      };
    }
    case 'circle': {
      const r = Number(v.r ?? 5);
      return {
        primary: { label: 'Area', value: PI * r * r, unit: 'u²' },
        secondary: [
          { label: 'Circumference', value: 2 * PI * r, unit: 'u' },
          { label: 'Diameter', value: 2 * r, unit: 'u' }
        ],
        steps: [
          `Area = πr² = π × ${r}² = ${formatNumber(PI * r * r, 4)} u²`,
          `Circumference = 2πr = 2 × π × ${r} = ${formatNumber(2 * PI * r, 4)} u`
        ]
      };
    }
    case 'semicircle': {
      const r = Number(v.r ?? 5);
      const area = 0.5 * PI * r * r;
      const perimeter = PI * r + 2 * r;
      return {
        primary: { label: 'Area', value: area, unit: 'u²' },
        secondary: [{ label: 'Perimeter', value: perimeter, unit: 'u' }],
        steps: [
          `Area = ½πr² = 0.5 × π × ${r}² = ${formatNumber(area, 4)} u²`,
          `Perimeter = πr + 2r = ${formatNumber(PI * r, 4)} + ${2 * r} = ${formatNumber(perimeter, 4)} u`
        ]
      };
    }
    case 'pythagoras': {
      const a = Number(v.a ?? 3);
      const b = Number(v.b ?? 4);
      const c = Math.hypot(a, b);
      return {
        primary: { label: 'Hypotenuse (c)', value: c, unit: 'u' },
        secondary: [{ label: 'c²', value: a * a + b * b, unit: 'u²' }],
        steps: [
          `c² = a² + b² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${formatNumber(a * a + b * b, 4)}`,
          `c = √(${formatNumber(a * a + b * b, 4)}) = ${formatNumber(c, 4)} u`
        ]
      };
    }
    case 'distance-formula': {
      const x1 = Number(v.x1 ?? 1);
      const y1 = Number(v.y1 ?? 2);
      const x2 = Number(v.x2 ?? 5);
      const y2 = Number(v.y2 ?? 6);
      const dist = Math.hypot(x2 - x1, y2 - y1);
      return {
        primary: { label: 'Distance (d)', value: dist, unit: 'u' },
        secondary: [
          { label: 'Δx', value: x2 - x1, unit: 'u' },
          { label: 'Δy', value: y2 - y1, unit: 'u' }
        ],
        steps: [
          `d = √((x₂ - x₁)² + (y₂ - y₁)²)`,
          `d = √((${x2} - ${x1})² + (${y2} - ${y1})²) = √(${Math.pow(x2 - x1, 2)} + ${Math.pow(y2 - y1, 2)}) = ${formatNumber(dist, 4)} u`
        ]
      };
    }
    case 'section-formula': {
      const x1 = Number(v.x1 ?? 2);
      const y1 = Number(v.y1 ?? 3);
      const x2 = Number(v.x2 ?? 8);
      const y2 = Number(v.y2 ?? 9);
      const m = Number(v.m ?? 1);
      const n = Number(v.n ?? 2);
      const denom = m + n || 1;
      const px = (m * x2 + n * x1) / denom;
      const py = (m * y2 + n * y1) / denom;
      return {
        primary: { label: 'Point P(x, y)', valueText: `(${formatNumber(px, 2)}, ${formatNumber(py, 2)})` },
        secondary: [
          { label: 'x-coordinate', value: px, unit: '' },
          { label: 'y-coordinate', value: py, unit: '' }
        ],
        steps: [
          `x = (m·x₂ + n·x₁)/(m + n) = (${m}·${x2} + ${n}·${x1})/(${m} + ${n}) = ${formatNumber(px, 4)}`,
          `y = (m·y₂ + n·y₁)/(m + n) = (${m}·${y2} + ${n}·${y1})/(${m} + ${n}) = ${formatNumber(py, 4)}`
        ]
      };
    }
    case 'sector-area': {
      const r = Number(v.r ?? 6);
      const theta = Number(v.theta ?? 60);
      const area = (theta / 360) * PI * r * r;
      const arc = (theta / 360) * 2 * PI * r;
      return {
        primary: { label: 'Sector Area', value: area, unit: 'u²' },
        secondary: [{ label: 'Arc Length', value: arc, unit: 'u' }],
        steps: [
          `Area = (θ / 360°) × πr² = (${theta} / 360) × π × ${r}² = ${formatNumber(area, 4)} u²`
        ]
      };
    }
    case 'arc-length': {
      const r = Number(v.r ?? 6);
      const theta = Number(v.theta ?? 90);
      const arc = (theta / 360) * 2 * PI * r;
      return {
        primary: { label: 'Arc Length', value: arc, unit: 'u' },
        secondary: [{ label: 'Radians (θ)', value: (theta * PI) / 180, unit: 'rad' }],
        steps: [
          `Arc Length = (θ / 360°) × 2πr = (${theta} / 360) × 2 × π × ${r} = ${formatNumber(arc, 4)} u`
        ]
      };
    }
    default: {
      // Delegate 3D formula cards to calculate3DShape
      const res3d = calculate3DShape(formulaId, inputs);
      if (res3d.labels.length > 0) {
        return {
          primary: {
            label: res3d.labels[0].label,
            value: res3d.labels[0].value,
            unit: res3d.labels[0].unit
          },
          secondary: res3d.labels.slice(1).map((l) => ({
            label: l.label,
            value: l.value,
            unit: l.unit
          })),
          steps: res3d.steps
        };
      }
      return { primary: { label: 'Result', value: 0, unit: '' }, secondary: [], steps: [] };
    }
  }
}
