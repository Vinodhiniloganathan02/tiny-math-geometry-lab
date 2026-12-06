import React, { useMemo, useRef, useState } from 'react';
import {
  MousePointer,
  CircleDot,
  Minus,
  MoveUpRight,
  Compass,
  Triangle,
  Ruler,
  RotateCcw,
  Trash2,
  GitBranch,
  CornerDownRight
} from 'lucide-react';
import { formatNumber } from '../../utils/geometryCalculations';

const GRID_MIN = -10;
const GRID_MAX = 10;
const SVG_SIZE = 600;
const SCALE = SVG_SIZE / (GRID_MAX - GRID_MIN); // 30px per unit

function toSvg(pt) {
  return {
    x: (pt.x - GRID_MIN) * SCALE,
    y: (GRID_MAX - pt.y) * SCALE
  };
}

function toWorld(svgX, svgY, snap) {
  let wx = GRID_MIN + svgX / SCALE;
  let wy = GRID_MAX - svgY / SCALE;
  if (snap) {
    wx = Math.round(wx * 2) / 2;
    wy = Math.round(wy * 2) / 2;
  } else {
    wx = Math.round(wx * 10) / 10;
    wy = Math.round(wy * 10) / 10;
  }
  return {
    x: Math.max(GRID_MIN, Math.min(GRID_MAX, wx)),
    y: Math.max(GRID_MIN, Math.min(GRID_MAX, wy))
  };
}

const TOOLS = [
  { id: 'move', label: 'Move Point', icon: MousePointer, hint: 'Drag existing construction points to update measurements live.' },
  { id: 'point', label: 'Point', icon: CircleDot, hint: 'Click anywhere on the grid to place a point.' },
  { id: 'segment', label: 'Segment', icon: Minus, hint: 'Select 2 points (or click grid twice) to draw a line segment.' },
  { id: 'ray', label: 'Ray', icon: MoveUpRight, hint: 'Select origin point then direction point to draw a ray.' },
  { id: 'line', label: 'Line', icon: Minus, hint: 'Select 2 points to draw an infinite line.' },
  { id: 'parallel', label: 'Parallel', icon: GitBranch, hint: 'Click a segment/line, then click a point to construct a parallel line.' },
  { id: 'perpendicular', label: 'Perpendicular', icon: CornerDownRight, hint: 'Click a segment/line, then click a point to construct a 90° perpendicular line.' },
  { id: 'triangle', label: 'Triangle', icon: Triangle, hint: 'Select 3 points to construct a triangle with side lengths.' },
  { id: 'circle', label: 'Circle', icon: Compass, hint: 'Select center point then radius point to construct a circle.' },
  { id: 'angle', label: 'Measure Angle', icon: Compass, hint: 'Select 3 points (A → Vertex B → C) to measure ∠ABC.' },
  { id: 'distance', label: 'Measure Distance', icon: Ruler, hint: 'Select 2 points to measure exact Euclidean distance.' }
];

const INITIAL_POINTS = [
  { id: 'p1', label: 'A', x: -4, y: -2 },
  { id: 'p2', label: 'B', x: 4, y: -2 },
  { id: 'p3', label: 'C', x: 0, y: 4 }
];

const INITIAL_OBJECTS = [
  { id: 'o1', type: 'triangle', pointIds: ['p1', 'p2', 'p3'], color: '#00f0ff' },
  { id: 'o2', type: 'angle', pointIds: ['p1', 'p2', 'p3'], color: '#fbbf24' }
];

function nextLabel(count) {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  if (count < letters.length) return letters[count];
  return `P${count + 1}`;
}

function extendLinePoints(p1, p2, rayOnly = false) {
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const start = rayOnly ? p1 : { x: p1.x - ux * 30, y: p1.y - uy * 30 };
  const end = { x: p1.x + ux * 30, y: p1.y + uy * 30 };
  return { start, end };
}

