import React from 'react';
import { TileLayer, useMap } from 'react-leaflet';

// MRMS CONUS approximate bounds (southwest, northeast)
const BOUNDS: [[number, number], [number, number]] = [
  [20.0, -130.0],
  [55.0, -60.0]
];

type Props = { setLabel: (s: string) => void; setError: (s: string) => void; opacity: number };

export function RadarOverlay({ setLabel, setError, opacity }: Props) {
  const map = useMap();

  React.useEffect(() => {
    setLabel('MRMS Radar (live tiles)');
    setError('');
  }, [setLabel, setError]);

  // Ensure map view is appropriate for CONUS on first mount
  React.useEffect(() => {
    if (!map) return;
    if (map.getZoom() < 3) {
      map.fitBounds(BOUNDS);
    }
  }, [map]);

  // Using RainViewer radar tile service (global precipitation radar)
  // Alternative: Iowa State Mesonet NEXRAD composite
  const tileUrl = 'https://mesonet.agron.iastate.edu/cache/tile.py/1.0.0/ridge::USCOMP-N0Q-0/{z}/{x}/{y}.png';

  return (
    <TileLayer
      url={tileUrl}
      opacity={opacity}
      zIndex={400}
      maxZoom={10}
      minZoom={2}
      bounds={BOUNDS}
      attribution='NEXRAD Radar via Iowa Environmental Mesonet'
    />
  );
}


