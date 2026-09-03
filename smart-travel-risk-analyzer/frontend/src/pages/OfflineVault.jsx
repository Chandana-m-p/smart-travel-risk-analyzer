import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Shield, PhoneCall, Trash2, ExternalLink, Calendar, AlertTriangle, CheckCircle2, Briefcase, WifiOff, FileText } from 'lucide-react';
import { getOfflineReports, deleteOfflineReport } from '../utils/offlineStorage';

export default function OfflineVault() {
  const [reports, setReports] = useState([]);
  const [selectedReport, setSelectedReport] = useState(null);

  useEffect(() => {
    const loaded = getOfflineReports();
    setReports(loaded);
    if (loaded.length > 0) {
      setSelectedReport(loaded[0]);
    }
  }, []);

  const handleDelete = (id, e) => {
    e.stopPropagation();
    deleteOfflineReport(id);
    const updated = getOfflineReports();
    setReports(updated);
    if (selectedReport && String(selectedReport.id) === String(id)) {
      setSelectedReport(updated.length > 0 ? updated[0] : null);
    }
  };

  const getRiskBadge = (level) => {
    switch (level) {
      case 'VERY LOW':
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">VERY LOW RISK</span>;
      case 'LOW':
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">LOW RISK</span>;
      case 'MEDIUM':
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-500/10 text-amber-400 border border-amber-500/30">MEDIUM RISK</span>;
      default:
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-500/10 text-rose-400 border border-rose-500/30">{level} RISK</span>;
    }
  };

  return (
    <div className="min-h-screen bg-[#070A11] text-slate-100 py-12 px-4 md:px-8 max-w-7xl mx-auto relative font-sans">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-2">
            <WifiOff className="w-3.5 h-3.5" />
            <span>Offline Emergency Storage Vault</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Offline Risk Briefs & Emergency Contacts</h1>
          <p className="text-xs text-slate-400 mt-1">Access saved travel reports, local emergency hotlines, and packing lists without an internet connection.</p>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs text-slate-400 bg-slate-950 p-3 rounded-xl border border-slate-800">
          <Shield className="w-4 h-4 text-emerald-400" />
          <span>{reports.length} Briefs Saved Offline</span>
        </div>
      </div>

      {reports.length === 0 ? (
        <div className="glass-card rounded-2xl p-12 text-center border border-slate-800 space-y-4 max-w-md mx-auto my-12">
          <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500 mx-auto">
            <FileText className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-bold text-white">No Offline Briefs Saved</h3>
          <p className="text-xs text-slate-400">
            Generate a trip risk assessment and click <strong className="text-cyan-400">"Save Brief Offline"</strong> to store emergency hotlines & packing lists locally for offline access abroad.
          </p>
          <Link to="/analyze" className="glow-btn inline-block px-5 py-2.5 rounded-xl text-xs font-bold">
            Analyze Trip & Save Offline
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: List of Saved Reports */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Saved Emergency Briefs</h3>
            
            {reports.map((r) => {
              const isSelected = selectedReport && String(selectedReport.id) === String(r.id);
              return (
                <div
                  key={r.id}
                  onClick={() => setSelectedReport(r)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between group ${
                    isSelected
                      ? 'bg-cyan-500/15 border-cyan-500/40 text-white shadow-lg shadow-cyan-500/10'
                      : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:bg-slate-800/80'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="font-bold text-sm text-white flex items-center gap-2">
                      <span>{r.destination}, {r.country}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[10px] text-slate-400 font-mono">
                      <span>Score: <strong className="text-cyan-400">{r.overallScore}/100</strong></span>
                      <span>•</span>
                      <span>Saved: {new Date(r.savedAt).toLocaleDateString()}</span>
                    </div>
                    <div>{getRiskBadge(r.riskLevel)}</div>
                  </div>

                  <button
                    onClick={(e) => handleDelete(r.id, e)}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                    title="Remove from Offline Vault"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Right Column: Active Selected Offline Brief Viewer */}
          {selectedReport && (
            <div className="lg:col-span-8 space-y-6">
              <div className="glass-card rounded-2xl p-6 sm:p-8 border border-slate-800 space-y-6">
                
                {/* Brief Title Bar */}
                <div className="flex items-start justify-between border-b border-slate-800 pb-4">
                  <div>
                    <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider block">OFFLINE EMERGENCY BRIEF AVAILABLE</span>
                    <h2 className="text-2xl font-extrabold text-white">{selectedReport.destination}, {selectedReport.country}</h2>
                  </div>
                  <Link
                    to={`/analysis/${selectedReport.id}`}
                    className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-cyan-400 text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <span>Full Live Analysis</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {/* Emergency Hotlines Quick Dial Cards */}
                <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
                  <div className="flex items-center gap-2 text-rose-400 text-xs font-bold uppercase tracking-wider">
                    <PhoneCall className="w-4 h-4" />
                    <span>Local Offline Emergency Hotlines</span>
                  </div>

                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                      <div className="font-mono font-black text-rose-400 text-xl">{selectedReport.emergencyPolice || '100'}</div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase mt-1">Police</div>
                    </div>
                    <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                      <div className="font-mono font-black text-rose-400 text-xl">{selectedReport.emergencyAmbulance || '108'}</div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase mt-1">Ambulance</div>
                    </div>
                    <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                      <div className="font-mono font-black text-rose-400 text-xl">{selectedReport.emergencyFire || '101'}</div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase mt-1">Fire</div>
                    </div>
                  </div>
                </div>

                {/* Vector Scores Matrix */}
                <div className="space-y-2 text-xs">
                  <span className="font-bold text-slate-400 uppercase tracking-wider block">Risk Vector Breakdown</span>
                  <div className="grid grid-cols-3 gap-2 font-mono">
                    <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-center">
                      <span className="text-[10px] text-slate-500 block">SECURITY</span>
                      <span className="text-rose-400 font-extrabold text-base">{selectedReport.security}/100</span>
                    </div>
                    <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-center">
                      <span className="text-[10px] text-slate-500 block">CRIME</span>
                      <span className="text-amber-400 font-extrabold text-base">{selectedReport.crime}/100</span>
                    </div>
                    <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-center">
                      <span className="text-[10px] text-slate-500 block">WEATHER</span>
                      <span className="text-emerald-400 font-extrabold text-base">{selectedReport.weather}/100</span>
                    </div>
                  </div>
                </div>

                {/* Recommendations */}
                <div className="space-y-2 text-xs">
                  <span className="font-bold text-slate-400 uppercase tracking-wider block">Offline Safety Guidance</span>
                  <div className="space-y-2">
                    {(selectedReport.recommendations || []).map((rec, i) => (
                      <div key={i} className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{rec}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
}
