import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Menu,
  X,
  Box,
  Camera,
  LayoutDashboard,
  Calculator,
  BookOpen,
  Info
} from 'lucide-react';
import './Navbar.css';

export default function Navbar({ sidebarOpen, onToggleSidebar }) {
  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          type="button"
          className="nav-icon-btn"
          onClick={onToggleSidebar}
          aria-label={sidebarOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <NavLink to="/" className="navbar-brand">
          <img src={`${import.meta.env.BASE_URL}icons/logo.svg`} alt="Geometry Lab Logo" className="brand-logo" />
          <div>
            <span className="brand-title">GEOMETRY LAB</span>
            <span className="brand-tag">AR MATHEMATICS STUDIO</span>
          </div>
        </NavLink>
      </div>

      <nav className="navbar-links" aria-label="Primary quick links">
        <NavLink to="/dashboard" className={({ isActive }) => `nav-pill ${isActive ? 'active' : ''}`}>
          <LayoutDashboard size={15} />
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/explorer" className={({ isActive }) => `nav-pill ${isActive ? 'active' : ''}`}>
          <Box size={15} />
          <span>3D Explorer</span>
        </NavLink>
        <NavLink to="/ar-lab" className={({ isActive }) => `nav-pill nav-pill-ar ${isActive ? 'active' : ''}`}>
          <Camera size={15} />
          <span>AR Lab</span>
        </NavLink>
        <NavLink to="/calculator" className={({ isActive }) => `nav-pill ${isActive ? 'active' : ''}`}>
          <Calculator size={15} />
          <span>Calculator</span>
        </NavLink>
        <NavLink to="/learn" className={({ isActive }) => `nav-pill ${isActive ? 'active' : ''}`}>
          <BookOpen size={15} />
          <span>Learn</span>
        </NavLink>
        <NavLink to="/about" className={({ isActive }) => `nav-pill ${isActive ? 'active' : ''}`}>
          <Info size={15} />
          <span>About</span>
        </NavLink>
      </nav>
    </header>
  );
}
