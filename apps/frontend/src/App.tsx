import React from 'react';
import { MapView } from './components/MapView';
import { API_BASE } from './lib/config';

export function App() {
  const [status, setStatus] = React.useState<string>('...');

  React.useEffect(() => {
    fetch(`${API_BASE}/health`)
      .then((r) => r.json())
      .then((d) => setStatus(d.status ?? 'unknown'))
      .catch(() => setStatus('unreachable'));
  }, []);

  return (
    <div className="app">
      <header>
        <h1>Beagle Radar</h1>
        <div className={`status ${status === 'ok' ? 'ok' : 'bad'}`}>
          API: {status}
        </div>
      </header>
      <main>
        <div className="card" style={{ marginBottom: 16 }}>
          <h2>Base Map</h2>
          <p>Leaflet map ready. Radar overlay will be added next.</p>
        </div>
        <MapView />
      </main>
    </div>
  );
}

