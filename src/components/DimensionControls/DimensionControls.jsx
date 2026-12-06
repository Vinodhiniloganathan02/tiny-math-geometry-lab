import React from 'react';
import { RotateCcw } from 'lucide-react';
import { formatNumber } from '../../utils/geometryCalculations';

const COLOR_PRESETS = [
  '#00f0ff',
  '#3b82f6',
  '#818cf8',
  '#a855f7',
  '#10b981',
  '#f59e0b',
  '#f43f5e'
];

export default function DimensionControls({
  shape,
  dims,
  onChangeDim,
  onResetDims,
  color,
  onChangeColor
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: '#fff' }}>Dimensions</h3>
        <button type="button" className="btn btn-ghost btn-sm" onClick={onResetDims}>
          <RotateCcw size={13} /> Reset Dims
        </button>
      </div>

      {shape.dimensions.map((spec) => {
        const val = dims[spec.key] ?? spec.defaultValue;
        return (
          <div className="control-group" key={spec.key}>
            <div className="control-label-row">
              <label htmlFor={`dim-${spec.key}`}>
                {spec.label} ({spec.symbol})
              </label>
              <span className="control-value">{formatNumber(val, 1)} u</span>
            </div>
            <input
              id={`dim-${spec.key}`}
              type="range"
              min={spec.min}
              max={spec.max}
              step={spec.step}
              value={val}
              onChange={(e) => onChangeDim(spec.key, parseFloat(e.target.value))}
            />
          </div>
        );
      })}

      {onChangeColor && (
        <div style={{ marginTop: '4px' }}>
          <div className="control-label-row" style={{ marginBottom: '8px' }}>
            <span>Surface Color</span>
            <span className="control-value" style={{ fontSize: '0.78rem' }}>{color}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            {COLOR_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                aria-label={`Select color ${preset}`}
                onClick={() => onChangeColor(preset)}
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  background: preset,
                  border: color === preset ? '2px solid #ffffff' : '2px solid transparent',
                  boxShadow: color === preset ? `0 0 12px ${preset}` : 'none',
                  cursor: 'pointer'
                }}
              />
            ))}
            <input
              type="color"
              aria-label="Custom solid color"
              value={color}
              onChange={(e) => onChangeColor(e.target.value)}
              style={{
                width: 28,
                height: 26,
                border: 'none',
                background: 'transparent',
                cursor: 'pointer'
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
