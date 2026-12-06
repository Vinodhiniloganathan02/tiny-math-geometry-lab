import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Camera, AlertTriangle, CheckCircle2, RotateCcw, Video, VideoOff } from 'lucide-react';
import { SHAPES_3D, getShapeById, getDefaultDimensions } from '../../data/shapes';
import useAR from '../../hooks/useAR';
import ARViewer from '../../components/ARViewer/ARViewer';
import DimensionControls from '../../components/DimensionControls/DimensionControls';
import MeasurementPanel from '../../components/MeasurementPanel/MeasurementPanel';

export default function ARLab() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initial = searchParams.get('shape') || 'cube';

  const [shapeId, setShapeId] = useState(() => getShapeById(initial).id);
  const [dims, setDims] = useState(() => getDefaultDimensions(initial));
  const [color, setColor] = useState(() => getShapeById(initial).accent);
  const [scaleFactor, setScaleFactor] = useState(1.0);
  const [rotationY, setRotationY] = useState(25);
  const [inXR, setInXR] = useState(false);

  // Camera permission test / reference backdrop (explicitly labeled when WebXR is absent)
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [cameraBackdropOn, setCameraBackdropOn] = useState(false);

  const { support, cameraState, requestCameraPermission } = useAR();
  const shape = getShapeById(shapeId);

  const stopCameraStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraBackdropOn(false);
  };

  useEffect(() => {
    return () => stopCameraStream();
  }, []);

  const handleToggleCameraCheck = async () => {
    if (cameraBackdropOn) {
      stopCameraStream();
      return;
    }
    const stream = await requestCameraPermission();
    if (stream && videoRef.current) {
      streamRef.current = stream;
      videoRef.current.srcObject = stream;
      await videoRef.current.play().catch(() => {});
      setCameraBackdropOn(true);
    }
  };

  const handleSelectShape = (id) => {
    const next = getShapeById(id);
    setShapeId(next.id);
    setDims(getDefaultDimensions(next.id));
    setColor(next.accent);
    setSearchParams({ shape: next.id });
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <span className="page-eyebrow">MODULE 2 • WEBXR AUGMENTED REALITY</span>
          <h1 className="page-title">Augmented Reality Lab</h1>
          <p className="page-subtitle">
            Detect real-world surfaces with the WebXR Hit Test API, anchor 3D geometric solids in physical space, and inspect live measurements.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-secondary" onClick={handleToggleCameraCheck}>
            {cameraBackdropOn ? <VideoOff size={16} /> : <Video size={16} />}
            {cameraBackdropOn ? 'Stop Camera Feed' : 'Test / Enable Camera'}
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              setScaleFactor(1.0);
              setRotationY(25);
              setDims(getDefaultDimensions(shapeId));
            }}
          >
            <RotateCcw size={16} /> Reset Transforms
          </button>
        </div>
      </div>

      {/* Honest Device & Browser Compatibility Banner */}
      <div
        className="glass-panel"
        style={{
          padding: '14px 18px',
          marginBottom: '18px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          borderColor: support.supported ? 'rgba(16, 185, 129, 0.35)' : 'rgba(245, 158, 11, 0.35)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {support.supported ? (
            <CheckCircle2 size={20} color="var(--emerald)" />
          ) : (
            <AlertTriangle size={20} color="var(--amber)" />
          )}
          <div>
            <div style={{ fontWeight: 600, fontSize: '0.94rem', color: '#fff' }}>
              {support.checking
                ? 'Checking WebXR Hardware & Browser Support...'
                : support.supported
                  ? 'WebXR Immersive AR + Hit Testing Ready'
                  : 'WebXR Immersive AR Not Supported on This Device/Browser'}
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              {support.reason}{' '}
              {!support.supported &&
                'Using the Interactive 3D Tabletop Fallback below (not claiming spatial surface tracking). For full WebXR AR, open on Android Chrome with ARCore.'}
            </div>
          </div>
        </div>

        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>
          Camera:{' '}
          <strong style={{ color: cameraState.status === 'granted' ? 'var(--emerald)' : 'var(--cyan)' }}>
            {cameraState.status.toUpperCase()}
          </strong>
        </div>
      </div>

      {cameraState.error && (
        <div
          className="glass-panel"
          style={{
            padding: '10px 16px',
            marginBottom: '16px',
            borderColor: 'rgba(244, 63, 94, 0.45)',
            color: '#fecdd3',
            fontSize: '0.86rem'
          }}
        >
          <Camera size={15} style={{ verticalAlign: 'middle', marginRight: 8 }} />
          {cameraState.error}
        </div>
      )}

      {/* Object Selector */}
      <div className="glass-panel" style={{ padding: '14px 16px', marginBottom: '20px' }}>
        <div className="chip-list">
          {SHAPES_3D.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`chip-btn ${shapeId === item.id ? 'active' : ''}`}
              onClick={() => handleSelectShape(item.id)}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>

      <div className="lab-grid">
        {/* AR / Fallback Viewport */}
        <div className="viewport-frame" style={{ background: '#030816' }}>
          <video
            ref={videoRef}
            playsInline
            muted
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: cameraBackdropOn && !inXR ? 0.45 : 0,
              pointerEvents: 'none'
            }}
          />
          {cameraBackdropOn && !inXR && (
            <div
              style={{
                position: 'absolute',
                bottom: 12,
                left: 12,
                zIndex: 8,
                fontSize: '0.75rem',
                fontFamily: 'var(--font-mono)',
                background: 'rgba(4, 9, 24, 0.85)',
                border: '1px solid rgba(245, 158, 11, 0.45)',
                color: '#fcd34d',
                padding: '4px 10px',
                borderRadius: '8px'
              }}
            >
              Camera Reference Preview Only (No WebXR Spatial Tracking)
            </div>
          )}

          <ARViewer
            shapeId={shapeId}
            dims={dims}
            color={color}
            scaleFactor={scaleFactor}
            rotationY={rotationY}
            support={support}
            onSessionChange={setInXR}
            onSelectShape={handleSelectShape}
          />
        </div>

        {/* Right Controls */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="glass-panel" style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <h3 style={{ fontSize: '1rem', color: '#fff' }}>AR Placement &amp; Transform</h3>

            <div className="control-group">
              <div className="control-label-row">
                <span>Scale Multiplier</span>
                <span className="control-value">{scaleFactor.toFixed(2)}×</span>
              </div>
              <input
                type="range"
                min={0.3}
                max={2.2}
                step={0.05}
                value={scaleFactor}
                onChange={(e) => setScaleFactor(parseFloat(e.target.value))}
              />
            </div>

            <div className="control-group">
              <div className="control-label-row">
                <span>Rotation Angle (Y)</span>
                <span className="control-value">{rotationY}°</span>
              </div>
              <input
                type="range"
                min={0}
                max={360}
                step={5}
                value={rotationY}
                onChange={(e) => setRotationY(parseInt(e.target.value, 10))}
              />
            </div>

            <DimensionControls
              shape={shape}
              dims={dims}
              onChangeDim={(k, v) => setDims((prev) => ({ ...prev, [k]: v }))}
              onResetDims={() => setDims(getDefaultDimensions(shapeId))}
              color={color}
              onChangeColor={setColor}
            />
          </div>

          <div className="glass-panel" style={{ padding: '18px' }}>
            <MeasurementPanel shape={shape} dims={dims} compact />
          </div>
        </div>
      </div>
    </div>
  );
}
