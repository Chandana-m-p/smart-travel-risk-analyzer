import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { 
  Shield, ShieldAlert, ShieldCheck, Printer, RefreshCw, 
  PhoneCall, AlertTriangle, Lightbulb, MapPin, Activity, Check,
  CloudSun, Thermometer, Radio, Flame
} from 'lucide-react';

export default function RiskResult() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get(`http://localhost:8081/api/analyses/${id}`)
      .then(res => {
        setData(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError('Failed to load destination risk analysis.');
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <div className="min-h-screen bg-[#070A11] p-8 text-center text-slate-400 text-sm">Generating Real-Time Risk Intelligence Brief...</div>;
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-[#070A11] p-8 text-center text-rose-400 font-bold">
        {error || 'Analysis record not found.'}
        <div className="mt-4">
          <Link to="/analyze" className="text-cyan-400 underline text-sm">Start New Analysis</Link>
        </div>
      </div>
    );
  }

  const getRiskBadge = (level) => {
    switch (level) {
      case 'VERY LOW':
        return <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">VERY LOW RISK</span>;
      case 'LOW':
        return <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">LOW RISK</span>;
      case 'MEDIUM':
        return <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-amber-500/10 text-amber-400 border border-amber-500/30">MEDIUM RISK</span>;
      default:
        return <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-rose-500/10 text-rose-400 border border-rose-500/30">{level} RISK</span>;
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#070A11] text-slate-100 py-12 px-4 md:px-8 max-w-7xl mx-auto relative font-sans">
      
      {/* Top Header Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span>Sentinel Live Intelligence Report</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">{data.destination}, {data.country}</h1>
          <div className="text-xs text-slate-400 mt-1">Analysis Record ID #{data.id}</div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={handlePrint}
            className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-800 transition-all flex items-center gap-1.5"
          >
            <Printer className="w-4 h-4 text-cyan-400" />
            <span>Export / Print Report</span>
          </button>

          <Link
            to="/analyze"
            className="glow-btn px-4 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Re-Analyze</span>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Overall Gauge & Live Feeds */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Main Risk Gauge Card */}
          <div className="glass-card rounded-2xl p-6 sm:p-8 border border-slate-800 relative overflow-hidden">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <div className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Calculated Sentinel Index</div>
                <div className="text-5xl font-black text-white mb-3">
                  {data.overallScore} <span className="text-slate-500 text-lg font-medium">/ 100</span>
                </div>
                {getRiskBadge(data.riskLevel)}
              </div>

              <div className="w-20 h-20 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shadow-xl">
                <Activity className="w-10 h-10" />
              </div>
            </div>

            {/* Live Weather & Diplomatic Feed Bar */}
            <div className="mt-6 pt-4 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center gap-2.5">
                <Thermometer className="w-4 h-4 text-cyan-400 shrink-0" />
                <div>
                  <div className="font-bold text-white">{data.liveTemperature || '24°C'} • {data.weatherCondition || 'Normal'}</div>
                  <div className="text-[10px] text-slate-400">OpenWeatherMap Live Feed</div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center gap-2.5">
                <Radio className="w-4 h-4 text-amber-400 shrink-0" />
                <div>
                  <div className="font-bold text-amber-300">{data.diplomaticAdvisoryLevel || 'Level 1: Normal'}</div>
                  <div className="text-[10px] text-slate-400">Diplomatic Advisory Feed</div>
                </div>
              </div>
            </div>
          </div>

          {/* GDACS Natural Disaster Banners */}
          {data.activeDisasterAlerts && data.activeDisasterAlerts.length > 0 && (
            <div className="glass-card rounded-2xl p-5 border border-slate-800 bg-gradient-to-r from-slate-900 via-slate-900 to-rose-950/40">
              <div className="flex items-center gap-2 text-rose-400 text-xs font-bold uppercase tracking-wider mb-2">
                <Flame className="w-4 h-4" />
                <span>GDACS Real-Time Disaster Feed</span>
              </div>
              {data.activeDisasterAlerts.map((alert, idx) => (
                <div key={idx} className="text-xs text-slate-300 flex items-start gap-2 mt-1">
                  <span className="text-rose-400 font-bold">•</span>
                  <span>{alert}</span>
                </div>
              ))}
            </div>
          )}

          {/* 6-Vector Categorical Scores */}
          <div className="glass-card rounded-2xl p-6 sm:p-8 border border-slate-800">
            <h3 className="text-lg font-bold text-white mb-6">6-Vector Categorical Threat Index</h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                { label: 'Security', val: data.security, color: 'text-rose-400 border-rose-500/30' },
                { label: 'Crime Index', val: data.crime, color: 'text-amber-400 border-amber-500/30' },
                { label: 'Weather', val: data.weather, color: 'text-cyan-400 border-cyan-500/30' },
                { label: 'Health Care', val: data.health, color: 'text-blue-400 border-blue-500/30' },
                { label: 'Transport', val: data.transportation, color: 'text-purple-400 border-purple-500/30' },
                { label: 'Political', val: data.political, color: 'text-emerald-400 border-emerald-500/30' }
              ].map((v, i) => (
                <div key={i} className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800">
                  <div className="text-slate-400 text-[10px] font-bold uppercase mb-1">{v.label}</div>
                  <div className={`font-mono text-xl font-extrabold ${v.color.split(' ')[0]}`}>{v.val}/100</div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Emergency Services & Recommendations */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Emergency Hotlines */}
          <div className="glass-card rounded-2xl p-6 border border-slate-800 bg-gradient-to-b from-slate-900/90 to-rose-950/20">
            <div className="flex items-center gap-2 text-rose-400 text-xs font-bold uppercase tracking-wider mb-4">
              <PhoneCall className="w-4 h-4" />
              <span>Local Emergency Hotlines</span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800">
                <div className="font-mono font-black text-rose-400 text-lg">{data.emergencyPolice || '100'}</div>
                <div className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">Police</div>
              </div>
              <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800">
                <div className="font-mono font-black text-rose-400 text-lg">{data.emergencyAmbulance || '108'}</div>
                <div className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">Ambulance</div>
              </div>
              <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800">
                <div className="font-mono font-black text-rose-400 text-lg">{data.emergencyFire || '101'}</div>
                <div className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">Fire</div>
              </div>
            </div>
          </div>

          {/* Tactical Guidance & Recommendations */}
          <div className="glass-card rounded-2xl p-6 border border-slate-800">
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-4">
              <Lightbulb className="w-4 h-4" />
              <span>AI Tactical Guidance</span>
            </div>

            <div className="space-y-3">
              {(data.recommendations || []).map((rec, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-300 flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>{rec}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
