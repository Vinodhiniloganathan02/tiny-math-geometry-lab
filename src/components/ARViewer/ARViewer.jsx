import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { buildSolidGeometry } from '../../utils/geometryHelpers';
import { calculate3DShape, formatNumber } from '../../utils/geometryCalculations';
import { SHAPES_3D, getShapeById } from '../../data/shapes';

/**
 * Genuine WebXR immersive-ar + Hit-Test engine, paired with a truthful
 * interactive 3D fallback when WebXR is unavailable on the current device.
 */
export default function ARViewer({
  shapeId,
  dims,
  color,
  scaleFactor,
  rotationY,
  support,
  onSessionChange,
  onSelectShape
}) {
  const containerRef = useRef(null);
  const overlayRef = useRef(null);

  const xrSessionRef = useRef(null);
  const rendererRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const modelGroupRef = useRef(null);
  const meshRef = useRef(null);
  const edgesRef = useRef(null);
  const reticleRef = useRef(null);
  const hitTestSourceRef = useRef(null);
  const placedRef = useRef(false);

  const [inXR, setInXR] = useState(false);
  const [surfaceDetected, setSurfaceDetected] = useState(false);
  const [isPlaced, setIsPlaced] = useState(false);
  const [xrError, setXrError] = useState(null);

  // Keep latest props accessible inside XR render loop
  const scaleRef = useRef(scaleFactor);
  const rotYRef = useRef(rotationY);
  scaleRef.current = scaleFactor;
  rotYRef.current = rotationY;

  // Initialize Three.js WebGLRenderer + Scene + Reticle
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(
      55,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.05,
      50
    );
    camera.position.set(0, 1.1, 2.6);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.xr.enabled = true;
    rendererRef.current = renderer;
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambient);
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight.position.set(3, 6, 4);
    scene.add(dirLight);

    // Fallback tabletop grid (hidden during immersive WebXR session)
    const gridHelper = new THREE.GridHelper(6, 16, 0x00f0ff, 0x163163);
    gridHelper.position.y = -0.6;
    scene.add(gridHelper);

    // Surface hit-test reticle
    const reticleGeo = new THREE.RingGeometry(0.08, 0.115, 32).rotateX(-Math.PI / 2);
    const reticleMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff, side: THREE.DoubleSide });
    const reticle = new THREE.Mesh(reticleGeo, reticleMat);
    reticle.matrixAutoUpdate = false;
    reticle.visible = false;
    scene.add(reticle);
    reticleRef.current = reticle;

    // Placed object container
    const modelGroup = new THREE.Group();
    modelGroup.position.set(0, 0, 0);
    scene.add(modelGroup);
    modelGroupRef.current = modelGroup;

    // Fallback pointer drag rotation
    let dragging = false;
    let prevX = 0;
    let prevY = 0;
    const onPointerDown = (e) => {
      if (xrSessionRef.current) return;
      dragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerMove = (e) => {
      if (!dragging || xrSessionRef.current) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      modelGroup.rotation.y += dx * 0.01;
      modelGroup.rotation.x += dy * 0.01;
    };
    const onPointerUp = () => {
      dragging = false;
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container || !rendererRef.current) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    renderer.setAnimationLoop((_time, frame) => {
      gridHelper.visible = !renderer.xr.isPresenting;

      if (frame && renderer.xr.isPresenting && hitTestSourceRef.current) {
        const refSpace = renderer.xr.getReferenceSpace();
        const hits = frame.getHitTestResults(hitTestSourceRef.current);
        if (hits.length > 0 && refSpace) {
          const pose = hits[0].getPose(refSpace);
          if (pose) {
            reticle.visible = !placedRef.current;
            reticle.matrix.fromArray(pose.transform.matrix);
            setSurfaceDetected(true);
          }
        } else {
          reticle.visible = false;
          setSurfaceDetected(false);
        }
      }

      if (modelGroupRef.current) {
        const baseScale = renderer.xr.isPresenting ? 0.14 : 0.42;
        const s = baseScale * scaleRef.current;
        modelGroupRef.current.scale.set(s, s, s);
        if (renderer.xr.isPresenting) {
          modelGroupRef.current.rotation.y = THREE.MathUtils.degToRad(rotYRef.current);
        } else if (!dragging) {
          modelGroupRef.current.rotation.y = THREE.MathUtils.degToRad(rotYRef.current);
        }
      }

      renderer.render(scene, camera);
    });

    return () => {
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.setAnimationLoop(null);
      if (xrSessionRef.current) {
        xrSessionRef.current.end().catch(() => {});
      }
      reticleGeo.dispose();
      reticleMat.dispose();
      gridHelper.geometry.dispose();
      gridHelper.material.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Rebuild solid mesh whenever shape, dims, or color changes
  useEffect(() => {
    const group = modelGroupRef.current;
    if (!group) return;

    if (meshRef.current) {
      group.remove(meshRef.current);
      meshRef.current.geometry.dispose();
      meshRef.current.material.dispose();
    }
    if (edgesRef.current) {
      group.remove(edgesRef.current);
      edgesRef.current.geometry.dispose();
      edgesRef.current.material.dispose();
    }

    const geo = buildSolidGeometry(shapeId, dims);
    const mat = new THREE.MeshPhysicalMaterial({
      color,
      transparent: true,
      opacity: 0.84,
      roughness: 0.22,
      metalness: 0.15,
      side: THREE.DoubleSide
    });
    const mesh = new THREE.Mesh(geo, mat);

    const edgesGeo = new THREE.EdgesGeometry(geo, 18);
    const edgesMat = new THREE.LineBasicMaterial({ color: 0xe0f7ff });
    const edges = new THREE.LineSegments(edgesGeo, edgesMat);

    group.add(mesh);
    group.add(edges);
    meshRef.current = mesh;
    edgesRef.current = edges;
  }, [shapeId, dims, color]);

  const placeAtReticle = () => {
    if (!reticleRef.current || !modelGroupRef.current) return;
    if (!reticleRef.current.visible && !placedRef.current) return;
    const pos = new THREE.Vector3();
    const quat = new THREE.Quaternion();
    const scl = new THREE.Vector3();
    reticleRef.current.matrix.decompose(pos, quat, scl);
    modelGroupRef.current.position.copy(pos);
    modelGroupRef.current.visible = true;
    placedRef.current = true;
    setIsPlaced(true);
  };

  const resetPlacement = () => {
    placedRef.current = false;
    setIsPlaced(false);
    if (modelGroupRef.current) {
      if (rendererRef.current?.xr.isPresenting) {
        modelGroupRef.current.visible = false;
      } else {
        modelGroupRef.current.position.set(0, 0, 0);
        modelGroupRef.current.rotation.set(0, 0, 0);
      }
    }
  };

  const startWebXR = async () => {
    setXrError(null);
    if (!support.supported || !navigator.xr || !rendererRef.current) {
      setXrError(support.reason);
      return;
    }

    try {
      const sessionInit = {
        requiredFeatures: ['hit-test'],
        optionalFeatures: ['dom-overlay', 'local-floor']
      };
      if (overlayRef.current) {
        sessionInit.domOverlay = { root: overlayRef.current };
      }

      const session = await navigator.xr.requestSession('immersive-ar', sessionInit);
      xrSessionRef.current = session;
      placedRef.current = false;
      setIsPlaced(false);
      if (modelGroupRef.current) modelGroupRef.current.visible = false;

      rendererRef.current.xr.setReferenceSpaceType('local');
      await rendererRef.current.xr.setSession(session);

      const viewerSpace = await session.requestReferenceSpace('viewer');
      hitTestSourceRef.current = await session.requestHitTestSource({ space: viewerSpace });

      session.addEventListener('select', () => {
        if (!placedRef.current && reticleRef.current?.visible) {
          placeAtReticle();
        }
      });

      session.addEventListener('end', () => {
        xrSessionRef.current = null;
        hitTestSourceRef.current = null;
        placedRef.current = false;
        setIsPlaced(false);
        setSurfaceDetected(false);
        setInXR(false);
        if (modelGroupRef.current) {
          modelGroupRef.current.visible = true;
          modelGroupRef.current.position.set(0, 0, 0);
        }
        onSessionChange?.(false);
      });

      setInXR(true);
      onSessionChange?.(true);
    } catch (err) {
      setXrError(err?.message || 'Failed to initialize WebXR AR session.');
    }
  };

  const stopWebXR = async () => {
    if (xrSessionRef.current) {
      await xrSessionRef.current.end();
    }
  };

  const activeShape = getShapeById(shapeId);
  const calc = calculate3DShape(shapeId, dims);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {/* Three.js Canvas Mount */}
      <div ref={containerRef} style={{ width: '100%', height: '100%' }} />

      {/* WebXR DOM Overlay & Top HUD */}
      <div
        ref={overlayRef}
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '14px'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', pointerEvents: 'auto' }}>
            {inXR ? (
              <span className={`badge ${surfaceDetected ? 'badge-emerald' : 'badge-amber'}`}>
                {isPlaced
                  ? 'Object Anchored on Surface'
                  : surfaceDetected
                    ? 'Surface Detected — Tap Place'
                    : 'Scanning Real-World Surface...'}
              </span>
            ) : (
              <span className={`badge ${support.supported ? 'badge-emerald' : 'badge-amber'}`}>
                {support.supported
                  ? 'WebXR Ready — Click Start WebXR AR'
                  : 'WebXR Unavailable — Interactive 3D Fallback'}
              </span>
            )}
          </div>

          <div style={{ display: 'flex', gap: '8px', pointerEvents: 'auto' }}>
            {!inXR ? (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={startWebXR}
                disabled={!support.supported}
                title={support.supported ? 'Launch WebXR Immersive AR' : support.reason}
              >
                Start WebXR AR
              </button>
            ) : (
              <>
                {!isPlaced && (
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={placeAtReticle}
                    disabled={!surfaceDetected}
                  >
                    Place Solid Here
                  </button>
                )}
                <button type="button" className="btn btn-secondary btn-sm" onClick={resetPlacement}>
                  Reposition
                </button>
                <button type="button" className="btn btn-danger btn-sm" onClick={stopWebXR}>
                  Exit AR
                </button>
              </>
            )}
          </div>
        </div>

        {/* In-AR Measurement & Shape Switcher Overlay */}
        {inXR && (
          <div
            style={{
              pointerEvents: 'auto',
              background: 'rgba(5, 10, 24, 0.82)',
              border: '1px solid rgba(0, 240, 255, 0.35)',
              borderRadius: '12px',
              padding: '10px 12px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.82rem' }}>
              <strong style={{ color: '#00f0ff' }}>{activeShape.name}</strong>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', color: '#e2e8f0' }}>
                {calc.labels[0]?.label}: {formatNumber(calc.labels[0]?.value, 2)} {calc.labels[0]?.unit}
              </span>
            </div>
            <div style={{ display: 'flex', gap: '6px', overflowX: 'auto' }}>
              {SHAPES_3D.slice(0, 6).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={`chip-btn ${shapeId === s.id ? 'active' : ''}`}
                  onClick={() => onSelectShape?.(s.id)}
                >
                  {s.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {xrError && (
          <div
            style={{
              pointerEvents: 'auto',
              alignSelf: 'center',
              background: 'rgba(244, 63, 94, 0.2)',
              border: '1px solid rgba(244, 63, 94, 0.5)',
              color: '#fecdd3',
              padding: '8px 14px',
              borderRadius: '10px',
              fontSize: '0.84rem'
            }}
          >
            {xrError}
          </div>
        )}
      </div>
    </div>
  );
}
