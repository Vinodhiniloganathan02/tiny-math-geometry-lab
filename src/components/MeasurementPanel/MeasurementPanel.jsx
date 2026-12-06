import React from 'react';
import { calculate3DShape, formatNumber } from '../../utils/geometryCalculations';

export default function MeasurementPanel({ shape, dims, compact = false }) {
  const { labels } = calculate3DShape(shape.id, dims);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#fff' }}>{shape.name}</h3>
          <span className="badge">{shape.category}</span>
        </div>
        {!compact && (
          <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: '6px' }}>
            {shape.shortDesc}
          </p>
        )}
      </div>

      {/* Topological Properties */}
      <div className="metric-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="metric-tile">
          <div className="metric-tile-label">Faces</div>
          <div className="metric-tile-value" style={{ fontSize: '0.95rem' }}>{shape.faces}</div>
        </div>
        <div className="metric-tile">
          <div className="metric-tile-label">Edges</div>
          <div className="metric-tile-value" style={{ fontSize: '0.95rem' }}>{shape.edges}</div>
        </div>
        <div className="metric-tile">
          <div className="metric-tile-label">Vertices</div>
          <div className="metric-tile-value" style={{ fontSize: '0.95rem' }}>{shape.vertices}</div>
        </div>
      </div>

      {/* Calculated Measurements */}
      <div className="metric-grid">
        {labels.map((item) => (
          <div className="metric-tile" key={item.key}>
            <div className="metric-tile-label">{item.label}</div>
            <div className="metric-tile-value">
              {formatNumber(item.value, 2)} <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{item.unit}</span>
            </div>
            <div style={{ fontSize: '0.73rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginTop: '2px' }}>
              {item.formula}
            </div>
          </div>
        ))}
      </div>

      {/* Formula Reference */}
      {!compact && (
        <div>
          <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', marginBottom: '6px' }}>
            Key Formulas
          </div>
          <div className="formula-box" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {shape.formulaSummary.map((line, idx) => (
              <div key={idx}>{line}</div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
