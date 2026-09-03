import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Search, MapPin, Compass, ArrowRight, ShieldCheck, PhoneCall, Sparkles, Filter, Shield, Bell } from 'lucide-react';
import { useRiskPreference } from '../context/RiskPreferenceContext';
import ThreatAlertSubscriptionModal from '../components/ThreatAlertSubscriptionModal';

export default function Destinations() {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterLevel, setFilterLevel] = useState('ALL');
  const [subscribingDest, setSubscribingDest] = useState(null);
  const { isLowDensityLowRisk } = useRiskPreference();

  useEffect(() => {
    axios.get('http://localhost:8081/api/destinations')
      .then(res => {
        setDestinations(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load destinations:', err);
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

  const getLevelBadge = (score) => {
    if (score <= 25) return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">VERY LOW</span>;
    if (score <= 45) return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">LOW RISK</span>;
    if (score <= 65) return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30">MEDIUM</span>;
    return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-500/10 text-rose-400 border border-rose-500/30">HIGH RISK</span>;
  };

  const filtered = destinations.filter(d => {
    const score = calcScore(d.riskData);

    // Global Low Density Low Risk mode enforcement
    if (isLowDensityLowRisk && score > 45) {
      return false;
    }

    const matchesSearch = d.name.toLowerCase().includes(search.toLowerCase()) || 
                          d.country.toLowerCase().includes(search.toLowerCase());
    if (!matchesSearch) return false;

    if (filterLevel === 'ALL') return true;
    if (filterLevel === 'LOW' && score <= 35) return true;
    if (filterLevel === 'MEDIUM' && score > 35 && score <= 60) return true;
    if (filterLevel === 'HIGH' && score > 60) return true;
    return false;
  });

  return (
    <div className="min-h-screen bg-[#070A11] text-slate-100 py-12 px-4 md:px-8 max-w-7xl mx-auto relative overflow-hidden font-sans">
      
      {/* Background Spotlights */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none"></div>

      {/* Page Header */}
      {isLowDensityLowRisk && (
        <div className="mb-6 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center justify-between shadow-lg shadow-emerald-500/5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold shrink-0">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-white uppercase tracking-wider block">Global Preference Active: Low Density, Low Risk Mode</span>
              <span className="text-slate-300 text-[11px]">Displaying verified low-risk destinations and low-density travel environments worldwide.</span>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-[10px] font-extrabold uppercase tracking-wider">
            FILTER ACTIVE
          </span>
        </div>
      )}

      <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12 border-b border-slate-800 pb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Global Node Network</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">Explore Destinations</h1>
          <p className="text-slate-400 text-sm sm:text-base mt-2">Discover real-time security, weather, and healthcare readiness indexes for global locations.</p>
        </div>

        {/* Search & Risk Filter Bar */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-72">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search destination or country..."
              className="w-full bg-slate-900/90 border border-slate-800 focus:border-cyan-500 rounded-xl py-2.5 pl-10 pr-4 text-xs text-slate-200 placeholder-slate-500 focus:outline-none transition-all"
            />
          </div>

          <div className="flex items-center bg-slate-900/90 p-1 rounded-xl border border-slate-800 text-xs">
            {['ALL', 'LOW', 'MEDIUM', 'HIGH'].map(lvl => (
              <button
                key={lvl}
                onClick={() => setFilterLevel(lvl)}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                  filterLevel === lvl ? 'bg-cyan-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Destinations Cards Grid */}
      {loading ? (
        <div className="py-20 text-center text-slate-400 text-sm">Loading destination nodes from Sentinel Risk Engine...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(d => {
            const score = calcScore(d.riskData);
            const rd = d.riskData || {};
            return (
              <div 
                key={d.id} 
                className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between border border-slate-800 relative overflow-hidden group"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white leading-tight">{d.name}</h3>
                        <span className="text-xs text-slate-400 font-semibold">{d.country}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSubscribingDest(d.name)}
                        className="p-1.5 rounded-lg bg-slate-900 hover:bg-cyan-500/20 border border-slate-800 hover:border-cyan-500/30 text-slate-400 hover:text-cyan-400 transition-all"
                        title={`Subscribe to real-time risk alerts for ${d.name}`}
                      >
                        <Bell className="w-3.5 h-3.5" />
                      </button>
                      {getLevelBadge(score)}
                    </div>
                  </div>

                  <p className="text-xs text-slate-400 line-clamp-3 mb-6 leading-relaxed">
                    {d.description || "Comprehensive destination risk profile covering local security, crime patterns, and weather hazards."}
                  </p>

                  {/* Score Vector Pills */}
                  <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 mb-6 text-[11px]">
                    <div>
                      <div className="text-slate-500">Security</div>
                      <div className="font-mono font-bold text-rose-400">{rd.securityScore || 0}/100</div>
                    </div>
                    <div>
                      <div className="text-slate-500">Weather</div>
                      <div className="font-mono font-bold text-cyan-400">{rd.weatherScore || 0}/100</div>
                    </div>
                    <div>
                      <div className="text-slate-500">Transport</div>
                      <div className="font-mono font-bold text-purple-400">{rd.transportScore || 0}/100</div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-800/80">
                  <Link
                    to={`/destinations/${d.id}`}
                    className="py-2.5 text-center text-xs font-bold text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 rounded-xl transition-all"
                  >
                    View Details
                  </Link>

                  <Link
                    to={`/analyze?destinationId=${d.id}`}
                    className="glow-btn py-2.5 text-center text-xs font-extrabold rounded-xl transition-all flex items-center justify-center gap-1"
                  >
                    <span>Analyze Trip</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}

          {filtered.length === 0 && (
            <div className="col-span-full py-16 text-center text-slate-500 text-sm">
              No destinations match your search and filter criteria.
            </div>
          )}
        </div>
      )}

      {subscribingDest && (
        <ThreatAlertSubscriptionModal
          destinationName={subscribingDest}
          onClose={() => setSubscribingDest(null)}
        />
      )}
    </div>
  );
}
