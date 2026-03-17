import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import FloatingAssistant from './components/FloatingAssistant';
import HomePage from './pages/HomePage';
import DiagnosePage from './pages/DiagnosePage';
import ResultsPage from './pages/ResultsPage';
import DetailsPage from './pages/DetailsPage';
import { loadDiseaseDatabase } from './utils/prediction';
import './styles/global.css';

export default function App() {
  const [page, setPage] = useState('home');
  const [darkMode, setDarkMode] = useState(false);
  const [userInfo, setUserInfo] = useState({ name: '', age: '' });
  const [database, setDatabase] = useState([]);
  const [dbLoading, setDbLoading] = useState(true);
  const [dbError, setDbError] = useState('');
  const [results, setResults] = useState([]);
  const [selectedDisease, setSelectedDisease] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    loadDiseaseDatabase()
      .then(data => { setDatabase(data); setDbLoading(false); })
      .catch(() => { setDbError('Failed to load health database. Please refresh.'); setDbLoading(false); });
  }, []);

  const navigateTo = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (dbLoading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '20px', background: 'linear-gradient(135deg, #020d1f 0%, #061a3a 100%)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
          <svg width="40" height="40" viewBox="0 0 28 28" fill="none">
            <rect width="28" height="28" rx="8" fill="url(#g2)"/>
            <path d="M14 6v16M6 14h16" stroke="white" strokeWidth="3" strokeLinecap="round"/>
            <defs>
              <linearGradient id="g2" x1="0" y1="0" x2="28" y2="28">
                <stop stopColor="#0a6cdc"/><stop offset="1" stopColor="#00bfa5"/>
              </linearGradient>
            </defs>
          </svg>
          <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '28px', color: 'white' }}>
            Med<span style={{ color: '#00bfa5' }}>Assist</span>
          </span>
        </div>
        <div className="spinner" style={{ borderTopColor: '#00bfa5', borderColor: 'rgba(255,255,255,0.15)' }} />
        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '15px' }}>Loading health database...</p>
      </div>
    );
  }

  if (dbError) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
        <div className="glass-card" style={{ padding: '40px', maxWidth: '400px', textAlign: 'center' }}>
          <div style={{ fontSize: '40px', marginBottom: '16px' }}>⚠️</div>
          <h2 style={{ fontFamily: 'var(--font-display)', marginBottom: '12px' }}>Connection Issue</h2>
          <p style={{ color: 'var(--gray-600)', marginBottom: '20px' }}>{dbError}</p>
          <button className="btn-primary" onClick={() => window.location.reload()}>Refresh Page</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar page={page} setPage={navigateTo} darkMode={darkMode} setDarkMode={setDarkMode} />

      <main>
        {page === 'home' && (
          <HomePage userInfo={userInfo} setUserInfo={setUserInfo} setPage={navigateTo} />
        )}
        {page === 'diagnose' && (
          <DiagnosePage
            userInfo={userInfo}
            database={database}
            setResults={setResults}
            setPage={navigateTo}
          />
        )}
        {page === 'results' && (
          <ResultsPage
            results={results}
            userInfo={userInfo}
            setPage={navigateTo}
            setSelectedDisease={setSelectedDisease}
          />
        )}
        {page === 'details' && selectedDisease && (
          <DetailsPage
            disease={selectedDisease}
            setPage={navigateTo}
            userInfo={userInfo}
          />
        )}
      </main>

      <FloatingAssistant />
    </div>
  );
}
