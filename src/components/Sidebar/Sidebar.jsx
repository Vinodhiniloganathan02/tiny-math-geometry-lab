import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Home,
  LayoutDashboard,
  Box,
  Camera,
  Sparkles,
  Scissors,
  Layers,
  Sigma,
  Compass,
  Trophy,
  GraduationCap,
  Calculator,
  Info
} from 'lucide-react';
import './Sidebar.css';

export const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/explorer', label: '3D Geometry Explorer', icon: Box },
  { to: '/ar-lab', label: 'Augmented Reality Lab', icon: Camera, highlight: true },
  { to: '/transform', label: '2D → 3D Transform', icon: Sparkles },
  { to: '/cross-sections', label: 'Cross-Section Explorer', icon: Scissors },
  { to: '/nets', label: '3D Net Visualizer', icon: Layers },
  { to: '/formulas', label: 'Formula Lab', icon: Sigma },
  { to: '/construction', label: 'Construction Lab', icon: Compass },
  { to: '/quiz', label: 'Quiz Arena', icon: Trophy },
  { to: '/learn', label: 'Guided Learning', icon: GraduationCap },
  { to: '/calculator', label: 'Geometry Calculator', icon: Calculator },
  { to: '/about', label: 'About & Compatibility', icon: Info }
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && <div className="sidebar-backdrop" onClick={onClose} aria-hidden="true" />}
      <aside className={`sidebar ${open ? 'open' : ''}`} aria-label="Laboratory Modules">
        <div className="sidebar-section-label">LAB MODULES</div>
        <nav className="sidebar-nav">
          {NAV_ITEMS.map(({ to, label, icon: Icon, highlight }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={onClose}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? 'active' : ''} ${highlight ? 'sidebar-ar' : ''}`
              }
            >
              <Icon size={17} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-status-dot" />
          <span>WebGL 2.0 + WebXR Engine</span>
        </div>
      </aside>
    </>
  );
}
