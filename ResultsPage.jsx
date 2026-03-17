import React from 'react';
import ConfidenceRing from '../components/ConfidenceRing';
import { getPositiveNote } from '../utils/prediction';

function getRankBadge(i) {
  if (i === 0) return { label: 'Top Match', color: '#0a6cdc', bg: '#e8f2ff' };
  if (i === 1) return { label: '2nd Match', color: '#7c3aed', bg: '#ede9fe' };
  if (i === 2) return { label: '3rd Match', color: '#00bfa5', bg: '#b2ece4' };
  return { label: `${i+1}th Match`, color: 'var(--gray-600)', bg: 'var(--gray-100)' };
}

export default function ResultsPage({ results, userInfo, setPage, setSelectedDisease }) {
  if (!results || results.length === 0) {
    return (
      <div className="page">
        <div className="container" style={{ textAlign: 'center', paddingTop: '60px' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>🤔</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', color: 'var(--navy)' }}>
            No strong matches found
          </h2>
          <p style={{ color: 'var(--gray-400)', margin: '12px 0 24px' }}>
            Try selecting more symptoms or adjusting your search criteria.
          </p>
          <button className="btn-primary" onClick={() => setPage('diagnose')}>
            ← Try Again
          </button>
        </div>
      </div>
    );
  }

  const handleCardClick = (disease) => {
    setSelectedDisease(disease);
    setPage('details');
  };

  return (
    <div className="page">
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: '40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <p style={{ color: 'var(--teal)', fontWeight: 500, fontSize: '13px', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '6px' }}>
                Analysis Complete
              </p>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 800, color: 'var(--navy)' }}>
                Your Health Insights, {userInfo.name} 💙
              </h1>
              <p style={{ color: 'var(--gray-400)', fontSize: '15px', marginTop: '6px' }}>
                We found {results.length} possible conditions. Click any card for details and guidance.
              </p>
            </div>
            <button className="btn-outline" onClick={() => setPage('diagnose')}>
              ← Refine Search
            </button>
          </div>

          {/* Disclaimer */}
          <div className="disclaimer" style={{ marginTop: '20px' }}>
            <span style={{ fontSize: '18px' }}>⚕️</span>
            <p>
              <strong>Health Guidance Only:</strong> This tool provides informational support to help you understand your symptoms. 
              It is not a medical diagnosis. Please consult a qualified healthcare professional for proper evaluation and treatment.
            </p>
          </div>
        </div>

        {/* Results grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
          {results.map((disease, i) => {
            const badge = getRankBadge(i);
            return (
              <div
                key={disease.Disease_ID}
                className={`disease-card animate-fade-up delay-${i + 1}`}
                onClick={() => handleCardClick(disease)}
                role="button"
                tabIndex={0}
                onKeyDown={e => e.key === 'Enter' && handleCardClick(disease)}
                aria-label={`View details for ${disease.Disease_Name}`}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <div>
                    <span style={{
                      display: 'inline-block',
                      background: badge.bg, color: badge.color,
                      padding: '3px 10px', borderRadius: '50px', fontSize: '11px', fontWeight: 600,
                      marginBottom: '8px'
                    }}>
                      {badge.label}
                    </span>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 700, color: 'var(--navy)', lineHeight: 1.2 }}>
                      {disease.Disease_Name}
                    </h3>
                  </div>
                  <ConfidenceRing value={disease.confidence} size={68} />
                </div>

                {/* Matched symptoms */}
                <div style={{ marginBottom: '14px' }}>
                  <p style={{ fontSize: '11px', color: 'var(--gray-400)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '6px' }}>
                    Matched Symptoms
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                    {disease.matchedSymptoms.slice(0, 4).map(s => (
                      <span key={s} className="tag" style={{ fontSize: '11px', padding: '3px 9px' }}>{s}</span>
                    ))}
                    {disease.matchedSymptoms.length > 4 && (
                      <span className="tag" style={{ fontSize: '11px', padding: '3px 9px' }}>+{disease.matchedSymptoms.length - 4} more</span>
                    )}
                  </div>
                </div>

                {/* Info row */}
                <div style={{ display: 'flex', gap: '10px', marginBottom: '14px' }}>
                  <span className="tag-green tag" style={{ fontSize: '11px' }}>
                    {disease.Age_Group === 'All' ? '👥 All Ages' : `👤 ${disease.Age_Group}`}
                  </span>
                  <span className="tag-teal tag" style={{ fontSize: '11px' }}>
                    📅 {disease.Min_Days}–{disease.Max_Days} days
                  </span>
                </div>

                {/* Positive note */}
                <div style={{
                  padding: '10px 14px',
                  background: 'linear-gradient(135deg, var(--blue-pale), var(--teal-light))',
                  borderRadius: '10px',
                  fontSize: '13px',
                  color: 'var(--gray-600)',
                  lineHeight: 1.5
                }}>
                  💚 {getPositiveNote(disease.confidence)}
                </div>

                <div style={{ marginTop: '14px', fontSize: '13px', color: 'var(--blue)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '4px' }}>
                  View details & remedies →
                </div>
              </div>
            );
          })}
        </div>

        {/* Hospital button */}
        <div style={{ textAlign: 'center', marginTop: '48px' }}>
          <p style={{ color: 'var(--gray-400)', marginBottom: '16px' }}>Need in-person care?</p>
          <button
            className="btn-teal"
            onClick={() => window.open('https://www.google.com/maps/search/hospitals+near+me', '_blank')}
          >
            🏥 Find Nearby Hospitals
          </button>
        </div>
      </div>
    </div>
  );
}
