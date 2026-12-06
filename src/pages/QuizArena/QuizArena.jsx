import React, { useEffect, useMemo, useState } from 'react';
import { Trophy, Clock, CheckCircle2, XCircle, RotateCcw, ArrowRight } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../../data/quizQuestions';

const LEVELS = [
  { id: 'all', label: 'All Levels' },
  { id: 'easy', label: 'Easy' },
  { id: 'medium', label: 'Medium' },
  { id: 'difficult', label: 'Difficult' }
];

const QUESTION_SECONDS = 30;

export default function QuizArena() {
  const [level, setLevel] = useState('all');
  const [timedMode, setTimedMode] = useState(true);
  const [started, setStarted] = useState(false);

  const [index, setIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(QUESTION_SECONDS);
  const [finished, setFinished] = useState(false);

  const pool = useMemo(() => {
    if (level === 'all') return QUIZ_QUESTIONS;
    return QUIZ_QUESTIONS.filter((q) => q.level === level);
  }, [level]);

  const current = pool[index];

  useEffect(() => {
    if (!started || finished || !timedMode || selectedOption !== null) return;
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timer);
          setSelectedOption(-1); // Timed out
          setAnswers((prev) => [
            ...prev,
            { questionId: current.id, chosen: -1, correct: false }
          ]);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [started, finished, timedMode, selectedOption, current]);

  const startQuiz = () => {
    setStarted(true);
    setIndex(0);
    setSelectedOption(null);
    setAnswers([]);
    setTimeLeft(QUESTION_SECONDS);
    setFinished(false);
  };

  const handleSelectOption = (optIdx) => {
    if (selectedOption !== null) return;
    setSelectedOption(optIdx);
    const isCorrect = optIdx === current.correctIndex;
    setAnswers((prev) => [
      ...prev,
      { questionId: current.id, chosen: optIdx, correct: isCorrect }
    ]);
  };

  const handleNext = () => {
    if (index + 1 >= pool.length) {
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setSelectedOption(null);
    setTimeLeft(QUESTION_SECONDS);
  };

  const score = answers.filter((a) => a.correct).length;

  return (
    <div>
      <div className="page-header">
        <div>
          <span className="page-eyebrow">MODULE 8 • KNOWLEDGE CHALLENGE</span>
          <h1 className="page-title">Quiz Arena</h1>
          <p className="page-subtitle">
            Test your command of 2D/3D formulas, cross-sections, nets, and spatial reasoning with timed challenges and step-by-step explanations.
          </p>
        </div>
      </div>

      {!started ? (
        <div className="glass-panel" style={{ padding: '28px', maxWidth: 680, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Trophy size={28} color="var(--cyan)" />
            <div>
              <h2 style={{ fontSize: '1.25rem', color: '#fff' }}>Configure Challenge</h2>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                {pool.length} questions ready in selected difficulty
              </p>
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '8px' }}>Difficulty Level</div>
            <div className="chip-list">
              {LEVELS.map((lv) => (
                <button
                  key={lv.id}
                  type="button"
                  className={`chip-btn ${level === lv.id ? 'active' : ''}`}
                  onClick={() => setLevel(lv.id)}
                >
                  {lv.label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', borderRadius: 10, background: 'rgba(5, 12, 30, 0.72)' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>Timed Challenge (30s / question)</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Disable for relaxed untimed study.</div>
            </div>
            <button
              type="button"
              className={`btn btn-sm ${timedMode ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setTimedMode((t) => !t)}
            >
              {timedMode ? 'Timed ON' : 'Untimed'}
            </button>
          </div>

          <button type="button" className="btn btn-primary" onClick={startQuiz}>
            Start Quiz ({pool.length} Questions) <ArrowRight size={16} />
          </button>
        </div>
      ) : finished ? (
        <div className="glass-panel" style={{ padding: '30px', maxWidth: 740, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ textAlign: 'center' }}>
            <Trophy size={40} color="var(--cyan)" style={{ marginBottom: 8 }} />
            <h2 style={{ fontSize: '1.6rem', color: '#fff' }}>Challenge Complete!</h2>
            <p style={{ fontSize: '1.1rem', color: 'var(--cyan)', fontFamily: 'var(--font-mono)', marginTop: 6 }}>
              Score: {score} / {pool.length} ({Math.round((score / pool.length) * 100)}%)
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {pool.map((q, i) => {
              const ans = answers[i];
              return (
                <div
                  key={q.id}
                  style={{
                    padding: '12px 14px',
                    borderRadius: 10,
                    background: 'rgba(5, 12, 30, 0.72)',
                    border: `1px solid ${ans?.correct ? 'rgba(16,185,129,0.4)' : 'rgba(244,63,94,0.4)'}`
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, fontWeight: 600, fontSize: '0.9rem' }}>
                    <span>{i + 1}. {q.question}</span>
                    {ans?.correct ? <CheckCircle2 size={18} color="var(--emerald)" /> : <XCircle size={18} color="var(--rose)" />}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: 6 }}>
                    <strong style={{ color: 'var(--cyan)' }}>Answer:</strong> {q.options[q.correctIndex]} — {q.explanation}
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
            <button type="button" className="btn btn-primary" onClick={startQuiz}>
              <RotateCcw size={15} /> Retry Quiz
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => setStarted(false)}>
              Change Difficulty
            </button>
          </div>
        </div>
      ) : (
        <div className="glass-panel" style={{ padding: '26px', maxWidth: 740, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {/* Progress & Timer */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <span className="badge">
              Question {index + 1} / {pool.length} • {current.topic} ({current.level.toUpperCase()})
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.88rem', color: 'var(--emerald)' }}>
                Score: {score}
              </span>
              {timedMode && (
                <span className={`badge ${timeLeft <= 7 ? 'badge-rose' : ''}`}>
                  <Clock size={13} /> {timeLeft}s
                </span>
              )}
            </div>
          </div>

          {/* Progress Bar */}
          <div style={{ height: 6, borderRadius: 999, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
            <div
              style={{
                width: `${((index + (selectedOption !== null ? 1 : 0)) / pool.length) * 100}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #00f0ff, #3b82f6)',
                transition: 'width 0.25s ease'
              }}
            />
          </div>

          <h2 style={{ fontSize: '1.2rem', color: '#fff' }}>{current.question}</h2>

          <div style={{ display: 'grid', gap: '10px' }}>
            {current.options.map((opt, optIdx) => {
              const isChosen = selectedOption === optIdx;
              const isCorrect = optIdx === current.correctIndex;
              let borderColor = 'rgba(59, 130, 246, 0.28)';
              let bg = 'rgba(8, 17, 40, 0.8)';

              if (selectedOption !== null) {
                if (isCorrect) {
                  borderColor = '#10b981';
                  bg = 'rgba(16, 185, 129, 0.16)';
                } else if (isChosen) {
                  borderColor = '#f43f5e';
                  bg = 'rgba(244, 63, 94, 0.16)';
                }
              }

              return (
                <button
                  key={optIdx}
                  type="button"
                  disabled={selectedOption !== null}
                  onClick={() => handleSelectOption(optIdx)}
                  style={{
                    textAlign: 'left',
                    padding: '13px 16px',
                    borderRadius: 11,
                    border: `1px solid ${borderColor}`,
                    background: bg,
                    color: '#fff',
                    fontSize: '0.94rem',
                    cursor: selectedOption === null ? 'pointer' : 'default',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <span>
                    <strong style={{ color: 'var(--cyan)', marginRight: 10 }}>
                      {String.fromCharCode(65 + optIdx)}.
                    </strong>
                    {opt}
                  </span>
                  {selectedOption !== null && isCorrect && <CheckCircle2 size={18} color="#10b981" />}
                  {selectedOption !== null && isChosen && !isCorrect && <XCircle size={18} color="#f43f5e" />}
                </button>
              );
            })}
          </div>

          {selectedOption !== null && (
            <div
              style={{
                padding: '14px 16px',
                borderRadius: 10,
                background: 'rgba(0, 240, 255, 0.08)',
                border: '1px solid rgba(0, 240, 255, 0.28)'
              }}
            >
              <div style={{ fontWeight: 700, marginBottom: 4, color: selectedOption === current.correctIndex ? 'var(--emerald)' : '#fda4af' }}>
                {selectedOption === -1
                  ? 'Time Expired!'
                  : selectedOption === current.correctIndex
                    ? 'Correct!'
                    : 'Not Quite Right'}
              </div>
              <p style={{ fontSize: '0.88rem', color: '#e2e8f0' }}>{current.explanation}</p>
              <div style={{ marginTop: 12, display: 'flex', justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-primary btn-sm" onClick={handleNext}>
                  {index + 1 >= pool.length ? 'View Final Results' : 'Next Question'} <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
