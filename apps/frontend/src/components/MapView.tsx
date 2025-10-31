import React from 'react';
import { MapContainer, TileLayer } from 'react-leaflet';
import { RadarOverlay } from './RadarOverlay';
import { Legend } from './Legend';

// USA and surrounding area bounds (SW corner, NE corner)
const MAP_BOUNDS: [[number, number], [number, number]] = [
  [15.0, -140.0], // Southwest (includes Mexico, Caribbean)
  [55.0, -50.0]  // Northeast (includes Canada, Atlantic)
];

export function MapView() {
  // Center over CONUS
  const center: [number, number] = [39.8283, -98.5795];
  const [label, setLabel] = React.useState<string>('');
  const [error, setError] = React.useState<string>('');
  const [opacity, setOpacity] = React.useState<number>(0.7);

  return (
    <div style={{ position: 'relative', height: '70vh', width: '100%', borderRadius: 12, overflow: 'hidden' }}>
      <MapContainer 
        center={center} 
        zoom={4} 
        minZoom={2}
        maxZoom={10}
        maxBounds={MAP_BOUNDS}
        maxBoundsViscosity={1.0}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <RadarOverlay setLabel={setLabel} setError={setError} opacity={opacity} />
      </MapContainer>
      <Legend />
      <div style={{ position: 'absolute', bottom: 8, left: 8, background: 'rgba(17,24,39,0.8)', color: '#e5e7eb', padding: '4px 8px', borderRadius: 8, fontSize: 12, zIndex: 1000 }}>
        {label}{error ? ` – ${error}` : ''}
      </div>
      <div style={{ position: 'absolute', top: 8, right: 8, background: 'rgba(17,24,39,0.8)', color: '#e5e7eb', padding: '8px 10px', borderRadius: 8, fontSize: 12, display: 'flex', alignItems: 'center', gap: 6, zIndex: 1000 }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          Opacity
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={opacity}
            onChange={(e) => setOpacity(parseFloat(e.target.value))}
          />
        </label>
      </div>
    </div>
  );
}

