import React, { useState } from 'react';

export default function FloatingAssistant() {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div style={{ position: 'fixed', bottom: '28px', right: '28px', zIndex: 200 }}>
      {showTooltip && (
        <div style={{
          position: 'absolute', bottom: '68px', right: 0,
          background: 'var(--white)', border: '1px solid var(--gray-200)',
          borderRadius: '12px', padding: '14px 18px', width: '220px',
          boxShadow: 'var(--shadow-md)', fontSize: '13px', color: 'var(--gray-600)',
          animation: 'fadeUp 0.2s ease both'
        }}>
          <div style={{ fontWeight: 600, color: 'var(--blue)', marginBottom: '6px', fontSize: '14px' }}>
            💙 MedAssist Helper
          </div>
          <p style={{ lineHeight: 1.5 }}>
            Select your symptoms on the Diagnose page for personalized health insights.
          </p>
          <div style={{ marginTop: '8px', fontSize: '11px', color: 'var(--teal)', fontWeight: 500 }}>
            Early care leads to better health ✨
          </div>
        </div>
      )}
      <button
        className="floating-assistant"
        onClick={() => setShowTooltip(!showTooltip)}
        title="Health Assistant"
        aria-label="Open health assistant"
      >
        <div className="ripple" />
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" 
            fill="white"/>
        </svg>
      </button>
    </div>
  );
}
