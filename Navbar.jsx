import React from 'react';

const MedIcon = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
    <rect width="28" height="28" rx="8" fill="url(#medGrad)"/>
    <path d="M14 6v16M6 14h16" stroke="white" strokeWidth="3" strokeLinecap="round"/>
    <defs>
      <linearGradient id="medGrad" x1="0" y1="0" x2="28" y2="28">
        <stop stopColor="#0a6cdc"/>
        <stop offset="1" stopColor="#00bfa5"/>
      </linearGradient>
    </defs>
  </svg>
);

const SunIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/>
    <line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/>
    <line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
  </svg>
);

const MoonIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
  </svg>
);

const HomeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    <polyline points="9,22 9,12 15,12 15,22"/>
  </svg>
);

export default function Navbar({ page, setPage, darkMode, setDarkMode }) {
  return (
    <nav className="navbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }} onClick={() => setPage('home')}>
        <MedIcon />
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '20px', color: 'var(--blue)' }}>
          Med<span style={{ color: 'var(--teal)' }}>Assist</span>
        </span>
        <span style={{ fontSize: '11px', color: 'var(--gray-400)', display: 'none', marginLeft: '4px' }}
          className="tagline">Smart Health Companion</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        {page !== 'home' && (
          <button
            onClick={() => setPage('home')}
            className="btn-outline"
            style={{ padding: '8px 16px', fontSize: '13px' }}
          >
            <HomeIcon /> Home
          </button>
        )}
        <button
          onClick={() => setDarkMode(!darkMode)}
          style={{
            width: '38px', height: '38px',
            borderRadius: '50%',
            border: '1.5px solid var(--gray-200)',
            background: 'var(--white)',
            color: 'var(--gray-600)',
            cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'var(--transition)'
          }}
          title={darkMode ? 'Light mode' : 'Dark mode'}
        >
          {darkMode ? <SunIcon /> : <MoonIcon />}
        </button>
      </div>
    </nav>
  );
}
