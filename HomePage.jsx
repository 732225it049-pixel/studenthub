import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  UserPlus,
  Users,
  LayoutDashboard,
  ShieldCheck,
  Search,
  FileSpreadsheet,
  Database,
  Award,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { studentApi } from '../services/api';

export default function HomePage() {
  const [liveStats, setLiveStats] = useState(null);

  useEffect(() => {
    let active = true;
    studentApi
      .getDashboardStats()
      .then((data) => {
        if (active) setLiveStats(data);
      })
      .catch(() => {
        // Keep graceful fallback on landing page if backend is offline
      });
    return () => {
      active = false;
    };
  }, []);

  const features = [
    {
      icon: <UserPlus size={22} />,
      title: 'Comprehensive Registration',
      description:
        'Capture personal, academic, technical skills, projects, certifications, and developer profiles with real-time validation.',
    },
    {
      icon: <LayoutDashboard size={22} />,
      title: 'Live Academic Dashboard',
      description:
        'Monitor total enrollments, department distribution, year-wise counts, and recent registrations directly from PostgreSQL.',
    },
    {
      icon: <Search size={22} />,
      title: 'Smart Search & Filtering',
      description:
        'Instantly locate students by name or register number and filter records by department, year of study, or semester.',
    },
    {
      icon: <FileSpreadsheet size={22} />,
      title: 'One-Click CSV Export',
      description:
        'Export filtered or complete student rosters into clean CSV spreadsheets for administrative reporting.',
    },
    {
      icon: <Database size={22} />,
      title: 'PostgreSQL Persistence',
      description:
        'Reliable relational storage with unique register number enforcement and parameterized SQL queries.',
    },
    {
      icon: <ShieldCheck size={22} />,
      title: 'Profile & Record Control',
      description:
        'View organized student portfolios, update academic milestones, and safely manage records with confirmation prompts.',
    },
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#fff' }}>
      {/* Top Navigation */}
      <header className="home-navbar">
        <div className="home-nav-inner">
          <Link to="/" className="brand-logo">
            <div className="brand-icon">
              <GraduationCap size={21} />
            </div>
            <span>StudentHub</span>
          </Link>

          <nav className="home-nav-links">
            <a href="#features">Features</a>
            <a href="#about">About</a>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/students">Students</Link>
          </nav>

          <div className="home-nav-actions">
            <Link to="/dashboard" className="btn btn-outline btn-sm">
              Dashboard
            </Link>
            <Link to="/register" className="btn btn-teal btn-sm">
              Register Student
            </Link>
          </div>
        </div>
      </header>

      {/* Welcome Banner / Hero */}
      <section className="hero-section">
        <div className="hero-container">
          <div>
            <div className="hero-badge">
              <Award size={15} />
              <span>College Academic & Student Information Portal</span>
            </div>

            <h1 className="hero-title">
              Modern Student Records with <span>StudentHub</span>
            </h1>

            <p className="hero-subtitle">
              A full-stack Student Management System built for colleges and departments to
              register students, track academic progress, showcase technical portfolios, and
              analyze enrollment statistics in real time.
            </p>

            <div className="hero-actions">
              <Link to="/register" className="btn btn-teal">
                <UserPlus size={18} />
                Register Student
              </Link>
              <Link to="/students" className="btn btn-primary">
                <Users size={18} />
                View Students
              </Link>
              <Link to="/dashboard" className="btn btn-outline">
                Open Dashboard
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>

          <div className="hero-preview-card">
            <div className="hero-preview-header">
              <div>
                <div style={{ fontWeight: 700, color: 'var(--navy-900)', fontSize: '1.05rem' }}>
                  Live Portal Overview
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  Connected to PostgreSQL Database
                </div>
              </div>
              <span className="badge badge-teal">Active</span>
            </div>

            <div className="hero-preview-grid">
              <div className="hero-mini-stat">
                <div className="label">Registered Students</div>
                <div className="value">
                  {liveStats ? liveStats.totalStudents : '—'}
                </div>
              </div>
              <div className="hero-mini-stat">
                <div className="label">Departments</div>
                <div className="value">
                  {liveStats ? liveStats.totalDepartments : '—'}
                </div>
              </div>
              <div className="hero-mini-stat">
                <div className="label">Average CGPA</div>
                <div className="value">
                  {liveStats ? Number(liveStats.averageCgpa).toFixed(2) : '—'}
                </div>
              </div>
              <div className="hero-mini-stat">
                <div className="label">Recent Entries</div>
                <div className="value">
                  {liveStats ? liveStats.recentRegistrations?.length || 0 : '—'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="section-container">
        <div className="section-header">
          <span className="section-tag">Platform Capabilities</span>
          <h2>Everything Needed for Student Administration</h2>
          <p>
            Designed for faculty coordinators, department heads, and college administrators
            to manage student data effortlessly.
          </p>
        </div>

        <div className="features-grid">
          {features.map((item) => (
            <div key={item.title} className="feature-card">
              <div className="feature-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="section-container">
          <div className="about-grid">
            <div>
              <span className="section-tag">About The Project</span>
              <h2 style={{ fontSize: '1.9rem', marginBottom: 14 }}>
                Built for Real-World College Workflows
              </h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 18 }}>
                StudentHub – Student Management System centralizes student personal details,
                academic records, technical skills, completed projects, and certifications into
                one structured platform backed by Node.js, Express.js, and PostgreSQL.
              </p>
              <Link to="/students" className="btn btn-primary">
                Explore Student Directory
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="about-points">
              <div className="about-point">
                <CheckCircle2 size={20} style={{ color: 'var(--teal-600)', flexShrink: 0, marginTop: 2 }} />
                <div>
                  <strong style={{ color: 'var(--navy-900)' }}>Validated & Duplicate-Safe</strong>
                  <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                    Enforces unique register numbers, valid email/mobile formats, and CGPA bounds.
                  </div>
                </div>
              </div>

              <div className="about-point">
                <CheckCircle2 size={20} style={{ color: 'var(--teal-600)', flexShrink: 0, marginTop: 2 }} />
                <div>
                  <strong style={{ color: 'var(--navy-900)' }}>Full CRUD & Profile Views</strong>
                  <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                    Register, inspect complete profiles, edit details, and safely delete records.
                  </div>
                </div>
              </div>

              <div className="about-point">
                <CheckCircle2 size={20} style={{ color: 'var(--teal-600)', flexShrink: 0, marginTop: 2 }} />
                <div>
                  <strong style={{ color: 'var(--navy-900)' }}>Cloud-Ready Architecture</strong>
                  <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                    Configured for Render Static Site, Render Web Service, and Render PostgreSQL.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer" style={{ marginTop: 'auto' }}>
        <div className="footer-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="brand-icon">
              <GraduationCap size={19} />
            </div>
            <div>
              <div style={{ fontWeight: 700, color: '#ffffff' }}>
                StudentHub – Student Management System
              </div>
              <div style={{ fontSize: '0.84rem', color: '#94a3b8' }}>
                College Academic Project • React, Node.js, Express & PostgreSQL
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 20, fontSize: '0.88rem' }}>
            <Link to="/dashboard" style={{ color: '#cbd5e1' }}>Dashboard</Link>
            <Link to="/students" style={{ color: '#cbd5e1' }}>Students</Link>
            <Link to="/register" style={{ color: '#cbd5e1' }}>Register</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
