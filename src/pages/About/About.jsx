import React, { useEffect, useState } from 'react';
import { CheckCircle2, AlertTriangle, Cpu, ShieldCheck, Globe } from 'lucide-react';
import useAR from '../../hooks/useAR';

export default function About() {
  const { support } = useAR();
  const [webglInfo, setWebglInfo] = useState({ supported: false, renderer: 'Checking...' });

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (gl) {
        const dbg = gl.getExtension('WEBGL_debug_renderer_info');
        const renderer = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : 'Standard WebGL Context';
        setWebglInfo({ supported: true, renderer });
      } else {
        setWebglInfo({ supported: false, renderer: 'Unavailable' });
      }
    } catch {
      setWebglInfo({ supported: false, renderer: 'Unavailable' });
    }
  }, []);

  return (
    <div>
      <div className="page-header">
        <div>
          <span className="page-eyebrow">SYSTEM ARCHITECTURE &amp; DIAGNOSTICS</span>
          <h1 className="page-title">About GEOMETRY LAB</h1>
          <p className="page-subtitle">
            An interactive WebGL + WebXR mathematics laboratory engineered for spatial understanding from school-level geometry to advanced solids.
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
        <div className="glass-card">
          <h2 style={{ fontSize: '1.1rem', color: '#fff', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Cpu size={18} color="var(--cyan)" /> Live Device &amp; Browser Diagnostics
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.9rem' }}>
            <div className="metric-tile" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>WebGL 3D Rendering</span>
              {webglInfo.supported ? (
                <span className="badge badge-emerald"><CheckCircle2 size={13} /> Active</span>
              ) : (
                <span className="badge badge-rose"><AlertTriangle size={13} /> Unavailable</span>
              )}
            </div>
            <div className="metric-tile" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>WebXR Immersive AR</span>
              {support.checking ? (
                <span className="badge">Checking</span>
              ) : support.supported ? (
                <span className="badge badge-emerald"><CheckCircle2 size={13} /> Supported</span>
              ) : (
                <span className="badge badge-amber"><AlertTriangle size={13} /> Not Supported Here</span>
              )}
            </div>
            <div className="metric-tile" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>Secure Context (HTTPS / localhost)</span>
              {window.isSecureContext ? (
                <span className="badge badge-emerald"><ShieldCheck size={13} /> Secure</span>
              ) : (
                <span className="badge badge-rose">Insecure Origin</span>
              )}
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              <strong>GPU Renderer:</strong> {webglInfo.renderer}
              <br />
              <strong>AR Diagnostic:</strong> {support.reason}
            </div>
          </div>
        </div>

        <div className="glass-card">
          <h2 style={{ fontSize: '1.1rem', color: '#fff', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Globe size={18} color="var(--cyan)" /> WebXR Compatibility Matrix
          </h2>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', paddingLeft: '18px', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            <li>
              <strong style={{ color: '#fff' }}>Android Chrome / Edge (ARCore-capable devices):</strong> Full WebXR
              <code style={{ color: 'var(--cyan)' }}> immersive-ar</code> + Hit-Test surface detection + DOM Overlay controls.
            </li>
            <li>
              <strong style={{ color: '#fff' }}>Desktop Chrome / Edge / Firefox:</strong> Full WebGL 3D modules work at 60 FPS; WebXR AR requires AR-capable hardware or WebXR Emulator extension, otherwise automatically presents the honest 3D Tabletop Fallback.
            </li>
            <li>
              <strong style={{ color: '#fff' }}>iOS Safari:</strong> Apple Safari does not natively expose WebXR Hit Test; the AR Lab detects this accurately and offers Camera-Assisted Calibration / Interactive 3D Inspection without misrepresenting support.
            </li>
            <li>
              <strong style={{ color: '#fff' }}>HTTPS Requirement:</strong> Browsers require HTTPS (or <code>localhost</code>) for both <code>navigator.mediaDevices.getUserMedia</code> and <code>navigator.xr</code>.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
