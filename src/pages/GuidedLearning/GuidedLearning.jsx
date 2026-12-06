import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ExternalLink, GraduationCap } from 'lucide-react';
import { LESSONS } from '../../data/lessons';
import ShapeViewer from '../../components/ShapeViewer/ShapeViewer';

export default function GuidedLearning() {
  const [lessonIdx, setLessonIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);

  const lesson = LESSONS[lessonIdx];
  const step = lesson.steps[stepIdx];

  const handleSelectLesson = (idx) => {
    setLessonIdx(idx);
    setStepIdx(0);
  };

  const showVertices = step.highlight === 'vertices';
  const showEdges = step.highlight === 'edges' || step.highlight === 'vertices';
  const showLabels = step.highlight === 'dimensions' || step.highlight === 'solid';
  const wireframe = step.highlight === 'edges';

  return (
    <div>
      <div className="page-header">
        <div>
          <span className="page-eyebrow">MODULE 9 • STEP-BY-STEP CURRICULUM</span>
          <h1 className="page-title">Guided Learning</h1>
          <p className="page-subtitle">
            Follow structured interactive lessons that visually highlight faces, edges, vertices, dimensions, formulas, nets, and AR workflows.
          </p>
        </div>
      </div>

      {/* Lesson Selector */}
      <div className="glass-panel" style={{ padding: '14px 16px', marginBottom: '20px' }}>
        <div className="chip-list">
          {LESSONS.map((l, idx) => (
            <button
              key={l.id}
              type="button"
              className={`chip-btn ${lessonIdx === idx ? 'active' : ''}`}
              onClick={() => handleSelectLesson(idx)}
            >
              {l.title}
            </button>
          ))}
        </div>
      </div>

      <div className="lab-grid">
        {/* Interactive 3D Lesson Viewport */}
        <div className="viewport-frame">
          <div className="viewport-hud-top">
            <span className="badge">
              <GraduationCap size={13} /> Step {stepIdx + 1} of {lesson.steps.length}: {step.title}
            </span>
            <span className="badge badge-emerald">{lesson.level} • {lesson.duration}</span>
          </div>

          <ShapeViewer
            shapeId={lesson.shapeId}
            dims={lesson.dims}
            color={lesson.color}
            wireframe={wireframe}
            showFaces={!wireframe}
            showEdges={showEdges}
            showVertices={showVertices}
            showLabels={showLabels}
            autoRotate={step.highlight === 'solid'}
          />
        </div>

        {/* Lesson Narrative & Navigation */}
        <div className="glass-panel" style={{ padding: '22px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <div style={{ fontSize: '0.78rem', color: 'var(--cyan)', fontFamily: 'var(--font-mono)' }}>
              {lesson.title.toUpperCase()}
            </div>
            <h2 style={{ fontSize: '1.25rem', color: '#fff', marginTop: 4 }}>{step.title}</h2>
          </div>

          {/* Step progress bar */}
          <div style={{ display: 'flex', gap: '4px' }}>
            {lesson.steps.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Jump to step ${i + 1}`}
                onClick={() => setStepIdx(i)}
                style={{
                  flex: 1,
                  height: 6,
                  borderRadius: 999,
                  border: 'none',
                  cursor: 'pointer',
                  background: i <= stepIdx ? 'var(--cyan)' : 'rgba(255,255,255,0.12)'
                }}
              />
            ))}
          </div>

          <p style={{ fontSize: '0.94rem', color: '#e2e8f0', lineHeight: 1.65 }}>{step.body}</p>

          {step.mathCallout && (
            <div className="formula-box">{step.mathCallout}</div>
          )}

          {step.actionLink && (
            <Link to={step.actionLink} className="btn btn-secondary">
              {step.actionLabel} <ExternalLink size={15} />
            </Link>
          )}

          <div style={{ marginTop: 'auto', paddingTop: 10, display: 'flex', justifyContent: 'space-between', gap: '10px' }}>
            <button
              type="button"
              className="btn btn-ghost"
              disabled={stepIdx === 0}
              onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
            >
              <ChevronLeft size={16} /> Previous
            </button>
            <button
              type="button"
              className="btn btn-primary"
              disabled={stepIdx >= lesson.steps.length - 1}
              onClick={() => setStepIdx((i) => Math.min(lesson.steps.length - 1, i + 1))}
            >
              Next Step <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
