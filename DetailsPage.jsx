import React, { useState, useEffect } from 'react';
import ConfidenceRing from '../components/ConfidenceRing';
import { getOTCMedicines } from '../utils/prediction';

// YouTube API key placeholder (user should add their own key)
const YT_API_KEY = 'YOUR_YOUTUBE_API_KEY';

function VideoCard({ video }) {
  const thumbUrl = `https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`;
  return (
    <div className="video-card">
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        <img src={thumbUrl} alt={video.title} style={{ width: '100%', aspectRatio: '16/9', objectFit: 'cover' }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'rgba(0,0,0,0.3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          opacity: 0, transition: 'opacity 0.2s'
        }} className="video-overlay">
          <div style={{ width: '52px', height: '52px', background: 'rgba(255,0,0,0.9)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            ▶
          </div>
        </div>
      </div>
      <div style={{ padding: '14px 16px 16px' }}>
        <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--gray-800)', lineHeight: 1.4, marginBottom: '10px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {video.title}
        </p>
        <a
          href={`https://www.youtube.com/watch?v=${video.videoId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline"
          style={{ padding: '7px 16px', fontSize: '13px', textDecoration: 'none' }}
        >
          ▶ Watch Remedy
        </a>
      </div>

      <style>{`.video-card:hover .video-overlay { opacity: 1 !important; }`}</style>
    </div>
  );
}

export default function DetailsPage({ disease, setPage, userInfo }) {
  const [videos, setVideos] = useState([]);
  const [ytLoading, setYtLoading] = useState(false);
  const [ytError, setYtError] = useState('');

  const medicines = getOTCMedicines(disease);
  const query = disease.YouTube_Home_Remedy_Query || `${disease.Disease_Name} home remedy`;

  useEffect(() => {
    fetchYouTubeVideos();
  }, [disease]);

  const fetchYouTubeVideos = async () => {
    if (YT_API_KEY === 'YOUR_YOUTUBE_API_KEY') {
      // Demo mode: show placeholder videos
      setVideos([
        { videoId: 'dQw4w9WgXcQ', title: `${disease.Disease_Name} - Home Remedies & Natural Treatment` },
        { videoId: 'dQw4w9WgXcQ', title: `Natural Remedies for ${disease.Disease_Name} | Health Tips` },
        { videoId: 'dQw4w9WgXcQ', title: `How to Treat ${disease.Disease_Name} at Home` },
      ]);
      return;
    }

    setYtLoading(true);
    setYtError('');
    try {
      const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(query)}&type=video&maxResults=6&key=${YT_API_KEY}`;
      const res = await fetch(url);
      const data = await res.json();
      if (data.items) {
        setVideos(data.items.map(item => ({
          videoId: item.id.videoId,
          title: item.snippet.title
        })));
      } else {
        setYtError('Could not load videos. Please try again later.');
      }
    } catch {
      setYtError('Could not load videos. Check your internet connection.');
    } finally {
      setYtLoading(false);
    }
  };

  if (!disease) return null;

  return (
    <div className="page">
      <div className="container">
        {/* Back button */}
        <button className="btn-outline" onClick={() => setPage('results')} style={{ marginBottom: '28px' }}>
          ← Back to Results
        </button>

        {/* Disease Header */}
        <div className="glass-card animate-fade-up" style={{ padding: '32px', marginBottom: '28px', background: 'linear-gradient(135deg, #f0f7ff 0%, #e8faf7 100%)' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px' }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
                <span className="tag">{disease.Severity}</span>
                <span className="tag-green tag">{disease.Age_Group === 'All' ? 'All Ages' : disease.Age_Group}</span>
                <span className="tag-teal tag">📅 {disease.Min_Days}–{disease.Max_Days} days</span>
              </div>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '32px', fontWeight: 800, color: 'var(--navy)', marginBottom: '12px' }}>
                {disease.Disease_Name}
              </h1>
              <div style={{
                padding: '12px 16px',
                background: 'rgba(0,191,165,0.12)',
                border: '1px solid rgba(0,191,165,0.25)',
                borderRadius: '10px',
                fontSize: '14px',
                color: '#006b5e',
                maxWidth: '500px'
              }}>
                💚 Early attention to your symptoms leads to better recovery outcomes. You're taking the right step by seeking information.
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <ConfidenceRing value={disease.confidence} size={100} />
              <p style={{ fontSize: '12px', color: 'var(--gray-400)', marginTop: '6px' }}>Confidence Score</p>
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '28px' }}>
          
          {/* Matched Symptoms */}
          <div className="glass-card animate-fade-up delay-1" style={{ padding: '24px' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '18px', color: 'var(--navy)', marginBottom: '16px' }}>
              🎯 Matching Symptoms
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {disease.matchedSymptoms?.map(s => (
                <span key={s} className="symptom-chip selected" style={{ cursor: 'default', fontSize: '13px' }}>
                  ✓ {s}
                </span>
              ))}
            </div>
            <div style={{ marginTop: '16px', padding: '10px 14px', background: 'var(--blue-pale)', borderRadius: '10px', fontSize: '13px', color: 'var(--blue)' }}>
              {disease.matchCount} of your symptoms match this condition.
            </div>
          </div>

          {/* OTC Medicines */}
          <div className="glass-card animate-fade-up delay-2" style={{ padding: '24px' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '18px', color: 'var(--navy)', marginBottom: '16px' }}>
              💊 Suggested OTC Medicines
            </h2>
            {medicines.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '18px' }}>
                {medicines.map((med, i) => (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'center', gap: '10px',
                    padding: '10px 14px',
                    background: 'var(--gray-50)',
                    borderRadius: '10px',
                    border: '1px solid var(--gray-200)',
                    fontSize: '14px',
                    color: 'var(--gray-800)'
                  }}>
                    <span style={{ width: '28px', height: '28px', background: 'var(--blue-pale)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', flexShrink: 0 }}>💊</span>
                    {med}
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: 'var(--gray-400)', fontSize: '14px', marginBottom: '16px' }}>Consult a pharmacist for medicine recommendations.</p>
            )}
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <a
                href="https://www.1mg.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ fontSize: '13px', padding: '10px 18px', textDecoration: 'none' }}
              >
                🛒 Buy on 1mg
              </a>
              <a
                href="https://www.amazon.in/s?k=medicines+pharmacy"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
                style={{ fontSize: '13px', padding: '10px 18px', textDecoration: 'none' }}
              >
                🛒 Amazon Pharmacy
              </a>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="disclaimer animate-fade-up delay-3" style={{ marginBottom: '32px' }}>
          <span style={{ fontSize: '20px' }}>⚕️</span>
          <div>
            <strong>Important Health Disclaimer:</strong> The information and suggestions provided by MedAssist are for educational and informational purposes only. 
            This tool is not a substitute for professional medical advice, diagnosis, or treatment. 
            Always seek the advice of a qualified healthcare provider with any questions you may have regarding a medical condition.
          </div>
        </div>

        {/* YouTube Home Remedies */}
        <div className="animate-fade-up delay-3">
          <div style={{ marginBottom: '24px' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 700, color: 'var(--navy)', marginBottom: '6px' }}>
              🌿 Home Remedy Videos
            </h2>
            <p style={{ color: 'var(--gray-400)', fontSize: '14px' }}>
              Natural home remedies for {disease.Disease_Name} — always complement with professional advice.
            </p>
          </div>

          {ytLoading && (
            <div style={{ textAlign: 'center', padding: '40px' }}>
              <div className="spinner" />
              <p style={{ marginTop: '12px', color: 'var(--gray-400)' }}>Loading remedy videos...</p>
            </div>
          )}

          {ytError && (
            <div style={{ padding: '20px', background: 'var(--gray-100)', borderRadius: 'var(--radius-sm)', color: 'var(--gray-600)', textAlign: 'center' }}>
              {ytError}
            </div>
          )}

          {!ytLoading && !ytError && videos.length > 0 && (
            <>
              {YT_API_KEY === 'YOUR_YOUTUBE_API_KEY' && (
                <div style={{ marginBottom: '16px', padding: '12px 16px', background: '#fffbeb', border: '1px solid #fcd34d', borderRadius: '10px', fontSize: '13px', color: '#78350f' }}>
                  ℹ️ <strong>Demo Mode:</strong> Add your YouTube Data API v3 key in <code>src/utils/prediction.js</code> to load real videos. 
                  The search query will be: <em>"{query}"</em>
                </div>
              )}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '18px' }}>
                {videos.map((video, i) => (
                  <VideoCard key={i} video={video} />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Hospital Finder */}
        <div style={{ 
          marginTop: '40px', padding: '32px',
          background: 'linear-gradient(135deg, #0a2540 0%, #0a4d8c 100%)',
          borderRadius: 'var(--radius-lg)',
          textAlign: 'center', color: 'white'
        }}>
          <div style={{ fontSize: '36px', marginBottom: '12px' }}>🏥</div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '22px', marginBottom: '8px' }}>
            Want Professional Medical Care?
          </h3>
          <p style={{ opacity: 0.8, marginBottom: '20px', fontSize: '15px' }}>
            Find hospitals, clinics, and healthcare professionals near you.
          </p>
          <button
            className="btn-primary"
            onClick={() => window.open('https://www.google.com/maps/search/hospitals+near+me', '_blank')}
            style={{ background: 'white', color: 'var(--blue)', boxShadow: '0 4px 16px rgba(0,0,0,0.3)' }}
          >
            📍 Find Hospitals Near Me
          </button>
        </div>

      </div>
    </div>
  );
}
