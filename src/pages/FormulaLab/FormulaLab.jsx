import React, { useState } from 'react';
import { FORMULA_CATEGORIES, FORMULAS_DATA } from '../../data/formulas';
import { calculateFormula, formatNumber } from '../../utils/geometryCalculations';

function FormulaDiagram({ visualType, values }) {
  const stroke = '#00f0ff';
  const fill = 'rgba(0, 240, 255, 0.14)';

  return (
    <svg
      viewBox="0 0 260 170"
      style={{
        width: '100%',
        height: 170,
        borderRadius: 12,
        background: 'rgba(4, 9, 24, 0.85)',
        border: '1px solid rgba(0, 240, 255, 0.2)'
      }}
    >
      {visualType === 'square' && (
        <>
          <rect x="80" y="35" width="100" height="100" fill={fill} stroke={stroke} strokeWidth="2.5" />
          <text x="130" y="152" fill="#e2e8f0" fontSize="12" textAnchor="middle">a = {values.a ?? 5}</text>
        </>
      )}
      {visualType === 'rectangle' && (
        <>
          <rect x="55" y="45" width="150" height="80" fill={fill} stroke={stroke} strokeWidth="2.5" />
          <text x="130" y="144" fill="#e2e8f0" fontSize="12" textAnchor="middle">l = {values.l ?? 8}</text>
          <text x="220" y="90" fill="#e2e8f0" fontSize="12">b = {values.b ?? 4}</text>
        </>
      )}
      {(visualType === 'triangle' || visualType === 'equilateral') && (
        <>
          <polygon points="130,28 60,136 200,136" fill={fill} stroke={stroke} strokeWidth="2.5" />
          <line x1="130" y1="28" x2="130" y2="136" stroke="#fbbf24" strokeDasharray="4 4" strokeWidth="1.8" />
          <text x="130" y="154" fill="#e2e8f0" fontSize="12" textAnchor="middle">
            {visualType === 'equilateral' ? `a = ${values.a ?? 6}` : `b = ${values.b ?? 6}, h = ${values.h ?? 4}`}
          </text>
        </>
      )}
      {visualType === 'parallelogram' && (
        <>
          <polygon points="75,45 205,45 175,125 45,125" fill={fill} stroke={stroke} strokeWidth="2.5" />
          <line x1="75" y1="45" x2="75" y2="125" stroke="#fbbf24" strokeDasharray="4 4" strokeWidth="1.8" />
          <text x="115" y="146" fill="#e2e8f0" fontSize="12" textAnchor="middle">b = {values.b ?? 7}, h = {values.h ?? 4}</text>
        </>
      )}
      {visualType === 'rhombus' && (
        <>
          <polygon points="130,24 210,85 130,146 50,85" fill={fill} stroke={stroke} strokeWidth="2.5" />
          <line x1="130" y1="24" x2="130" y2="146" stroke="#fbbf24" strokeDasharray="4 4" />
          <line x1="50" y1="85" x2="210" y2="85" stroke="#fbbf24" strokeDasharray="4 4" />
          <text x="130" y="162" fill="#e2e8f0" fontSize="11" textAnchor="middle">d₁ = {values.d1 ?? 8}, d₂ = {values.d2 ?? 6}</text>
        </>
      )}
      {visualType === 'trapezium' && (
        <>
          <polygon points="85,42 175,42 205,126 55,126" fill={fill} stroke={stroke} strokeWidth="2.5" />
          <line x1="85" y1="42" x2="85" y2="126" stroke="#fbbf24" strokeDasharray="4 4" />
          <text x="130" y="32" fill="#e2e8f0" fontSize="11" textAnchor="middle">a = {values.a ?? 5}</text>
          <text x="130" y="146" fill="#e2e8f0" fontSize="11" textAnchor="middle">b = {values.b ?? 9}, h = {values.h ?? 4}</text>
        </>
      )}
      {visualType === 'circle' && (
        <>
          <circle cx="130" cy="85" r="54" fill={fill} stroke={stroke} strokeWidth="2.5" />
          <line x1="130" y1="85" x2="184" y2="85" stroke="#fbbf24" strokeWidth="2" />
          <circle cx="130" cy="85" r="3" fill="#fbbf24" />
          <text x="156" y="78" fill="#fbbf24" fontSize="12">r = {values.r ?? 5}</text>
        </>
      )}
      {visualType === 'semicircle' && (
        <>
          <path d="M 65 118 A 65 65 0 0 1 195 118 Z" fill={fill} stroke={stroke} strokeWidth="2.5" />
          <line x1="130" y1="118" x2="195" y2="118" stroke="#fbbf24" strokeWidth="2" />
          <text x="160" y="138" fill="#fbbf24" fontSize="12">r = {values.r ?? 5}</text>
        </>
      )}
      {visualType === 'pythagoras' && (
        <>
          <polygon points="75,35 75,132 195,132" fill={fill} stroke={stroke} strokeWidth="2.5" />
          <rect x="75" y="118" width="14" height="14" fill="none" stroke="#fbbf24" strokeWidth="1.5" />
          <text x="58" y="88" fill="#e2e8f0" fontSize="12">a={values.a ?? 3}</text>
          <text x="135" y="150" fill="#e2e8f0" fontSize="12">b={values.b ?? 4}</text>
          <text x="148" y="78" fill="#00f0ff" fontSize="12">c</text>
        </>
      )}
      {visualType === 'coordinate' && (
        <>
          <line x1="30" y1="135" x2="230" y2="135" stroke="#475569" strokeWidth="1.5" />
          <line x1="45" y1="20" x2="45" y2="150" stroke="#475569" strokeWidth="1.5" />
          <line x1="75" y1="112" x2="195" y2="45" stroke={stroke} strokeWidth="2.5" />
          <circle cx="75" cy="112" r="5" fill="#fbbf24" />
          <circle cx="195" cy="45" r="5" fill="#fbbf24" />
          <text x="72" y="128" fill="#e2e8f0" fontSize="11">({values.x1 ?? 1}, {values.y1 ?? 2})</text>
          <text x="186" y="36" fill="#e2e8f0" fontSize="11">({values.x2 ?? 5}, {values.y2 ?? 6})</text>
        </>
      )}
      {visualType === 'sector' && (
        <>
          <path d="M 130 120 L 195 120 A 65 65 0 0 0 155 60 Z" fill={fill} stroke={stroke} strokeWidth="2.5" />
          <text x="165" y="138" fill="#fbbf24" fontSize="11">r = {values.r ?? 6}</text>
          <text x="148" y="96" fill="#e2e8f0" fontSize="11">θ = {values.theta ?? 60}°</text>
        </>
      )}
      {['cube', 'cuboid', 'cylinder', 'cone', 'sphere', 'hemisphere', 'frustum'].includes(visualType) && (
        <>
          {visualType === 'cube' || visualType === 'cuboid' ? (
            <>
              <rect x="85" y="48" width="76" height="76" fill={fill} stroke={stroke} strokeWidth="2" />
              <rect x="108" y="28" width="76" height="76" fill="none" stroke={stroke} strokeWidth="1.6" strokeDasharray="3 3" />
              <line x1="85" y1="48" x2="108" y2="28" stroke={stroke} />
              <line x1="161" y1="48" x2="184" y2="28" stroke={stroke} />
              <line x1="161" y1="124" x2="184" y2="104" stroke={stroke} />
            </>
          ) : visualType === 'cylinder' ? (
            <>
              <ellipse cx="130" cy="42" rx="44" ry="14" fill={fill} stroke={stroke} strokeWidth="2" />
              <ellipse cx="130" cy="126" rx="44" ry="14" fill={fill} stroke={stroke} strokeWidth="2" />
              <line x1="86" y1="42" x2="86" y2="126" stroke={stroke} strokeWidth="2" />
              <line x1="174" y1="42" x2="174" y2="126" stroke={stroke} strokeWidth="2" />
            </>
          ) : visualType === 'cone' ? (
            <>
              <ellipse cx="130" cy="128" rx="48" ry="14" fill={fill} stroke={stroke} strokeWidth="2" />
              <line x1="130" y1="28" x2="82" y2="128" stroke={stroke} strokeWidth="2" />
              <line x1="130" y1="28" x2="178" y2="128" stroke={stroke} strokeWidth="2" />
              <line x1="130" y1="28" x2="130" y2="128" stroke="#fbbf24" strokeDasharray="4 4" />
            </>
          ) : visualType === 'frustum' ? (
            <>
              <ellipse cx="130" cy="45" rx="28" ry="9" fill={fill} stroke={stroke} strokeWidth="2" />
              <ellipse cx="130" cy="128" rx="52" ry="14" fill={fill} stroke={stroke} strokeWidth="2" />
              <line x1="102" y1="45" x2="78" y2="128" stroke={stroke} strokeWidth="2" />
              <line x1="158" y1="45" x2="182" y2="128" stroke={stroke} strokeWidth="2" />
            </>
          ) : visualType === 'hemisphere' ? (
            <>
              <path d="M 75 112 A 55 55 0 0 1 185 112" fill={fill} stroke={stroke} strokeWidth="2.2" />
              <ellipse cx="130" cy="112" rx="55" ry="14" fill={fill} stroke={stroke} strokeWidth="2" />
            </>
          ) : (
            <>
              <circle cx="130" cy="85" r="52" fill={fill} stroke={stroke} strokeWidth="2.2" />
              <ellipse cx="130" cy="85" rx="52" ry="16" fill="none" stroke="#fbbf24" strokeDasharray="4 4" />
            </>
          )}
        </>
      )}
    </svg>
  );
}

