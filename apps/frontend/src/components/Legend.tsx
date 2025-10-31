import React from 'react';

// Simplified dBZ buckets similar to common radar palettes
const BUCKETS: Array<{ label: string; color: string }> = [
  { label: '< 5', color: 'rgba(4,0,120,0.7)' },
  { label: '5', color: 'rgba(0,60,170,0.8)' },
  { label: '10', color: 'rgba(0,120,220,0.85)' },
  { label: '20', color: 'rgba(0,200,180,0.85)' },
  { label: '30', color: 'rgba(0,180,0,0.9)' },
  { label: '40', color: 'rgba(180,180,0,0.92)' },
  { label: '50', color: 'rgba(220,120,0,0.95)' },
  { label: '60', color: 'rgba(220,0,0,0.95)' },
  { label: '70+', color: 'rgba(200,0,160,1.0)' }
];

export function Legend() {
  return (
    <div style={{ position: 'absolute', bottom: 8, right: 8, background: 'rgba(17,24,39,0.8)', color: '#e5e7eb', padding: '8px 10px', borderRadius: 8, fontSize: 12, zIndex: 1000 }}>
      <div style={{ fontWeight: 600, marginBottom: 6 }}>Reflectivity (dBZ)</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(9, 1fr)', gap: 4 }}>
        {BUCKETS.map((b) => (
          <div key={b.label} title={`${b.label} dBZ`} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <div style={{ width: 18, height: 12, background: b.color, borderRadius: 3 }} />
            <span style={{ fontSize: 10, color: '#9ca3af' }}>{b.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

