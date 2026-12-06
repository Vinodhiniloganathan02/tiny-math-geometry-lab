import React from 'react';
import './LoadingScreen.css';

export default function LoadingScreen({ label = 'Initializing 3D Geometry Engine...' }) {
  return (
    <div className="loading-screen" role="status" aria-live="polite">
      <div className="loading-cube-spinner" aria-hidden="true">
        <div className="spinner-ring" />
        <div className="spinner-core" />
      </div>
      <p className="loading-label">{label}</p>
    </div>
  );
}
