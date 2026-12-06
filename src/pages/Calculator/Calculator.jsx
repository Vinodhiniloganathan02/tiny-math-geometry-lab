import React, { useState } from 'react';
import { Calculator as CalcIcon, CheckCircle2, AlertCircle, RotateCcw } from 'lucide-react';
import { SHAPES_3D, getShapeById } from '../../data/shapes';
import {
  calculate3DShape,
  formatNumber,
  validatePositiveNumber
} from '../../utils/geometryCalculations';

function toInitialStrings(shape) {
  const obj = {};
  for (const d of shape.dimensions) {
    obj[d.key] = String(d.defaultValue);
  }
  return obj;
}

export default function Calculator() {
  const [shapeId, setShapeId] = useState('cylinder');
  const shape = getShapeById(shapeId);
  const [inputs, setInputs] = useState(() => toInitialStrings(getShapeById('cylinder')));
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(() =>
    calculate3DShape('cylinder', { r: 1.8, h: 3.6 })
  );

  const handleSelectShape = (id) => {
    const next = getShapeById(id);
    setShapeId(id);
    const initial = toInitialStrings(next);
    setInputs(initial);
    setErrors({});
    const numeric = {};
    for (const d of next.dimensions) numeric[d.key] = d.defaultValue;
    setResult(calculate3DShape(id, numeric));
  };

  const handleInputChange = (key, value) => {
    setInputs((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      });
    }
  };

  const handleCalculate = (e) => {
    e.preventDefault();
    const newErrors = {};
    const parsed = {};
    for (const dim of shape.dimensions) {
      const check = validatePositiveNumber(inputs[dim.key], dim.label);
      if (!check.valid) {
        newErrors[dim.key] = check.error;
      } else {
        parsed[dim.key] = check.value;
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setResult(calculate3DShape(shapeId, parsed));
  };

  const handleReset = () => {
    handleSelectShape(shapeId);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <span className="page-eyebrow">PRECISION MATH ENGINE</span>
          <h1 className="page-title">Interactive Geometry Calculator</h1>
          <p className="page-subtitle">
            Select any 3D solid, enter exact decimal dimensions, and inspect formulas with full step-by-step derivations.
          </p>
        </div>
      </div>

      {/* Shape Selector */}
      <div className="glass-panel" style={{ padding: '14px 16px', marginBottom: '20px' }}>
        <div className="chip-list">
          {SHAPES_3D.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`chip-btn ${shapeId === s.id ? 'active' : ''}`}
              onClick={() => handleSelectShape(s.id)}
            >
              {s.name}
            </button>
          ))}
        </div>
      </div>

      <div className="lab-grid">
        {/* Left: Input Form & Results */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <form onSubmit={handleCalculate} className="glass-panel" style={{ padding: '22px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h2 style={{ fontSize: '1.1rem', color: '#fff' }}>
                {shape.name} Dimensions
              </h2>
              <button type="button" className="btn btn-ghost btn-sm" onClick={handleReset}>
                <RotateCcw size={14} /> Reset
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '14px' }}>
              {shape.dimensions.map((dim) => (
                <div key={dim.key} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label htmlFor={`calc-${dim.key}`} style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                    {dim.label} (<strong style={{ color: 'var(--cyan)' }}>{dim.symbol}</strong>)
                  </label>
                  <input
                    id={`calc-${dim.key}`}
                    type="number"
                    step="any"
                    min="0.0001"
                    className="lab-input"
                    value={inputs[dim.key] ?? ''}
                    onChange={(e) => handleInputChange(dim.key, e.target.value)}
                    placeholder={`Enter ${dim.label.toLowerCase()}`}
                  />
                  {errors[dim.key] && (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '0.78rem', color: '#fda4af' }}>
                      <AlertCircle size={13} /> {errors[dim.key]}
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div style={{ marginTop: '18px', display: 'flex', gap: '10px' }}>
              <button type="submit" className="btn btn-primary">
                <CalcIcon size={16} /> Calculate Properties
              </button>
            </div>
          </form>

          {/* Computed Results */}
          {result && (
            <div className="glass-panel" style={{ padding: '22px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                <CheckCircle2 size={18} color="var(--emerald)" />
                <h2 style={{ fontSize: '1.08rem', color: '#fff' }}>Calculated Results</h2>
              </div>

              <div className="metric-grid">
                {result.labels.map((item) => (
                  <div className="metric-tile" key={item.key}>
                    <div className="metric-tile-label">{item.label}</div>
                    <div className="metric-tile-value" style={{ fontSize: '1.22rem' }}>
                      {formatNumber(item.value, 4)}{' '}
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{item.unit}</span>
                    </div>
                    <div style={{ fontSize: '0.76rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginTop: '4px' }}>
                      {item.formula}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Step-by-Step Derivation */}
        <div className="glass-panel" style={{ padding: '22px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <h3 style={{ fontSize: '1.02rem', color: '#fff' }}>Step-by-Step Calculation</h3>
          <div className="formula-box" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {shape.formulaSummary.map((f, idx) => (
              <div key={idx}>{f}</div>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '4px' }}>
            {result?.steps.map((step, i) => (
              <div
                key={i}
                style={{
                  padding: '10px 12px',
                  borderRadius: '10px',
                  background: 'rgba(5, 12, 30, 0.72)',
                  borderLeft: '3px solid var(--cyan)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.84rem',
                  color: '#e2e8f0'
                }}
              >
                <span style={{ color: 'var(--cyan)', marginRight: '8px' }}>Step {i + 1}:</span>
                {step}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
