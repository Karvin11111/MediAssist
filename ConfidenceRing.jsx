import React, { useEffect, useState } from 'react';

function getColor(value) {
  if (value >= 70) return '#0a6cdc';
  if (value >= 45) return '#f59e0b';
  return '#00bfa5';
}

export default function ConfidenceRing({ value, size = 72 }) {
  const [animated, setAnimated] = useState(0);
  const radius = (size - 10) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animated / 100) * circumference;
  const color = getColor(value);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(value), 100);
    return () => clearTimeout(timer);
  }, [value]);

  return (
    <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={size/2} cy={size/2} r={radius}
          fill="none" stroke="var(--gray-200)" strokeWidth="6"
        />
        <circle
          cx={size/2} cy={size/2} r={radius}
          fill="none" stroke={color} strokeWidth="6"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.8s cubic-bezier(0.4,0,0.2,1)' }}
        />
      </svg>
      <span style={{
        position: 'absolute',
        fontFamily: 'var(--font-display)',
        fontWeight: 700,
        fontSize: size >= 72 ? '14px' : '12px',
        color
      }}>
        {animated}%
      </span>
    </div>
  );
}