export default function FormulaLab() {
  const [category, setCategory] = useState('2d');
  const formulasInCat = FORMULAS_DATA.filter((f) => f.category === category);
  const [selectedId, setSelectedId] = useState(formulasInCat[0].id);

  const active = FORMULAS_DATA.find((f) => f.id === selectedId) || formulasInCat[0];

  const [values, setValues] = useState(() => {
    const map = {};
    FORMULAS_DATA.forEach((f) => {
      map[f.id] = {};
      f.variables.forEach((v) => {
        map[f.id][v.symbol] = v.defaultValue;
      });
    });
    return map;
  });

  const currentInputs = values[active.id] || {};
  const computed = calculateFormula(active.id, currentInputs);

  const handleCategoryChange = (catId) => {
    setCategory(catId);
    const first = FORMULAS_DATA.find((f) => f.category === catId);
    if (first) setSelectedId(first.id);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <span className="page-eyebrow">MODULE 6 • VISUAL FORMULA ENCYCLOPEDIA</span>
          <h1 className="page-title">Geometry Formula Lab</h1>
          <p className="page-subtitle">
            Explore 2D, 3D, and coordinate geometry formulas with visual diagrams, variable explanations, worked examples, and instant live calculation.
          </p>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="glass-panel" style={{ padding: '14px 16px', marginBottom: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div className="chip-list">
          {FORMULA_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`chip-btn ${category === cat.id ? 'active' : ''}`}
              onClick={() => handleCategoryChange(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="chip-list">
          {formulasInCat.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`chip-btn ${active.id === item.id ? 'active' : ''}`}
              onClick={() => setSelectedId(item.id)}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>

      <div className="lab-grid">
        {/* Left: Formula Card + Visual + Interactive Inputs */}
        <div className="glass-panel" style={{ padding: '22px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
            <h2 style={{ fontSize: '1.25rem', color: '#fff' }}>{active.name}</h2>
            <span className="badge">{FORMULA_CATEGORIES.find((c) => c.id === active.category)?.label}</span>
          </div>

          <div className="formula-box" style={{ fontSize: '0.96rem' }}>
            {active.formula}
          </div>

          <FormulaDiagram visualType={active.visualType} values={currentInputs} />

          <div>
            <h3 style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', marginBottom: '10px' }}>
              Enter Your Own Dimensions (Instant Calculation)
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '12px' }}>
              {active.variables.map((v) => (
                <div key={v.symbol} style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                  <label style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    {v.name} (<strong style={{ color: 'var(--cyan)' }}>{v.symbol}</strong>)
                  </label>
                  <input
                    type="number"
                    step="any"
                    className="lab-input"
                    value={currentInputs[v.symbol] ?? v.defaultValue}
                    onChange={(e) => {
                      const raw = e.target.value;
                      setValues((prev) => ({
                        ...prev,
                        [active.id]: {
                          ...prev[active.id],
                          [v.symbol]: raw === '' ? '' : Number(raw)
                        }
                      }));
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Results, Variables & Worked Example */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <h3 style={{ fontSize: '1rem', color: '#fff' }}>Instant Output</h3>
            <div className="metric-grid">
              <div className="metric-tile">
                <div className="metric-tile-label">{computed.primary.label}</div>
                <div className="metric-tile-value" style={{ fontSize: '1.25rem' }}>
                  {computed.primary.valueText ?? `${formatNumber(computed.primary.value, 3)} ${computed.primary.unit}`}
                </div>
              </div>
              {computed.secondary.map((sec, idx) => (
                <div className="metric-tile" key={idx}>
                  <div className="metric-tile-label">{sec.label}</div>
                  <div className="metric-tile-value">
                    {formatNumber(sec.value, 3)} <span style={{ fontSize: '0.75rem' }}>{sec.unit}</span>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {computed.steps.map((st, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '8px 12px',
                    borderRadius: 8,
                    background: 'rgba(5, 12, 30, 0.72)',
                    borderLeft: '3px solid var(--cyan)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.82rem'
                  }}
                >
                  {st}
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h3 style={{ fontSize: '0.98rem', color: '#fff' }}>Variables &amp; Worked Example</h3>
            <ul style={{ paddingLeft: 18, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              {active.variables.map((v) => (
                <li key={v.symbol}>
                  <strong style={{ color: 'var(--cyan)', fontFamily: 'var(--font-mono)' }}>{v.symbol}</strong>: {v.name}
                </li>
              ))}
            </ul>
            <div className="formula-box" style={{ fontSize: '0.83rem', color: '#bae6fd' }}>
              {active.example}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
