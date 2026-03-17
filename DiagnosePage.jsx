import React, { useState, useMemo } from 'react';
import { ALL_SYMPTOMS, predictDiseases } from '../utils/prediction';

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

const XIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

export default function DiagnosePage({ userInfo, database, setResults, setPage }) {
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [search, setSearch] = useState('');
  const [severity, setSeverity] = useState('');
  const [days, setDays] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const filteredSymptoms = useMemo(() =>
    ALL_SYMPTOMS.filter(s => s.toLowerCase().includes(search.toLowerCase())),
    [search]
  );

  const toggleSymptom = (s) => {
    setSelectedSymptoms(prev =>
      prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]
    );
    setErrors(p => ({...p, symptoms: ''}));
  };

  const progress = Math.round(
    ((selectedSymptoms.length > 0 ? 33 : 0) +
     (severity ? 33 : 0) +
     (days ? 34 : 0))
  );

  const handleAnalyze = async () => {
    const newErrors = {};
    if (selectedSymptoms.length < 2) newErrors.symptoms = 'Please select at least 2 symptoms';
    if (!severity) newErrors.severity = 'Please select severity level';
    if (!days || days < 1) newErrors.days = 'Please enter number of days (minimum 1)';
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }

    setLoading(true);
    await new Promise(r => setTimeout(r, 1800));

    const results = predictDiseases({
      symptoms: selectedSymptoms,
      age: userInfo.age,
      severity,
      days,
      database
    });
    setResults(results);
    setLoading(false);
    setPage('results');
  };

  if (loading) {
    return (
      <div style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '24px' }}>
        <div className="spinner" style={{ width: '60px', height: '60px', borderWidth: '5px' }} />
        <div style={{ textAlign: 'center' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 700, color: 'var(--blue)', marginBottom: '8px' }}>
            Analyzing your symptoms...
          </h3>
          <p style={{ color: 'var(--gray-400)', fontSize: '15px' }}>
            Matching against 220+ health conditions for you ✨
          </p>
        </div>
        <div style={{ width: '280px' }}>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: '75%', animation: 'shimmer 1.5s infinite' }} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: '36px' }}>
          <p style={{ color: 'var(--teal)', fontWeight: 500, fontSize: '13px', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '8px' }}>
            Health Check
          </p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '32px', fontWeight: 800, color: 'var(--navy)', marginBottom: '6px' }}>
            How are you feeling, {userInfo.name}? 💙
          </h1>
          <p style={{ color: 'var(--gray-400)', fontSize: '15px' }}>Select your symptoms below — we'll help understand what might be happening.</p>
          
          {/* Progress */}
          <div style={{ marginTop: '20px', display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div className="progress-bar" style={{ flex: 1 }}>
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <span style={{ fontSize: '13px', color: 'var(--blue)', fontWeight: 600, whiteSpace: 'nowrap' }}>
              {progress}% complete
            </span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '28px', alignItems: 'start' }}>
          {/* Left: Symptoms */}
          <div>
            <div className="glass-card" style={{ padding: '28px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '18px', color: 'var(--navy)' }}>
                  Select Your Symptoms
                </h2>
                {selectedSymptoms.length > 0 && (
                  <span className="tag">{selectedSymptoms.length} selected</span>
                )}
              </div>

              {/* Search */}
              <div style={{ position: 'relative', marginBottom: '18px' }}>
                <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)' }}>
                  <SearchIcon />
                </span>
                <input
                  className="form-input"
                  style={{ paddingLeft: '40px' }}
                  placeholder="Search symptoms..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>

              {/* Selected chips summary */}
              {selectedSymptoms.length > 0 && (
                <div style={{ marginBottom: '16px', padding: '12px 16px', background: 'var(--blue-pale)', borderRadius: 'var(--radius-sm)' }}>
                  <p style={{ fontSize: '12px', color: 'var(--blue)', fontWeight: 600, marginBottom: '8px' }}>
                    ✓ SELECTED SYMPTOMS
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {selectedSymptoms.map(s => (
                      <span key={s} className="symptom-chip selected" onClick={() => toggleSymptom(s)}
                        style={{ fontSize: '12px', padding: '4px 10px' }}>
                        {s} <XIcon/>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* All symptoms */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', maxHeight: '320px', overflowY: 'auto', paddingRight: '4px' }}>
                {filteredSymptoms.map(s => (
                  <span
                    key={s}
                    className={`symptom-chip ${selectedSymptoms.includes(s) ? 'selected' : ''}`}
                    onClick={() => toggleSymptom(s)}
                  >
                    {selectedSymptoms.includes(s) && <span>✓</span>} {s}
                  </span>
                ))}
                {filteredSymptoms.length === 0 && (
                  <p style={{ color: 'var(--gray-400)', fontSize: '14px', padding: '12px' }}>No symptoms match your search.</p>
                )}
              </div>
              {errors.symptoms && <p style={{ color: '#ef4444', fontSize: '13px', marginTop: '12px' }}>⚠ {errors.symptoms}</p>}
            </div>
          </div>

          {/* Right: Settings */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            {/* Severity */}
            <div className="glass-card" style={{ padding: '24px' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '16px', color: 'var(--navy)', marginBottom: '14px' }}>
                Symptom Severity
              </h3>
              <div style={{ display: 'flex', gap: '8px' }}>
                {['Mild', 'Moderate', 'Severe'].map(s => (
                  <button
                    key={s}
                    className={`severity-btn ${severity === s ? `active-${s.toLowerCase()}` : ''}`}
                    onClick={() => { setSeverity(s); setErrors(p => ({...p, severity: ''})); }}
                  >
                    {s === 'Mild' ? '🟢' : s === 'Moderate' ? '🟡' : '🔴'} {s}
                  </button>
                ))}
              </div>
              {errors.severity && <p style={{ color: '#ef4444', fontSize: '12px', marginTop: '8px' }}>⚠ {errors.severity}</p>}
            </div>

            {/* Days */}
            <div className="glass-card" style={{ padding: '24px' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '16px', color: 'var(--navy)', marginBottom: '14px' }}>
                Days Experiencing Symptoms
              </h3>
              <input
                className="form-input"
                type="number"
                min="1" max="365"
                placeholder="e.g. 3"
                value={days}
                onChange={e => { setDays(e.target.value); setErrors(p => ({...p, days: ''})); }}
              />
              {days && (
                <p style={{ fontSize: '12px', color: 'var(--teal)', marginTop: '6px', fontWeight: 500 }}>
                  {days <= 3 ? '⚡ Early stage — great time to address it' : days <= 7 ? '⏳ Been a few days — analysis in progress' : '📅 Ongoing — detailed review underway'}
                </p>
              )}
              {errors.days && <p style={{ color: '#ef4444', fontSize: '12px', marginTop: '6px' }}>⚠ {errors.days}</p>}
            </div>

            {/* User summary */}
            <div className="glass-card" style={{ padding: '20px' }}>
              <p style={{ fontSize: '12px', color: 'var(--gray-400)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '10px' }}>Your Profile</p>
              <div style={{ display: 'flex', gap: '12px' }}>
                <div style={{ flex: 1, textAlign: 'center', padding: '10px', background: 'var(--blue-pale)', borderRadius: '10px' }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '20px', color: 'var(--blue)' }}>{userInfo.age || '—'}</div>
                  <div style={{ fontSize: '11px', color: 'var(--gray-400)' }}>Age</div>
                </div>
                <div style={{ flex: 1, textAlign: 'center', padding: '10px', background: 'var(--teal-light)', borderRadius: '10px' }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '20px', color: 'var(--teal)' }}>{selectedSymptoms.length}</div>
                  <div style={{ fontSize: '11px', color: 'var(--gray-400)' }}>Symptoms</div>
                </div>
              </div>
            </div>

            {/* Analyze button */}
            <button className="btn-primary" onClick={handleAnalyze}
              style={{ width: '100%', justifyContent: 'center', padding: '16px', fontSize: '16px' }}>
              🔍 Analyze My Health
            </button>

            <p style={{ textAlign: 'center', fontSize: '12px', color: 'var(--gray-400)', lineHeight: 1.5 }}>
              Your health data is analyzed privately and never shared.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
