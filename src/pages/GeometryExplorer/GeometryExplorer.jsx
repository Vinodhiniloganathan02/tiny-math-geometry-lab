import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  RotateCcw,
  Eye,
  Grid,
  Tag,
  Play,
  Pause,
  Camera,
  Move
} from 'lucide-react';
import { SHAPES_3D, getShapeById, getDefaultDimensions } from '../../data/shapes';
import ShapeViewer from '../../components/ShapeViewer/ShapeViewer';
import DimensionControls from '../../components/DimensionControls/DimensionControls';
import MeasurementPanel from '../../components/MeasurementPanel/MeasurementPanel';

export default function GeometryExplorer() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialShape = searchParams.get('shape') || 'cube';

  const [selectedId, setSelectedId] = useState(() => getShapeById(initialShape).id);
  const [dims, setDims] = useState(() => getDefaultDimensions(initialShape));
  const [color, setColor] = useState(() => getShapeById(initialShape).accent);

  const [wireframe, setWireframe] = useState(false);
  const [showFaces, setShowFaces] = useState(true);
  const [showEdges, setShowEdges] = useState(true);
  const [showVertices, setShowVertices] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [autoRotate, setAutoRotate] = useState(false);
  const [position, setPosition] = useState([0, 0, 0]);
  const [resetSignal, setResetSignal] = useState(0);

  const shape = getShapeById(selectedId);

  const handleSelectShape = (id) => {
    const next = getShapeById(id);
    setSelectedId(next.id);
    setDims(getDefaultDimensions(next.id));
    setColor(next.accent);
    setPosition([0, 0, 0]);
    setResetSignal((s) => s + 1);
    setSearchParams({ shape: next.id });
  };

  const handleDimChange = (key, value) => {
    setDims((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetAll = () => {
    setDims(getDefaultDimensions(selectedId));
    setPosition([0, 0, 0]);
    setResetSignal((s) => s + 1);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <span className="page-eyebrow">MODULE 1 • INTERACTIVE 3D LABORATORY</span>
          <h1 className="page-title">3D Geometry Explorer</h1>
          <p className="page-subtitle">
            Rotate 360°, zoom, reposition, modify dimensions, inspect vertices/edges/faces, and verify live mathematical properties.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-ghost" onClick={handleResetAll}>
            <RotateCcw size={16} /> Reset Position &amp; Camera
          </button>
          <Link to={`/ar-lab?shape=${selectedId}`} className="btn btn-primary">
            <Camera size={16} /> View in AR Lab
          </Link>
        </div>
      </div>

      {/* Shape selector strip */}
      <div className="glass-panel" style={{ padding: '14px 16px', marginBottom: '20px' }}>
        <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '10px' }}>
          Select 3D Geometric Solid ({SHAPES_3D.length} Solids)
        </div>
        <div className="chip-list">
          {SHAPES_3D.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`chip-btn ${selectedId === item.id ? 'active' : ''}`}
              onClick={() => handleSelectShape(item.id)}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>

      <div className="lab-grid">
        {/* 3D Viewport */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div className="viewport-frame">
            <div className="viewport-hud-top">
              <div className="badge">
                {shape.name} • Drag to Rotate • Scroll to Zoom • Right-Drag to Pan
              </div>
              <button
                type="button"
                className="btn btn-sm btn-secondary"
                onClick={() => setAutoRotate((v) => !v)}
              >
                {autoRotate ? <Pause size={13} /> : <Play size={13} />}
                {autoRotate ? 'Pause Spin' : 'Auto Spin'}
              </button>
            </div>

            <ShapeViewer
              shapeId={selectedId}
              dims={dims}
              color={color}
              wireframe={wireframe}
              showFaces={showFaces}
              showEdges={showEdges}
              showVertices={showVertices}
              showLabels={showLabels}
              position={position}
              autoRotate={autoRotate}
              resetSignal={resetSignal}
            />

            <div className="viewport-hud-bottom">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                <button
                  type="button"
                  className={`btn btn-sm ${wireframe ? 'btn-primary' : 'btn-ghost'}`}
                  onClick={() => setWireframe((v) => !v)}
                >
                  <Grid size={13} /> {wireframe ? 'Wireframe View' : 'Solid View'}
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${showFaces ? 'btn-secondary' : 'btn-ghost'}`}
                  onClick={() => setShowFaces((v) => !v)}
                >
                  <Eye size={13} /> Faces
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${showEdges ? 'btn-secondary' : 'btn-ghost'}`}
                  onClick={() => setShowEdges((v) => !v)}
                >
                  Edges
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${showVertices ? 'btn-secondary' : 'btn-ghost'}`}
                  onClick={() => setShowVertices((v) => !v)}
                >
                  Vertices
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${showLabels ? 'btn-secondary' : 'btn-ghost'}`}
                  onClick={() => setShowLabels((v) => !v)}
                >
                  <Tag size={13} /> Labels
                </button>
              </div>
            </div>
          </div>

          {/* Object Translation Controls */}
          <div className="glass-panel" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontWeight: 600, fontSize: '0.92rem' }}>
                <Move size={16} color="var(--cyan)" /> Object Position Offset (X, Y, Z)
              </span>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setPosition([0, 0, 0])}>
                Center Object
              </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px' }}>
              {['X', 'Y', 'Z'].map((axis, idx) => (
                <div className="control-group" key={axis}>
                  <div className="control-label-row">
                    <span>{axis}-Axis</span>
                    <span className="control-value">{position[idx].toFixed(1)}</span>
                  </div>
                  <input
                    type="range"
                    min={-4}
                    max={4}
                    step={0.2}
                    value={position[idx]}
                    onChange={(e) => {
                      const val = parseFloat(e.target.value);
                      setPosition((prev) => prev.map((p, i) => (i === idx ? val : p)));
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Controls & Mathematical Properties */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="glass-panel" style={{ padding: '18px' }}>
            <DimensionControls
              shape={shape}
              dims={dims}
              onChangeDim={handleDimChange}
              onResetDims={() => setDims(getDefaultDimensions(selectedId))}
              color={color}
              onChangeColor={setColor}
            />
          </div>

          <div className="glass-panel" style={{ padding: '18px' }}>
            <MeasurementPanel shape={shape} dims={dims} />
          </div>
        </div>
      </div>
    </div>
  );
}
