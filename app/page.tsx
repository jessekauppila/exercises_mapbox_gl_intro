'use client';
import React, { useState } from 'react';
import Map, { Source, Layer } from 'react-map-gl/mapbox';
import 'mapbox-gl/dist/mapbox-gl.css';
import type { FeatureCollection } from 'geojson';
import skateParks from './data/Skateboard_Parks.json';

const geojson: FeatureCollection = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      geometry: {
        type: 'Point',
        coordinates: [-75.6903, 45.4211],
        //coordinates: [-122.4, 37.8],
      },
      properties: {
        title: '915 Front Street, San Francisco, California',
      },
    },
  ],
};

const geojson2: FeatureCollection = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      geometry: {
        type: 'Point',
        coordinates: [-75.6903, 45.4311],
        //coordinates: [-122.4, 37.8],
      },
      properties: {
        title: '915 Front Street, San Francisco, California',
      },
    },
  ],
};

const layerStyle = {
  type: 'circle',
  paint: {
    'circle-radius': 10,
    'circle-color': '#007cbf',
  },
} as const;

export default function Home() {
  const [viewport, setViewport] = useState({
    longitude: -75.6903,
    latitude: 45.4211,
    zoom: 14,
  });

  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <Map
        {...viewport}
        mapboxAccessToken={
          process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN
        }
        onMove={(evt) => setViewport(evt.viewState)}
        mapStyle="mapbox://styles/mapbox/dark-v9"
      >
        <Source
          id="3"
          type="geojson"
          data={skateParks as FeatureCollection}
        >
          <Layer
            {...layerStyle}
            id="skayeboard-parks"
            paint={{ 'circle-radius': 8, 'circle-color': '#ff0000' }}
          />
        </Source>
      </Map>
    </div>
  );
}
