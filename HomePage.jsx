import React, { useState } from 'react';

const HeartIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="var(--teal)">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);

const ShieldIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--blue)" strokeWidth="2">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);

const StarIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2">
    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
  </svg>
);

const features = [
  { icon: <HeartIcon/>, title: "Caring Analysis", desc: "Gentle, accurate health insights tailored to your unique symptoms and profile." },
  { icon: <ShieldIcon/>, title: "Privacy First", desc: "Your health information is analyzed locally — never stored or shared." },
  { icon: <StarIcon/>, title: "220+ Conditions", desc: "Our database covers a wide range of health conditions for comprehensive guidance." },
];

export default function HomePage({ setPage, userInfo, setUserInfo }) {
  const [errors, setErrors] = useState({});

  const handleSubmit = () => {
    const newErrors = {};
    if (!userInfo.name.trim()) newErrors.name = 'Please enter your name';
    if (!userInfo.age || userInfo.age < 1 || userInfo.age > 120) newErrors.age = 'Please enter a valid age (1–120)';
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }
    setPage('diagnose');
  };

  return (
    <div>
      {/* Hero */}
      <div className="hero">
        {/* Orbs */}
        <div className="hero-bg-orb" style={{ width: 500, height: 500, background: '#0a6cdc', top: -100, right: -100, animationDelay: '0s' }}/>
        <div className="hero-bg-orb" style={{ width: 350, height: 350, background: '#00bfa5', bottom: -80, left: -80, animationDelay: '3s' }}/>
        <div className="hero-bg-orb" style={{ width: 200, height: 200, background: '#1db97a', top: '40%', left: '40%', animationDelay: '1.5s' }}/>
        
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
            
            {/* Left */}
            <div style={{ color: 'white' }}>
              <div className="animate-fade-up" style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                background: 'rgba(0,191,165,0.15)', border: '1px solid rgba(0,191,165,0.3)',
                borderRadius: '50px', padding: '6px 16px', fontSize: '13px', color: '#7fffef',
                marginBottom: '24px', fontWeight: 500
              }}>
                ✦ AI-Powered Health Analysis
              </div>
              
              <h1 className="animate-fade-up delay-1" style={{
                fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 5vw, 60px)',
                fontWeight: 800, lineHeight: 1.1, marginBottom: '20px'
              }}>
                Smart Symptom<br/>
                <span style={{ background: 'linear-gradient(135deg, #5ca8ff, #00e5c7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  Analysis
                </span><br/>
                for Better Health
              </h1>
              
              <p className="animate-fade-up delay-2" style={{
                fontSize: '17px', opacity: 0.8, lineHeight: 1.7, marginBottom: '32px', maxWidth: '420px'
              }}>
                Your wellness matters. Let MedAssist help you understand your symptoms with compassionate, evidence-based guidance — because early care leads to better health.
              </p>

              <div className="animate-fade-up delay-3" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '40px' }}>
                {['🏥 220+ Conditions', '⚡ Instant Analysis', '🔒 100% Private'].map(t => (
                  <span key={t} style={{
                    background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '50px', padding: '6px 14px', fontSize: '13px', fontWeight: 500
                  }}>{t}</span>
                ))}
              </div>
            </div>

            {/* Right: Form Card */}
            <div className="animate-fade-up delay-2">
              <div className="glass-card" style={{ padding: '36px', background: 'rgba(255,255,255,0.95)' }}>
                <div style={{ textAlign: 'center', marginBottom: '28px' }}>
                  <div style={{ fontSize: '36px', marginBottom: '8px' }}>👋</div>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 700, color: 'var(--navy)', marginBottom: '6px' }}>
                    Let's get started
                  </h2>
                  <p style={{ fontSize: '14px', color: 'var(--gray-400)' }}>
                    Let's understand your health together.
                  </p>
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <label className="form-label">Your Name</label>
                  <input
                    className="form-input"
                    type="text"
                    placeholder="e.g. Alex Johnson"
                    value={userInfo.name}
                    onChange={e => { setUserInfo(p => ({...p, name: e.target.value})); setErrors(p => ({...p, name: ''})); }}
                  />
                  {errors.name && <p style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px' }}>{errors.name}</p>}
                </div>

                <div style={{ marginBottom: '28px' }}>
                  <label className="form-label">Your Age</label>
                  <input
                    className="form-input"
                    type="number"
                    placeholder="e.g. 28"
                    min="1" max="120"
                    value={userInfo.age}
                    onChange={e => { setUserInfo(p => ({...p, age: e.target.value})); setErrors(p => ({...p, age: ''})); }}
                  />
                  {errors.age && <p style={{ color: '#ef4444', fontSize: '12px', marginTop: '4px' }}>{errors.age}</p>}
                </div>

                <button className="btn-primary" onClick={handleSubmit} style={{ width: '100%', justifyContent: 'center', fontSize: '16px', padding: '16px' }}>
                  Start Health Check →
                </button>

                <p style={{ textAlign: 'center', fontSize: '12px', color: 'var(--gray-400)', marginTop: '14px' }}>
                  🔒 Your information stays private
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Features */}
      <div style={{ background: 'var(--white)', padding: '80px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '32px', fontWeight: 700, color: 'var(--navy)', marginBottom: '12px' }}>
              Why choose <span className="gradient-text">MedAssist?</span>
            </h2>
            <p style={{ color: 'var(--gray-400)', fontSize: '16px' }}>Helping you feel better with smart, compassionate health guidance</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
            {features.map((f, i) => (
              <div key={i} className={`glass-card animate-fade-up delay-${i+1}`} style={{ padding: '32px 28px', textAlign: 'center' }}>
                <div style={{ width: '56px', height: '56px', background: 'var(--blue-pale)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                  {f.icon}
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '18px', color: 'var(--navy)', marginBottom: '10px' }}>{f.title}</h3>
                <p style={{ color: 'var(--gray-600)', fontSize: '14px', lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Band */}
      <div style={{ background: 'linear-gradient(135deg, #0a6cdc 0%, #00bfa5 100%)', padding: '60px 0', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 700, color: 'white', marginBottom: '12px' }}>
            Ready to understand your health better?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '24px', fontSize: '16px' }}>
            Start your free health check now — it takes less than 2 minutes.
          </p>
          <button className="btn-primary" onClick={handleSubmit}
            style={{ background: 'white', color: 'var(--blue)', boxShadow: '0 4px 20px rgba(0,0,0,0.2)' }}>
            Begin Health Check →
          </button>
        </div>
      </div>
    </div>
  );
}
