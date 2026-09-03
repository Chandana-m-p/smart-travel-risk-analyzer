import React, { useState, useEffect } from 'react';
import { ShieldCheck, ShieldAlert, AlertTriangle, ChevronRight, Sparkles, MapPin, UserCheck, Shield } from 'lucide-react';
import { useRiskPreference } from '../context/RiskPreferenceContext';

const mockSimData = {
  tokyo: {
    name: 'Tokyo',
    country: 'Japan',
    overallScore: 15,
    riskLevel: 'VERY LOW',
    levelColor: 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10',
    scores: { security: 15, crime: 10, weather: 60, health: 15, transport: 10, political: 5 },
    recommendations: [
      'Standard precautions apply.',
      'Excellent emergency response infrastructure.',
      'Monitor seasonal typhoon advisories if traveling Autumn.'
    ]
  },
  singapore: {
    name: 'Singapore',
    country: 'Singapore',
    overallScore: 18,
    riskLevel: 'VERY LOW',
    levelColor: 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10',
    scores: { security: 10, crime: 15, weather: 30, health: 10, transport: 10, political: 5 },
    recommendations: [
      'Extremely safe urban environment with top-tier healthcare.',
      'Adhere strictly to local regulations and civic codes.'
    ]
  },
  dubai: {
    name: 'Dubai',
    country: 'UAE',
    overallScore: 24,
    riskLevel: 'LOW',
    levelColor: 'text-cyan-400 border-cyan-500/40 bg-cyan-500/10',
    scores: { security: 20, crime: 15, weather: 85, health: 20, transport: 15, political: 10 },
    recommendations: [
      'Low security risk; high outdoor temperature advisory.',
      'Respect local cultural customs and dress codes in public areas.'
    ]
  },
  bengaluru: {
    name: 'Bengaluru',
    country: 'India',
    overallScore: 46,
    riskLevel: 'MEDIUM',
    levelColor: 'text-amber-400 border-amber-500/40 bg-amber-500/10',
    scores: { security: 68, crime: 54, weather: 35, health: 43, transport: 59, political: 27 },
    recommendations: [
      'Exercise increased caution in crowded commercial corridors.',
      'Localized monsoon waterlogging alerts active during heavy rainfall.'
    ]
  },
  paris: {
    name: 'Paris',
    country: 'France',
    overallScore: 42,
    riskLevel: 'LOW',
    levelColor: 'text-cyan-400 border-cyan-500/40 bg-cyan-500/10',
    scores: { security: 45, crime: 50, weather: 35, health: 25, transport: 40, political: 65 },
    recommendations: [
      'Remain alert for pickpocketing in tourist hotspots and metro lines.',
      'Check local announcements for scheduled civil demonstrations.'
    ]
  },
  delhi: {
    name: 'Delhi',
    country: 'India',
    overallScore: 66,
    riskLevel: 'HIGH',
    levelColor: 'text-rose-400 border-rose-500/40 bg-rose-500/10',
    scores: { security: 70, crime: 65, weather: 80, health: 60, transport: 55, political: 45 },
    recommendations: [
      'Elevated weather and air quality factors detected.',
      'Avoid unlit or isolated transit routes after dark.',
      'Use bottled drinking water and pre-arranged trusted transportation.'
    ]
  }
};