export default function ConstructionLab() {
  const svgRef = useRef(null);
  const [tool, setTool] = useState('move');
  const [snapToGrid, setSnapToGrid] = useState(true);
  const [points, setPoints] = useState(INITIAL_POINTS);
  const [objects, setObjects] = useState(INITIAL_OBJECTS);
  const [pendingIds, setPendingIds] = useState([]);
  const [refDir, setRefDir] = useState(null); // for parallel / perpendicular
  const [draggingId, setDraggingId] = useState(null);
  const [cursorCoords, setCursorCoords] = useState({ x: 0, y: 0 });

  const pointMap = useMemo(() => {
    const map = {};
    points.forEach((p) => (map[p.id] = p));
    return map;
  }, [points]);

  const getPointerWorld = (e) => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const rect = svg.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) / rect.width) * SVG_SIZE;
    const sy = ((e.clientY - rect.top) / rect.height) * SVG_SIZE;
    return toWorld(sx, sy, snapToGrid);
  };

  const findNearbyPoint = (worldPt) => {
    return points.find((p) => Math.hypot(p.x - worldPt.x, p.y - worldPt.y) <= 0.55);
  };

  const addOrReusePoint = (worldPt) => {
    const existing = findNearbyPoint(worldPt);
    if (existing) return existing.id;
    const id = `pt_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    const label = nextLabel(points.length);
    setPoints((prev) => [...prev, { id, label, x: worldPt.x, y: worldPt.y }]);
    return id;
  };

  const handleSvgPointerDown = (e) => {
    const w = getPointerWorld(e);
    const near = findNearbyPoint(w);

    if (tool === 'move') {
      if (near) setDraggingId(near.id);
      return;
    }

    if (tool === 'point') {
      addOrReusePoint(w);
      return;
    }

    if (tool === 'parallel' || tool === 'perpendicular') {
      if (!refDir) {
        // Check if user clicked near a segment/line/ray
        const lineObj = objects.find((o) => ['segment', 'line', 'ray'].includes(o.type));
        if (lineObj && lineObj.pointIds.length >= 2) {
          const a = pointMap[lineObj.pointIds[0]];
          const b = pointMap[lineObj.pointIds[1]];
          if (a && b) {
            setRefDir({ dx: b.x - a.x, dy: b.y - a.y });
          }
        }
        return;
      } else {
        const ptId = addOrReusePoint(w);
        const dir =
          tool === 'parallel'
            ? { dx: refDir.dx, dy: refDir.dy }
            : { dx: -refDir.dy, dy: refDir.dx };
        setObjects((prev) => [
          ...prev,
          {
            id: `obj_${Date.now()}`,
            type: 'constructed-line',
            subtype: tool,
            anchorId: ptId,
            dir,
            color: tool === 'parallel' ? '#10b981' : '#a855f7'
          }
        ]);
        setRefDir(null);
        return;
      }
    }

    // Multi-point tools
    const ptId = addOrReusePoint(w);
    const nextPending = [...pendingIds, ptId];

    const requiredCount =
      tool === 'triangle' || tool === 'angle' ? 3 : 2;

    if (nextPending.length >= requiredCount) {
      const colorMap = {
        segment: '#00f0ff',
        ray: '#38bdf8',
        line: '#60a5fa',
        triangle: '#10b981',
        circle: '#818cf8',
        angle: '#fbbf24',
        distance: '#f43f5e'
      };
      setObjects((prev) => [
        ...prev,
        {
          id: `obj_${Date.now()}`,
          type: tool,
          pointIds: nextPending,
          color: colorMap[tool] || '#00f0ff'
        }
      ]);
      setPendingIds([]);
    } else {
      setPendingIds(nextPending);
    }
  };

  const handleSvgPointerMove = (e) => {
    const w = getPointerWorld(e);
    setCursorCoords(w);
    if (draggingId) {
      setPoints((prev) =>
        prev.map((p) => (p.id === draggingId ? { ...p, x: w.x, y: w.y } : p))
      );
    }
  };

  const handleSvgPointerUp = () => {
    setDraggingId(null);
  };

  const handleReset = () => {
    setPoints(INITIAL_POINTS);
    setObjects(INITIAL_OBJECTS);
    setPendingIds([]);
    setRefDir(null);
  };

  const handleClearAll = () => {
    setPoints([]);
    setObjects([]);
    setPendingIds([]);
    setRefDir(null);
  };

  // Compute live measurements list for sidebar
  const measurements = useMemo(() => {
    const list = [];
    objects.forEach((obj) => {
      if (obj.type === 'segment' || obj.type === 'distance') {
        const a = pointMap[obj.pointIds[0]];
        const b = pointMap[obj.pointIds[1]];
        if (a && b) {
          const d = Math.hypot(b.x - a.x, b.y - a.y);
          list.push({
            id: obj.id,
            title: `${obj.type === 'distance' ? 'Distance' : 'Segment'} ${a.label}${b.label}`,
            detail: `${formatNumber(d, 2)} units`
          });
        }
      } else if (obj.type === 'circle') {
        const c = pointMap[obj.pointIds[0]];
        const edge = pointMap[obj.pointIds[1]];
        if (c && edge) {
          const r = Math.hypot(edge.x - c.x, edge.y - c.y);
          list.push({
            id: obj.id,
            title: `Circle (${c.label})`,
            detail: `r = ${formatNumber(r, 2)}, Area = ${formatNumber(Math.PI * r * r, 2)}`
          });
        }
      } else if (obj.type === 'triangle') {
        const a = pointMap[obj.pointIds[0]];
        const b = pointMap[obj.pointIds[1]];
        const c = pointMap[obj.pointIds[2]];
        if (a && b && c) {
          const area = Math.abs(a.x * (b.y - c.y) + b.x * (c.y - a.y) + c.x * (a.y - b.y)) / 2;
          const perim =
            Math.hypot(b.x - a.x, b.y - a.y) +
            Math.hypot(c.x - b.x, c.y - b.y) +
            Math.hypot(a.x - c.x, a.y - c.y);
          list.push({
            id: obj.id,
            title: `△${a.label}${b.label}${c.label}`,
            detail: `Area = ${formatNumber(area, 2)}, P = ${formatNumber(perim, 2)}`
          });
        }
      } else if (obj.type === 'angle') {
        const a = pointMap[obj.pointIds[0]];
        const b = pointMap[obj.pointIds[1]];
        const c = pointMap[obj.pointIds[2]];
        if (a && b && c) {
          const v1x = a.x - b.x;
          const v1y = a.y - b.y;
          const v2x = c.x - b.x;
          const v2y = c.y - b.y;
          const denom = Math.hypot(v1x, v1y) * Math.hypot(v2x, v2y);
          const cos = denom > 0 ? Math.max(-1, Math.min(1, (v1x * v2x + v1y * v2y) / denom)) : 1;
          const deg = (Math.acos(cos) * 180) / Math.PI;
          list.push({
            id: obj.id,
            title: `∠${a.label}${b.label}${c.label}`,
            detail: `${formatNumber(deg, 1)}°`
          });
        }
      } else if (obj.type === 'constructed-line') {
        const anc = pointMap[obj.anchorId];
        if (anc) {
          list.push({
            id: obj.id,
            title: `${obj.subtype === 'parallel' ? 'Parallel' : 'Perpendicular'} thru ${anc.label}`,
            detail: `(${anc.x}, ${anc.y})`
          });
        }
      }
    });
    return list;
  }, [objects, pointMap]);

  const activeToolMeta = TOOLS.find((t) => t.id === tool);

  return (
    <div>
      <div className="page-header">
        <div>
          <span className="page-eyebrow">MODULE 7 • EUCLIDEAN &amp; COORDINATE CANVAS</span>
          <h1 className="page-title">Geometry Construction Lab</h1>
          <p className="page-subtitle">
            Construct points, segments, rays, parallel &amp; perpendicular lines, triangles, and circles with live coordinate and angle readouts.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`btn btn-sm ${snapToGrid ? 'btn-secondary' : 'btn-ghost'}`}
            onClick={() => setSnapToGrid((s) => !s)}
          >
            Snap to Grid: {snapToGrid ? 'ON' : 'OFF'}
          </button>
          <button type="button" className="btn btn-sm btn-ghost" onClick={handleReset}>
            <RotateCcw size={14} /> Reset Default
          </button>
          <button type="button" className="btn btn-sm btn-danger" onClick={handleClearAll}>
            <Trash2 size={14} /> Clear Canvas
          </button>
        </div>
      </div>

      {/* Tool Palette */}
      <div className="glass-panel" style={{ padding: '12px 16px', marginBottom: '18px' }}>
        <div className="chip-list">
          {TOOLS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className={`chip-btn ${tool === id ? 'active' : ''}`}
              onClick={() => {
                setTool(id);
                setPendingIds([]);
                setRefDir(null);
              }}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              <Icon size={14} />
              {label}
            </button>
          ))}
        </div>
        <div style={{ marginTop: '8px', fontSize: '0.82rem', color: 'var(--text-secondary)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
          <span>
            <strong style={{ color: 'var(--cyan)' }}>Instruction:</strong> {activeToolMeta?.hint}
            {(tool === 'parallel' || tool === 'perpendicular') && (
              <span style={{ color: '#fbbf24', marginLeft: 8 }}>
                {refDir ? 'Now click a point to place the line.' : 'First ensure a segment/line exists and click canvas to pick its direction.'}
              </span>
            )}
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--cyan)' }}>
            Cursor: ({cursorCoords.x.toFixed(1)}, {cursorCoords.y.toFixed(1)})
          </span>
        </div>
      </div>

      <div className="lab-grid">
        {/* Interactive Grid SVG Canvas */}
        <div className="glass-panel" style={{ padding: '14px', display: 'flex', justifyContent: 'center' }}>
          <svg
            ref={svgRef}
            viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`}
            onPointerDown={handleSvgPointerDown}
            onPointerMove={handleSvgPointerMove}
            onPointerUp={handleSvgPointerUp}
            style={{
              width: '100%',
              maxWidth: '620px',
              aspectRatio: '1 / 1',
              borderRadius: '12px',
              background: '#040917',
              border: '1px solid rgba(0, 240, 255, 0.22)',
              cursor: tool === 'move' ? 'grab' : 'crosshair',
              touchAction: 'none'
            }}
          >
            {/* Grid Lines */}
            {Array.from({ length: GRID_MAX - GRID_MIN + 1 }, (_, i) => {
              const coord = GRID_MIN + i;
              const pos = i * SCALE;
              const isAxis = coord === 0;
              return (
                <g key={coord}>
                  <line
                    x1={pos}
                    y1={0}
                    x2={pos}
                    y2={SVG_SIZE}
                    stroke={isAxis ? 'rgba(0,240,255,0.45)' : 'rgba(59,130,246,0.12)'}
                    strokeWidth={isAxis ? 1.6 : 1}
                  />
                  <line
                    x1={0}
                    y1={pos}
                    x2={SVG_SIZE}
                    y2={pos}
                    stroke={isAxis ? 'rgba(0,240,255,0.45)' : 'rgba(59,130,246,0.12)'}
                    strokeWidth={isAxis ? 1.6 : 1}
                  />
                  {coord % 2 === 0 && coord !== 0 && (
                    <>
                      <text x={pos + 3} y={SVG_SIZE / 2 + 12} fill="#64748b" fontSize="10">{coord}</text>
                      <text x={SVG_SIZE / 2 + 4} y={SVG_SIZE - pos - 3} fill="#64748b" fontSize="10">{coord}</text>
                    </>
                  )}
                </g>
              );
            })}

            {/* Constructed Objects */}
            {objects.map((obj) => {
              if (obj.type === 'segment' || obj.type === 'distance') {
                const a = pointMap[obj.pointIds[0]];
                const b = pointMap[obj.pointIds[1]];
                if (!a || !b) return null;
                const sa = toSvg(a);
                const sb = toSvg(b);
                const dist = Math.hypot(b.x - a.x, b.y - a.y);
                return (
                  <g key={obj.id}>
                    <line
                      x1={sa.x}
                      y1={sa.y}
                      x2={sb.x}
                      y2={sb.y}
                      stroke={obj.color}
                      strokeWidth="2.5"
                      strokeDasharray={obj.type === 'distance' ? '5 4' : undefined}
                    />
                    <text
                      x={(sa.x + sb.x) / 2}
                      y={(sa.y + sb.y) / 2 - 8}
                      fill={obj.color}
                      fontSize="11"
                      textAnchor="middle"
                    >
                      {formatNumber(dist, 2)}
                    </text>
                  </g>
                );
              }

              if (obj.type === 'line' || obj.type === 'ray') {
                const a = pointMap[obj.pointIds[0]];
                const b = pointMap[obj.pointIds[1]];
                if (!a || !b) return null;
                const { start, end } = extendLinePoints(a, b, obj.type === 'ray');
                const ss = toSvg(start);
                const se = toSvg(end);
                return (
                  <line
                    key={obj.id}
                    x1={ss.x}
                    y1={ss.y}
                    x2={se.x}
                    y2={se.y}
                    stroke={obj.color}
                    strokeWidth="2"
                  />
                );
              }

              if (obj.type === 'constructed-line') {
                const anc = pointMap[obj.anchorId];
                if (!anc) return null;
                const p2 = { x: anc.x + obj.dir.dx, y: anc.y + obj.dir.dy };
                const { start, end } = extendLinePoints(anc, p2, false);
                const ss = toSvg(start);
                const se = toSvg(end);
                return (
                  <line
                    key={obj.id}
                    x1={ss.x}
                    y1={ss.y}
                    x2={se.x}
                    y2={se.y}
                    stroke={obj.color}
                    strokeWidth="2"
                    strokeDasharray="6 4"
                  />
                );
              }

              if (obj.type === 'triangle') {
                const pts = obj.pointIds.map((id) => pointMap[id]).filter(Boolean);
                if (pts.length < 3) return null;
                const svgPts = pts.map(toSvg);
                return (
                  <polygon
                    key={obj.id}
                    points={svgPts.map((p) => `${p.x},${p.y}`).join(' ')}
                    fill="rgba(0, 240, 255, 0.12)"
                    stroke={obj.color}
                    strokeWidth="2.4"
                  />
                );
              }

              if (obj.type === 'circle') {
                const c = pointMap[obj.pointIds[0]];
                const edge = pointMap[obj.pointIds[1]];
                if (!c || !edge) return null;
                const sc = toSvg(c);
                const rPx = Math.hypot(edge.x - c.x, edge.y - c.y) * SCALE;
                return (
                  <circle
                    key={obj.id}
                    cx={sc.x}
                    cy={sc.y}
                    r={rPx}
                    fill="rgba(129, 140, 248, 0.1)"
                    stroke={obj.color}
                    strokeWidth="2.2"
                  />
                );
              }

              if (obj.type === 'angle') {
                const a = pointMap[obj.pointIds[0]];
                const b = pointMap[obj.pointIds[1]];
                const c = pointMap[obj.pointIds[2]];
                if (!a || !b || !c) return null;
                const sb = toSvg(b);
                const v1x = a.x - b.x;
                const v1y = a.y - b.y;
                const v2x = c.x - b.x;
                const v2y = c.y - b.y;
                const denom = Math.hypot(v1x, v1y) * Math.hypot(v2x, v2y);
                const cos = denom > 0 ? Math.max(-1, Math.min(1, (v1x * v2x + v1y * v2y) / denom)) : 1;
                const deg = (Math.acos(cos) * 180) / Math.PI;
                return (
                  <g key={obj.id}>
                    <circle cx={sb.x} cy={sb.y} r="18" fill="none" stroke="#fbbf24" strokeDasharray="3 3" />
                    <text x={sb.x + 20} y={sb.y - 12} fill="#fbbf24" fontSize="12" fontWeight="bold">
                      {formatNumber(deg, 1)}°
                    </text>
                  </g>
                );
              }

              return null;
            })}

            {/* Points */}
            {points.map((pt) => {
              const s = toSvg(pt);
              const isPending = pendingIds.includes(pt.id);
              return (
                <g key={pt.id}>
                  <circle
                    cx={s.x}
                    cy={s.y}
                    r={isPending ? 7 : 5.5}
                    fill={isPending ? '#fbbf24' : '#00f0ff'}
                    stroke="#040814"
                    strokeWidth="2"
                  />
                  <text x={s.x + 8} y={s.y - 8} fill="#ffffff" fontSize="12" fontWeight="600">
                    {pt.label}({pt.x},{pt.y})
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Right: Coordinates & Live Measurements */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="glass-panel" style={{ padding: '18px' }}>
            <h3 style={{ fontSize: '1rem', color: '#fff', marginBottom: '12px' }}>
              Live Measurements ({measurements.length})
            </h3>
            {measurements.length === 0 ? (
              <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                Construct segments, triangles, circles, or angles on the grid to inspect live measurements.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {measurements.map((m) => (
                  <div className="metric-tile" key={m.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.86rem', color: '#fff' }}>{m.title}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.86rem', color: 'var(--cyan)' }}>
                      {m.detail}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="glass-panel" style={{ padding: '18px' }}>
            <h3 style={{ fontSize: '1rem', color: '#fff', marginBottom: '10px' }}>
              Vertices &amp; Coordinates ({points.length})
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {points.map((pt) => (
                <span key={pt.id} className="badge">
                  {pt.label}: ({pt.x}, {pt.y})
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
