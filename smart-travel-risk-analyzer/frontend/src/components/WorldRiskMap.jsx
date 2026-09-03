import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup, CircleMarker } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Shield, Sparkles, MapPin, ArrowRight, Activity, Thermometer, ShieldAlert, PhoneCall } from 'lucide-react';
import axios from 'axios';

// Fix Leaflet marker icon paths in Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Destination Lat/Lng Coordinates Mapping for Map Visualization
const DEST_COORDINATES = {
  'Tokyo': [35.6762, 139.6503],
  'Singapore': [1.3521, 103.8198],
  'Dubai': [25.2048, 55.2708],
  'Paris': [48.8566, 2.3522],
  'Bengaluru': [12.9716, 77.5946],
  'Delhi': [28.6139, 77.2090]
};

export default function WorldRiskMap() {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDest, setSelectedDest] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:8081/api/destinations')
      .then(res => {
        setDestinations(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load map destinations:', err);
        setLoading(false);
      });
  }, []);

  const calcScore = (rd) => {
    if (!rd) return 20;
    const score = (rd.securityScore || 0) * 0.25 +
                  (rd.crimeScore || 0) * 0.20 +
                  (rd.weatherScore || 0) * 0.15 +
                  (rd.healthScore || 0) * 0.15 +
                  (rd.transportScore || 0) * 0.15 +
                  (rd.politicalScore || 0) * 0.10;
    return Math.round(score);
  };

  const getMarkerColor = (score) => {
    if (score <= 25) return '#10B981'; // Emerald
    if (score <= 45) return '#06B6D4'; // Cyan
    if (score <= 65) return '#F59E0B'; // Amber
    return '#F43F5E'; // Rose / Red
  };

  const getRiskBadge = (score) => {
    if (score <= 25) return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">VERY LOW RISK</span>;
    if (score <= 45) return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">LOW RISK</span>;
    if (score <= 65) return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-500/10 text-amber-400 border border-amber-500/30">MEDIUM RISK</span>;
    return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-500/10 text-rose-400 border border-rose-500/30">HIGH RISK</span>;
  };

  return (
    <div className="w-full glass-card rounded-2xl border border-slate-800 p-6 md:p-8 relative overflow-hidden shadow-2xl space-y-6 font-sans">
      
      {/* Map Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-2">
            <MapPin className="w-3.5 h-3.5" />
            <span>Live Geospatial Threat Telemetry</span>
          </div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight">Interactive Global Risk Heatmap</h2>
          <p className="text-xs text-slate-400 mt-1">Click any destination node to inspect real-time security vectors, health readiness, and emergency protocols.</p>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-3 bg-slate-950 px-3.5 py-2 rounded-xl border border-slate-800 text-[11px] font-mono">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
            <span className="text-slate-300">Very Low</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span>
            <span className="text-slate-300">Low</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
            <span className="text-slate-300">Medium</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400"></span>
            <span className="text-slate-300">High</span>
          </div>
        </div>
      </div>

      {/* Leaflet Map Canvas Container */}
      <div className="w-full h-[450px] rounded-2xl overflow-hidden border border-slate-800 relative z-10 shadow-inner">
        <MapContainer
          center={[20.0, 30.0]}
          zoom={2}
          scrollWheelZoom={false}
          className="w-full h-full bg-[#070A11]"
        >
          {/* Esri World Dark Gray Base Tile Layer (No API Key Required) */}
          <TileLayer
            attribution='Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ, TomTom, Intermap, iPC, USGS, FAO, NPS, NRCAN, GeoBase, Kadaster NL, Ordnance Survey, Esri Japan, METI, Esri China (Hong Kong), and the GIS User Community'
            url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}"
            maxZoom={16}
          />

          {destinations.map((dest) => {
            const coords = DEST_COORDINATES[dest.name] || [20.0, 77.0];
            const score = calcScore(dest.riskData);
            const color = getMarkerColor(score);

            return (
              <CircleMarker
                key={dest.id}
                center={coords}
                radius={12}
                pathOptions={{
                  fillColor: color,
                  fillOpacity: 0.8,
                  color: color,
                  weight: 3,
                }}
                eventHandlers={{
                  click: () => setSelectedDest(dest)
                }}
              >
                <Popup className="custom-leaflet-popup">
                  <div className="p-3 bg-[#0B1120] text-slate-100 rounded-xl border border-slate-800 w-60 space-y-2 font-sans">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-extrabold text-sm text-white">{dest.name}</h4>
                        <span className="text-[10px] text-slate-400">{dest.country}</span>
                      </div>
                      <span className="font-mono font-black text-cyan-400 text-sm">{score}/100</span>
                    </div>

                    <div>{getRiskBadge(score)}</div>

                    <div className="grid grid-cols-2 gap-1.5 text-[10px] font-mono pt-1">
                      <div className="bg-slate-900 p-1.5 rounded text-slate-300">Security: <strong className="text-rose-400">{dest.riskData?.securityScore || 20}</strong></div>
                      <div className="bg-slate-900 p-1.5 rounded text-slate-300">Weather: <strong className="text-emerald-400">{dest.riskData?.weatherScore || 20}</strong></div>
                    </div>

                    <Link
                      to={`/analyze?destinationId=${dest.id}`}
                      className="glow-btn block text-center py-1.5 rounded-lg text-xs font-bold mt-2"
                    >
                      Analyze Trip to {dest.name}
                    </Link>
                  </div>
                </Popup>
              </CircleMarker>
            );
          })}
        </MapContainer>
      </div>

    </div>
  );
}
