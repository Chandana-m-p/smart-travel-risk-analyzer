import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { 
  Shield, ShieldAlert, ShieldCheck, Printer, RefreshCw, 
  PhoneCall, AlertTriangle, Lightbulb, MapPin, Activity, Check,
  CloudSun, Thermometer, Radio, Flame, Briefcase, CheckSquare, Square, Copy, Smartphone, CheckCircle2
} from 'lucide-react';
import { saveOfflineReport, isReportSavedOffline } from '../utils/offlineStorage';

export default function RiskResult() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [checkedItems, setCheckedItems] = useState({});
  const [copiedNumber, setCopiedNumber] = useState('');
  const [isOfflineSaved, setIsOfflineSaved] = useState(false);

  useEffect(() => {
    axios.get(`http://localhost:8081/api/analyses/${id}`)
      .then(res => {
        setData(res.data);
        setLoading(false);
        if (res.data) {
          setIsOfflineSaved(isReportSavedOffline(res.data.id));
        }
      })
      .catch(err => {
        console.error(err);
        setError('Failed to load destination risk analysis.');
        setLoading(false);
      });
  }, [id]);

  const handleSaveOffline = () => {
    if (data) {
      saveOfflineReport(data);
      setIsOfflineSaved(true);
    }
  };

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

  const toggleCheck = (itemId) => {
    setCheckedItems(prev => ({ ...prev, [itemId]: !prev[itemId] }));
  };

  const handleCopyNumber = (num, label) => {
    navigator.clipboard.writeText(num);
    setCopiedNumber(label);
    setTimeout(() => setCopiedNumber(''), 2000);
  };

  const getDynamicPackingChecklist = () => {
    const list = [
      { id: 'item-1', label: 'Government ID & Passport Digital Backups (Offline Storage)', category: 'Essential', icon: '📄' },
      { id: 'item-2', label: 'Travel Insurance Documents & Emergency Contact Card', category: 'Essential', icon: '💳' }
    ];

    if ((data.crime || 0) >= 40 || (data.security || 0) >= 40) {
      list.push(
        { id: 'item-3', label: 'Anti-Theft RFID Shield Pouch & Hidden Body Wallet', category: 'Security', icon: '🛡️' },
        { id: 'item-4', label: 'TSA-Approved Slash-Resistant Cable Lock for Luggage', category: 'Security', icon: '🔒' }
      );
    }
    if ((data.weather || 0) >= 40) {
      list.push(
        { id: 'item-5', label: 'Thermal Hydration Flask & Rehydration Electrolyte Packets', category: 'Weather', icon: '🌧️' },
        { id: 'item-6', label: 'Compact Weather-Resistant Shell Jacket & Waterproof Pouch', category: 'Weather', icon: '⚡' }
      );
    }
    if ((data.health || 0) >= 40) {
      list.push(
        { id: 'item-7', label: 'Travelers First Aid Kit & Prescribed Medication Cards', category: 'Health', icon: '🏥' },
        { id: 'item-8', label: 'Portable Water Purification Straw / Tablets', category: 'Health', icon: '💧' }
      );
    }
    if ((data.transportation || 0) >= 40) {
      list.push(
        { id: 'item-9', label: 'Offline GPS Maps (Mapbox/Google Offline Downloaded)', category: 'Transit', icon: '🗺️' },
        { id: 'item-10', label: 'High-Capacity 20,000mAh Power Bank & Universal Adapter', category: 'Transit', icon: '🔋' }
      );
    }
    return list;
  };

  const checklistItems = getDynamicPackingChecklist();
  const completedCount = checklistItems.filter(item => checkedItems[item.id]).length;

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
            onClick={handleSaveOffline}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              isOfflineSaved
                ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/40'
                : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
            }`}
          >
            {isOfflineSaved ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Smartphone className="w-4 h-4 text-cyan-400" />}
            <span>{isOfflineSaved ? 'Saved Offline' : 'Save Brief Offline'}</span>
          </button>

          <button
            onClick={handlePrint}
            className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-800 transition-all flex items-center gap-1.5"
          >
            <Printer className="w-4 h-4 text-cyan-400" />
            <span>Export / Print</span>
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

            {/* Dynamic Risk Weight Profile Badge */}
            {data.weightProfileApplied && (
              <div className="mt-4 p-3.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-xs text-slate-200">
                <div className="flex items-center gap-2 font-bold text-cyan-400 mb-1">
                  <Shield className="w-4 h-4" />
                  <span>Dynamic Weight Engine: {data.weightProfileApplied}</span>
                </div>
                <p className="text-[11px] text-slate-300 font-mono">
                  Calculated Weights: <span className="text-white font-semibold">{data.weightBreakdown}</span>
                </p>
              </div>
            )}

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
                <Radio className="w-4 h-4 text-emerald-400 shrink-0" />
                <div>
                  <div className="font-bold text-white">{data.diplomaticAdvisoryLevel || 'Level 1: Standard Precautions'}</div>
                  <div className="text-[10px] text-slate-400">State Dept Diplomatic Stream</div>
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

          {/* Breakdown Vector Scores */}
          <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
            <div className="text-xs font-bold text-cyan-400 uppercase tracking-wider">Risk Vector Score Matrix</div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              {[
                { name: 'Security', val: data.security, color: 'text-rose-400 border-rose-500/30 bg-rose-500/10' },
                { name: 'Crime Rate', val: data.crime, color: 'text-amber-400 border-amber-500/30 bg-amber-500/10' },
                { name: 'Weather Hazards', val: data.weather, color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10' },
                { name: 'Health & Medical', val: data.health, color: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10' },
                { name: 'Transit Infra', val: data.transportation, color: 'text-purple-400 border-purple-500/30 bg-purple-500/10' },
                { name: 'Political Stability', val: data.political, color: 'text-indigo-400 border-indigo-500/30 bg-indigo-500/10' },
              ].map(v => (
                <div key={v.name} className={`p-3 rounded-xl border ${v.color}`}>
                  <div className="text-[10px] font-bold text-slate-300 uppercase">{v.name}</div>
                  <div className={`font-mono text-xl font-extrabold ${v.color.split(' ')[0]}`}>{v.val}/100</div>
                </div>
              ))}
            </div>
          </div>

          {/* DYNAMIC SAFETY PACKING & PREPARATION CHECKLIST */}
          <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                <Briefcase className="w-4 h-4" />
                <span>Smart Safety Packing & Contingency Checklist</span>
              </div>
              <span className="text-[11px] font-mono text-slate-400 font-semibold bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
                {completedCount} / {checklistItems.length} Packed
              </span>
            </div>

            <p className="text-xs text-slate-400">Dynamically generated emergency gear and preparation checklist for {data.destination}:</p>

            <div className="space-y-2 text-xs">
              {checklistItems.map(item => {
                const isDone = !!checkedItems[item.id];
                return (
                  <div
                    key={item.id}
                    onClick={() => toggleCheck(item.id)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                      isDone
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300 line-through opacity-80'
                        : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-base">{item.icon}</span>
                      <span className="font-semibold">{item.label}</span>
                    </div>
                    <div className="shrink-0 text-slate-400">
                      {isDone ? <CheckSquare className="w-4 h-4 text-emerald-400" /> : <Square className="w-4 h-4 text-slate-600" />}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Column: Emergency Services & Recommendations */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Emergency Hotlines with Quick-Dial */}
          <div className="glass-card rounded-2xl p-6 border border-slate-800 bg-gradient-to-b from-slate-900/90 to-rose-950/20">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-rose-400 text-xs font-bold uppercase tracking-wider">
                <PhoneCall className="w-4 h-4" />
                <span>Local Emergency Hotlines</span>
              </div>
              {copiedNumber && (
                <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
                  Copied {copiedNumber}!
                </span>
              )}
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              {[
                { label: 'Police', num: data.emergencyPolice || '100' },
                { label: 'Ambulance', num: data.emergencyAmbulance || '108' },
                { label: 'Fire', num: data.emergencyFire || '101' }
              ].map(item => (
                <button
                  key={item.label}
                  onClick={() => handleCopyNumber(item.num, item.label)}
                  title={`Click to copy ${item.label} hotline: ${item.num}`}
                  className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 hover:border-rose-500/40 hover:bg-rose-500/10 transition-all text-left group"
                >
                  <div className="font-mono font-black text-rose-400 text-lg flex items-center justify-between">
                    <span>{item.num}</span>
                    <Copy className="w-3 h-3 text-slate-600 group-hover:text-rose-400 transition-colors" />
                  </div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">{item.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* AI COPILOT RISK MITIGATION ADVISOR */}
          <div className="glass-card rounded-2xl p-6 border border-cyan-500/30 bg-gradient-to-br from-slate-900/90 via-cyan-950/20 to-slate-900/90 space-y-3">
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-extrabold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <span>AI Copilot Risk Mitigation Protocol</span>
            </div>
            
            <p className="text-xs text-slate-300 leading-relaxed">
              Based on active threat vectors in <strong className="text-white">{data.destination}</strong>:
            </p>

            <div className="space-y-2 text-xs font-mono">
              <div className="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800 text-slate-300 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                <span>Active Profile: <strong className="text-cyan-400">{data.weightProfileApplied || 'Standard Baseline'}</strong></span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800 text-slate-300 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-purple-400"></span>
                <span>Weight Allocation: <strong className="text-purple-300">{data.weightBreakdown || 'Security 25%, Crime 20%'}</strong></span>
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

          {/* Verified Destination Details Quick Reference */}
          <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-3 text-xs">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Destination Overview</div>
            
            <div className="flex justify-between py-1 border-b border-slate-800/80">
              <span className="text-slate-400">Best Season:</span>
              <span className="font-semibold text-white">{data.bestTravelSeason || 'Oct - Mar'}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800/80">
              <span className="text-slate-400">Local Currency:</span>
              <span className="font-semibold text-white">{data.currency || 'INR (₹)'}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-400">Primary Languages:</span>
              <span className="font-semibold text-white">{data.languages || 'English, Kannada'}</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