export default function RiskSimulatorWidget() {
  const { isLowDensityLowRisk } = useRiskPreference();
  const [selectedKey, setSelectedKey] = useState(isLowDensityLowRisk ? 'tokyo' : 'bengaluru');
  const [profile, setProfile] = useState('solo');
  
  useEffect(() => {
    if (isLowDensityLowRisk) {
      setSelectedKey('tokyo');
    }
  }, [isLowDensityLowRisk]);

  const current = mockSimData[selectedKey] || mockSimData['tokyo'];

  return (
    <div className="w-full glass-card rounded-2xl border border-slate-800 p-6 md:p-8 relative overflow-hidden shadow-2xl">
      {/* Dynamic Ambient Background Glow */}
      <div className="absolute -right-20 -top-20 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8 border-b border-slate-800/80 pb-6">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4" />
            <span>Interactive Risk Engine Simulator</span>
          </div>
          <h3 className="text-2xl font-bold text-white tracking-tight">Real-Time Risk Calculation Playground</h3>
          <p className="text-sm text-slate-400">Select a travel destination and traveler profile to test our weighted risk evaluation model live.</p>
        </div>

        {/* Profile Selector */}
        <div className="flex items-center bg-slate-900/90 p-1.5 rounded-xl border border-slate-800 text-xs shrink-0">
          <button 
            onClick={() => setProfile('solo')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${profile === 'solo' ? 'bg-cyan-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'}`}
          >
            Solo Traveler
          </button>
          <button 
            onClick={() => setProfile('business')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${profile === 'business' ? 'bg-cyan-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'}`}
          >
            Business Trip
          </button>
        </div>
      </div>

      {/* Main Interactive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Destination Selectors */}
        <div className="lg:col-span-4 flex flex-col gap-3">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Select Destination Demo</label>
          {Object.keys(mockSimData).map((key) => {
            const item = mockSimData[key];
            const isSelected = key === selectedKey;
            return (
              <button
                key={key}
                onClick={() => setSelectedKey(key)}
                className={`flex items-center justify-between p-3.5 rounded-xl border transition-all text-left ${
                  isSelected 
                    ? 'bg-slate-800/90 border-cyan-500/60 shadow-lg shadow-cyan-500/10' 
                    : 'bg-slate-900/50 border-slate-800/70 hover:bg-slate-800/40 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-3">
                  <MapPin className={`w-4 h-4 ${isSelected ? 'text-cyan-400' : 'text-slate-500'}`} />
                  <div>
                    <div className="text-sm font-bold text-slate-200">{item.name}</div>
                    <div className="text-xs text-slate-400">{item.country}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded text-xs font-extrabold border ${item.levelColor}`}>
                    {item.overallScore}/100
                  </span>
                  <ChevronRight className={`w-4 h-4 ${isSelected ? 'text-cyan-400' : 'text-slate-600'}`} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Column: Dynamic Score Visualization */}
        <div className="lg:col-span-8 bg-slate-950/60 border border-slate-800/80 rounded-xl p-6 flex flex-col justify-between">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-medium text-slate-400 uppercase">Calculated Sentinel Score</span>
              <div className="flex items-baseline gap-3 mt-1">
                <h4 className="text-4xl font-extrabold text-white">{current.name}</h4>
                <span className={`px-3 py-1 rounded-full text-xs font-extrabold border uppercase tracking-wider ${current.levelColor}`}>
                  {current.riskLevel} RISK
                </span>
              </div>
            </div>

            {/* Circular Metric Display */}
            <div className="flex items-center gap-4 bg-slate-900/80 px-5 py-3 rounded-2xl border border-slate-800">
              <div className="text-right">
                <div className="text-2xl font-black text-white">{current.overallScore} <span className="text-slate-500 text-sm font-medium">/ 100</span></div>
                <div className="text-[10px] text-cyan-400 font-bold uppercase">Weighted Index</div>
              </div>
              <Shield className={`w-8 h-8 ${current.overallScore <= 35 ? 'text-emerald-400' : current.overallScore <= 60 ? 'text-amber-400' : 'text-rose-400'}`} />
            </div>
          </div>

          {/* Sub-Vector Progress Bars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            {[
              { label: 'Security & Safety', value: current.scores.security, color: 'bg-rose-500' },
              { label: 'Crime Index', value: current.scores.crime, color: 'bg-amber-500' },
              { label: 'Weather Hazard', value: current.scores.weather, color: 'bg-cyan-500' },
              { label: 'Health & Medical', value: current.scores.health, color: 'bg-blue-500' },
              { label: 'Transportation Risk', value: current.scores.transport, color: 'bg-purple-500' },
              { label: 'Political Stability', value: current.scores.political, color: 'bg-emerald-500' }
            ].map((sub, idx) => (
              <div key={idx} className="bg-slate-900/60 p-3 rounded-lg border border-slate-800/60">
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-semibold text-slate-300">{sub.label}</span>
                  <span className="font-mono font-bold text-slate-200">{sub.value}/100</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${sub.color}`} 
                    style={{ width: `${sub.value}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          {/* Generated Recommendations */}
          <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-xl">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-300 mb-2">
              <UserCheck className="w-4 h-4 text-cyan-400" />
              <span>AI Tactical Guidance ({profile === 'solo' ? 'Solo Traveler' : 'Business Delegation'})</span>
            </div>
            <ul className="space-y-1.5">
              {current.recommendations.map((rec, i) => (
                <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                  <span className="text-cyan-400 mt-0.5">•</span>
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

      </div>
    </div>
  );
}
