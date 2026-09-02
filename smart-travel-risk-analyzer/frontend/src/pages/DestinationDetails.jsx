import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { 
  MapPin, ArrowLeft, ArrowRight, ShieldCheck, ShieldAlert, 
  PhoneCall, Calendar, DollarSign, Languages, Info, Sparkles, Activity 
} from 'lucide-react';

export default function DestinationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get('http://localhost:8081/api/destinations')
      .then(res => {
        const found = res.data.find(d => String(d.id) === String(id));
        if (found) {
          setDestination(found);
        } else {
          setError('Destination node not found in Sentinel Index.');
        }
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError('Failed to retrieve destination details.');
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <div className="min-h-screen bg-[#070A11] p-8 text-center text-slate-400 text-sm">Loading destination intelligence...</div>;
  }

  if (error || !destination) {
    return (
      <div className="min-h-screen bg-[#070A11] p-8 text-center text-rose-400 font-bold">
        {error || 'Destination not found.'}
        <div className="mt-4">
          <Link to="/destinations" className="text-cyan-400 underline text-sm">Return to Destinations</Link>
        </div>
      </div>
    );
  }

  const rd = destination.riskData || {};

  const calcScore = () => {
    const score = (rd.securityScore || 0) * 0.25 +
                  (rd.crimeScore || 0) * 0.20 +
                  (rd.weatherScore || 0) * 0.15 +
                  (rd.healthScore || 0) * 0.15 +
                  (rd.transportScore || 0) * 0.15 +
                  (rd.politicalScore || 0) * 0.10;
    return Math.round(score);
  };

  const overallScore = calcScore();

  return (
    <div className="min-h-screen bg-[#070A11] text-slate-100 py-12 px-4 md:px-8 max-w-7xl mx-auto relative font-sans">
      
      {/* Top Header Navigation */}
      <div className="flex items-center justify-between gap-4 mb-8 pb-4 border-b border-slate-800">
        <Link
          to="/destinations"
          className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-xs font-semibold flex items-center gap-1.5 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Destinations</span>
        </Link>

        <Link
          to={`/analyze?destinationId=${destination.id}`}
          className="glow-btn px-6 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5"
        >
          <span>Analyze Trip to {destination.name}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Main Node Hero Header */}
      <div className="glass-card rounded-2xl p-6 md:p-10 border border-slate-800 mb-8 relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          
          <div>
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-2">
              <MapPin className="w-4 h-4" />
              <span>{destination.country} Node Intelligence</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight">{destination.name}</h1>
            <p className="text-slate-400 text-sm max-w-2xl mt-3 leading-relaxed">
              {destination.description || 'Comprehensive security analysis, extreme weather warnings, and local emergency infrastructure data.'}
            </p>
          </div>

          {/* Overall Index Badge */}
          <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-800 flex items-center gap-4 shrink-0 shadow-2xl">
            <div className="text-right">
              <div className="text-3xl font-black text-white">{overallScore} <span className="text-slate-500 text-xs font-medium">/ 100</span></div>
              <div className="text-[10px] text-cyan-400 font-bold uppercase">Weighted Risk Index</div>
            </div>
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Activity className="w-5 h-5" />
            </div>
          </div>

        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: 6-Vector Breakdown */}
        <div className="lg:col-span-8 space-y-6">
          <div className="glass-card rounded-2xl p-6 md:p-8 border border-slate-800">
            <h3 className="text-xl font-bold text-white mb-6">6-Vector Risk Breakdown</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: 'Security & Civil Safety', val: rd.securityScore || 0, weight: '25%', color: 'bg-rose-500', text: 'text-rose-400' },
                { label: 'Crime Index', val: rd.crimeScore || 0, weight: '20%', color: 'bg-amber-500', text: 'text-amber-400' },
                { label: 'Weather Hazard', val: rd.weatherScore || 0, weight: '15%', color: 'bg-cyan-500', text: 'text-cyan-400' },
                { label: 'Healthcare Readiness', val: rd.healthScore || 0, weight: '15%', color: 'bg-blue-500', text: 'text-blue-400' },
                { label: 'Transit & Infrastructure', val: rd.transportScore || 0, weight: '15%', color: 'bg-purple-500', text: 'text-purple-400' },
                { label: 'Political Stability', val: rd.politicalScore || 0, weight: '10%', color: 'bg-emerald-500', text: 'text-emerald-400' }
              ].map((item, idx) => (
                <div key={idx} className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/60">
                  <div className="flex justify-between items-center text-xs mb-2">
                    <span className="font-semibold text-slate-200">{item.label}</span>
                    <span className={`font-mono font-bold ${item.text}`}>{item.val}/100</span>
                  </div>
                  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden mb-1.5">
                    <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.val}%` }}></div>
                  </div>
                  <div className="text-[10px] text-slate-500">Model Weight: {item.weight}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Travel Parameters */}
          <div className="glass-card rounded-2xl p-6 md:p-8 border border-slate-800">
            <h3 className="text-xl font-bold text-white mb-6">Travel & Country Parameters</h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="bg-slate-900/70 p-4 rounded-xl border border-slate-800">
                <div className="flex items-center gap-2 text-slate-400 mb-1">
                  <Calendar className="w-4 h-4 text-cyan-400" />
                  <span className="font-bold uppercase tracking-wider text-[10px]">Best Travel Season</span>
                </div>
                <div className="font-semibold text-slate-200">{destination.bestTravelSeason || 'N/A'}</div>
              </div>

              <div className="bg-slate-900/70 p-4 rounded-xl border border-slate-800">
                <div className="flex items-center gap-2 text-slate-400 mb-1">
                  <DollarSign className="w-4 h-4 text-emerald-400" />
                  <span className="font-bold uppercase tracking-wider text-[10px]">Local Currency</span>
                </div>
                <div className="font-semibold text-slate-200">{destination.currency || 'N/A'}</div>
              </div>

              <div className="bg-slate-900/70 p-4 rounded-xl border border-slate-800">
                <div className="flex items-center gap-2 text-slate-400 mb-1">
                  <Languages className="w-4 h-4 text-purple-400" />
                  <span className="font-bold uppercase tracking-wider text-[10px]">Primary Languages</span>
                </div>
                <div className="font-semibold text-slate-200">{destination.languages || 'N/A'}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Emergency Dispatch */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-slate-800 bg-gradient-to-b from-slate-900/90 to-rose-950/20">
            <div className="flex items-center gap-2 text-rose-400 text-xs font-bold uppercase tracking-wider mb-4">
              <PhoneCall className="w-4 h-4" />
              <span>Emergency Services Hotline</span>
            </div>
            
            <div className="space-y-3">
              <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800 flex justify-between items-center">
                <span className="text-xs font-semibold text-slate-300">Police Department</span>
                <span className="font-mono text-base font-extrabold text-rose-400">{destination.emergencyPolice || '100'}</span>
              </div>

              <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800 flex justify-between items-center">
                <span className="text-xs font-semibold text-slate-300">Ambulance & Healthcare</span>
                <span className="font-mono text-base font-extrabold text-rose-400">{destination.emergencyAmbulance || '108'}</span>
              </div>

              <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800 flex justify-between items-center">
                <span className="text-xs font-semibold text-slate-300">Fire & Rescue Service</span>
                <span className="font-mono text-base font-extrabold text-rose-400">{destination.emergencyFire || '101'}</span>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-slate-800">
            <h4 className="text-sm font-bold text-white mb-2">Analyze Custom Trip Parameters</h4>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              Generate a tailored travel risk evaluation considering your specific travel dates, duration, and traveler risk profile.
            </p>
            <Link
              to={`/analyze?destinationId=${destination.id}`}
              className="glow-btn w-full py-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2"
            >
              <span>Run Trip Analysis</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
