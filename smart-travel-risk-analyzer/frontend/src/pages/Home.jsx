import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Shield, Zap, ArrowRight, Sparkles, MapPin, Activity, 
  Search, ShieldCheck, PhoneCall, Globe, CheckCircle2, ChevronRight,
  TrendingUp, Sliders, AlertTriangle
} from 'lucide-react';
import LiveThreatTicker from '../components/LiveThreatTicker';
import RiskSimulatorWidget from '../components/RiskSimulatorWidget';
import BentoRiskGrid from '../components/BentoRiskGrid';
import api from '../services/api';

export default function Home() {
  const navigate = useNavigate();
  const [destinations, setDestinations] = useState([]);
  const [selectedDestId, setSelectedDestId] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [quickPreviewDest, setQuickPreviewDest] = useState(null);

  useEffect(() => {
    api.get('/destinations')
      .then(res => {
        if (res.data && res.data.length > 0) {
          setDestinations(res.data);
          setQuickPreviewDest(res.data[0]);
          setSelectedDestId(String(res.data[0].id));
        }
      })
      .catch(err => console.error('Failed to load home preview destinations:', err));
  }, []);

  const handleSelectQuickDest = (dest) => {
    setQuickPreviewDest(dest);
    setSelectedDestId(String(dest.id));
  };

  const handleStartAnalysis = (e) => {
    e.preventDefault();
    if (selectedDestId) {
      navigate(`/analyze?destinationId=${selectedDestId}`);
    } else {
      navigate('/analyze');
    }
  };

  const filteredDestinations = destinations.filter(d => 
    d.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    d.country.toLowerCase().includes(searchQuery.toLowerCase())
  );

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

  const getRiskBadge = (score) => {
    if (score <= 25) return <span className="px-3 py-1 rounded-full text-xs font-black bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">VERY LOW RISK</span>;
    if (score <= 45) return <span className="px-3 py-1 rounded-full text-xs font-black bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">LOW RISK</span>;
    if (score <= 65) return <span className="px-3 py-1 rounded-full text-xs font-black bg-amber-500/10 text-amber-400 border border-amber-500/30">MEDIUM RISK</span>;
    return <span className="px-3 py-1 rounded-full text-xs font-black bg-rose-500/10 text-rose-400 border border-rose-500/30">HIGH RISK</span>;
  };

  return (
    <div className="flex flex-col w-full bg-[#070A11] text-slate-100 min-h-screen relative overflow-hidden font-sans">
      
      {/* Dynamic Background Ambient Spotlights */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[550px] bg-gradient-to-b from-cyan-500/15 via-blue-600/5 to-transparent rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute top-[600px] right-0 w-[550px] h-[550px] bg-emerald-500/10 rounded-full blur-[180px] pointer-events-none"></div>

      {/* HERO SECTION */}
      <section className="relative z-10 pt-16 pb-12 px-4 md:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Hero Column: Headline & Action Search */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Live Telemetry Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 backdrop-blur-md shadow-xl">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
              </span>
              <span className="text-xs font-bold text-slate-300 tracking-wide uppercase">
                Sentinel Live Risk Engine • 195+ Countries Monitored
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
              Intelligence Before Travel.<br />
              <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-400 bg-clip-text text-transparent">
                Precision Security Briefings.
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-slate-400 text-sm sm:text-base max-w-xl leading-relaxed">
              Evaluating global security advisories, live weather hazards, healthcare readiness, and political stability into an instant, actionable travel risk score.
            </p>

            {/* Streamlined Quick Search & Assessment Form */}
            <form onSubmit={handleStartAnalysis} className="p-2 rounded-2xl bg-slate-900/90 border border-slate-800 backdrop-blur-xl shadow-2xl flex flex-col sm:flex-row items-center gap-2 max-w-xl">
              <div className="relative flex-1 w-full">
                <Search className="w-4 h-4 text-cyan-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <select
                  value={selectedDestId}
                  onChange={(e) => {
                    const id = e.target.value;
                    setSelectedDestId(id);
                    const found = destinations.find(d => String(d.id) === String(id));
                    if (found) setQuickPreviewDest(found);
                  }}
                  className="w-full bg-transparent py-3 pl-11 pr-4 text-xs font-bold text-white focus:outline-none appearance-none cursor-pointer"
                >
                  <option value="" className="bg-slate-900 text-slate-400">Select target destination...</option>
                  {destinations.map(d => (
                    <option key={d.id} value={d.id} className="bg-slate-900 text-white">
                      {d.name}, {d.country}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="glow-btn w-full sm:w-auto px-6 py-3.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 shrink-0 transition-all hover:scale-[1.02]"
              >
                <Zap className="w-4 h-4 text-slate-950 fill-slate-950" />
                <span>Evaluate Risk</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Stat Highlights Row */}
            <div className="grid grid-cols-3 gap-4 pt-4 max-w-lg border-t border-slate-800/80 text-xs font-mono">
              <div>
                <div className="text-slate-500 font-semibold uppercase text-[10px]">Response Time</div>
                <div className="text-cyan-400 font-bold text-sm mt-0.5">&lt; 10ms Latency</div>
              </div>
              <div>
                <div className="text-slate-500 font-semibold uppercase text-[10px]">Risk Vectors</div>
                <div className="text-emerald-400 font-bold text-sm mt-0.5">6 Weighted Vectors</div>
              </div>
              <div>
                <div className="text-slate-500 font-semibold uppercase text-[10px]">Coverage</div>
                <div className="text-purple-400 font-bold text-sm mt-0.5">195+ Countries</div>
              </div>
            </div>

          </div>

          {/* Right Hero Column: Interactive Quick Destination Preview Widget */}
          <div className="lg:col-span-5">
            {quickPreviewDest ? (
              <div className="glass-card rounded-3xl p-6 md:p-8 border border-cyan-500/30 bg-gradient-to-br from-slate-900/95 via-slate-900 to-cyan-950/30 relative shadow-2xl space-y-6">
                
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-wider">
                    <MapPin className="w-4 h-4" />
                    <span>Live Intelligence Card</span>
                  </div>
                  <span className="text-[10px] font-mono font-semibold text-slate-400 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
                    Verified Telemetry
                  </span>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-3xl font-extrabold text-white tracking-tight">{quickPreviewDest.name}</h2>
                    <div className="text-xs font-bold text-cyan-400 mt-1">{quickPreviewDest.country}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-black text-white font-mono">
                      {calcScore(quickPreviewDest.riskData)} <span className="text-slate-500 text-xs font-normal">/100</span>
                    </div>
                    <div className="mt-1">{getRiskBadge(calcScore(quickPreviewDest.riskData))}</div>
                  </div>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                  {quickPreviewDest.description || 'Comprehensive destination risk profile covering security, weather hazards, and local emergency infrastructure.'}
                </p>

                {/* Sub-vector Quick Pills */}
                <div className="grid grid-cols-3 gap-2 text-[11px] font-mono">
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                    <div className="text-slate-500 text-[10px]">Security</div>
                    <div className="font-bold text-rose-400">{quickPreviewDest.riskData?.securityScore || 20}/100</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                    <div className="text-slate-500 text-[10px]">Weather</div>
                    <div className="font-bold text-cyan-400">{quickPreviewDest.riskData?.weatherScore || 20}/100</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                    <div className="text-slate-500 text-[10px]">Transport</div>
                    <div className="font-bold text-purple-400">{quickPreviewDest.riskData?.transportScore || 20}/100</div>
                  </div>
                </div>

                {/* Action Link */}
                <Link
                  to={`/analyze?destinationId=${quickPreviewDest.id}`}
                  className="glow-btn w-full py-3.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 group transition-all"
                >
                  <span>Generate Full Briefing for {quickPreviewDest.name}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

              </div>
            ) : (
              <div className="glass-card rounded-3xl p-8 text-center text-slate-500 text-xs">
                Loading live destination preview...
              </div>
            )}
          </div>

        </div>
      </section>

      {/* LIVE THREAT TICKER */}
      <LiveThreatTicker />

      {/* INTERACTIVE RISK SIMULATOR PLAYGROUND */}
      <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto w-full z-10 relative">
        <RiskSimulatorWidget />
      </section>

      {/* 6-VECTOR BENTO RISK GRID */}
      <BentoRiskGrid />

      {/* STREAMLINED CALL TO ACTION PORTAL */}
      <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto w-full z-10 relative">
        <div className="relative rounded-3xl p-10 md:p-14 overflow-hidden bg-gradient-to-r from-cyan-950/90 via-slate-900 to-blue-950/90 border border-cyan-500/30 text-center shadow-2xl">
          <div className="max-w-2xl mx-auto relative z-10 space-y-4">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Ready for Intelligent Travel Security?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Evaluate your travel itinerary in seconds with our multi-vector risk engine and access localized emergency support data.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/analyze"
                className="glow-btn px-8 py-4 rounded-xl text-xs font-extrabold inline-flex items-center gap-2 shadow-2xl hover:scale-105 transition-all"
              >
                <Zap className="w-4 h-4 text-slate-950 fill-slate-950" />
                <span>Start Risk Analysis</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/destinations"
                className="px-6 py-4 rounded-xl text-xs font-bold text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-800 transition-all"
              >
                <span>Browse All 195+ Nodes</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
