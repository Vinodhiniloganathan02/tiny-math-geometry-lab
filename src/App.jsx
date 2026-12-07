import React, { Suspense, lazy, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Sidebar from './components/Sidebar/Sidebar';
import LoadingScreen from './components/LoadingScreen/LoadingScreen';

const Home = lazy(() => import('./pages/Home/Home'));
const Dashboard = lazy(() => import('./pages/Dashboard/Dashboard'));
const GeometryExplorer = lazy(() => import('./pages/GeometryExplorer/GeometryExplorer'));
const ARLab = lazy(() => import('./pages/ARLab/ARLab'));
const TransformationLab = lazy(() => import('./pages/TransformationLab/TransformationLab'));
const CrossSectionLab = lazy(() => import('./pages/CrossSectionLab/CrossSectionLab'));
const NetVisualizer = lazy(() => import('./pages/NetVisualizer/NetVisualizer'));
const FormulaLab = lazy(() => import('./pages/FormulaLab/FormulaLab'));
const ConstructionLab = lazy(() => import('./pages/ConstructionLab/ConstructionLab'));
const QuizArena = lazy(() => import('./pages/QuizArena/QuizArena'));
const GuidedLearning = lazy(() => import('./pages/GuidedLearning/GuidedLearning'));
const Calculator = lazy(() => import('./pages/Calculator/Calculator'));
const About = lazy(() => import('./pages/About/About'));

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || 'Unexpected rendering error.' };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="glass-panel" style={{ padding: '28px', maxWidth: 620, margin: '48px auto' }}>
          <h2 style={{ color: '#fda4af', marginBottom: 8 }}>Laboratory Module Error</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 16 }}>{this.state.message}</p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => this.setState({ hasError: false, message: '' })}
          >
            Reload Module
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <div className="app-shell">
        <Navbar
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen((o) => !o)}
        />

        <div className="app-body sidebar-pinned">
          <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
          <main className="main-content">
            <AppErrorBoundary>
              <Suspense fallback={<LoadingScreen label="Loading Geometry Lab Module..." />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/explorer" element={<GeometryExplorer />} />
                  <Route path="/ar-lab" element={<ARLab />} />
                  <Route path="/transform" element={<TransformationLab />} />
                  <Route path="/cross-sections" element={<CrossSectionLab />} />
                  <Route path="/nets" element={<NetVisualizer />} />
                  <Route path="/formulas" element={<FormulaLab />} />
                  <Route path="/construction" element={<ConstructionLab />} />
                  <Route path="/quiz" element={<QuizArena />} />
                  <Route path="/learn" element={<GuidedLearning />} />
                  <Route path="/calculator" element={<Calculator />} />
                  <Route path="/about" element={<About />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </Suspense>
            </AppErrorBoundary>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}
