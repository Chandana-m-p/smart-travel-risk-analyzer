import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Compass, ArrowRight, Sparkles, Check, X, ShieldAlert, Globe, Zap } from 'lucide-react';
import LiveThreatTicker from '../components/LiveThreatTicker';
import RiskSimulatorWidget from '../components/RiskSimulatorWidget';
import BentoRiskGrid from '../components/BentoRiskGrid';

export default function Home() {
  return (
    <div className="flex flex-col w-full bg-[#070A11] text-slate-100 min-h-screen relative overflow-hidden font-sans">
      
      {/* Background Ambient Radial Spotlights */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-b from-cyan-500/15 via-blue-600/5 to-transparent rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute top-[400px] right-0 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[160px] pointer-events-none"></div>
      
      {/* 01. Hero Section */}
      <section className="relative z-10 pt-16 pb-12 px-4 md:px-8 max-w-7xl mx-auto w-full">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          
          {/* Live System Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 backdrop-blur-md mb-8 shadow-xl">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
            </span>
            <span className="text-xs font-semibold text-slate-300 tracking-wide uppercase">
              Sentinel Risk Engine v2.4 Active • 195+ Countries Monitored
            </span>
          </div>

          {/* Main Hero Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1] mb-6">
            Intelligence Before Itinerary.<br />
            <span className="glow-cyan-text">Travel With Precision.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-slate-400 text-lg sm:text-xl max-w-2xl leading-relaxed mb-10">
            Real-time AI risk evaluation modeling security, climate hazards, healthcare readiness, transportation logistics, and political stability into a unified safety index.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <Link
              to="/analyze"
              className="glow-btn px-8 py-4 rounded-xl text-sm font-bold flex items-center gap-2 group transition-all"
            >
              <Zap className="w-4 h-4 text-slate-950 fill-slate-950" />
              <span>Analyze Your Destination</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              to="/destinations"
              className="px-8 py-4 rounded-xl text-sm font-bold text-slate-300 bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 transition-all flex items-center gap-2 shadow-lg"
            >
              <Compass className="w-4 h-4 text-cyan-400" />
              <span>Explore Destinations</span>
            </Link>
          </div>

          {/* Quick Destination Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs text-slate-400">
            <span className="text-slate-500 font-semibold uppercase tracking-wider text-[11px] mr-1">Popular Nodes:</span>
            {[
              { name: 'Tokyo', score: '15/100', color: 'text-emerald-400 border-emerald-500/30' },
              { name: 'Dubai', score: '24/100', color: 'text-cyan-400 border-cyan-500/30' },
              { name: 'Bengaluru', score: '46/100', color: 'text-amber-400 border-amber-500/30' },
              { name: 'Paris', score: '43/100', color: 'text-amber-400 border-amber-500/30' },
              { name: 'Delhi', score: '66/100', color: 'text-rose-400 border-rose-500/30' }
            ].map((pill, idx) => (
              <Link
                key={idx}
                to="/destinations"
                className={`px-3 py-1 rounded-full bg-slate-900/60 border ${pill.color} hover:bg-slate-800 transition-all flex items-center gap-1.5`}
              >
                <span className="font-semibold text-slate-200">{pill.name}</span>
                <span className="font-mono font-bold text-[10px]">{pill.score}</span>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* 02. Live Threat Ticker */}
      <LiveThreatTicker />

      {/* 03. Interactive Risk Simulator Playground */}
      <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto w-full z-10 relative">
        <RiskSimulatorWidget />
      </section>

      {/* 04. Bento Risk Vector Grid */}
      <BentoRiskGrid />

      {/* 05. Comparative Matrix */}
      <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto w-full z-10 relative">
        <div className="glass-card rounded-2xl p-8 md:p-12 border border-slate-800">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl font-extrabold text-white tracking-tight mb-3">Why Sentinel Outperforms Legacy Advisories</h2>
            <p className="text-slate-400 text-sm">Static travel warnings often lag behind real-world events. Our dynamic multi-vector model delivers immediate clarity.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400">
                  <th className="py-4 px-4">Evaluation Metric</th>
                  <th className="py-4 px-4">Traditional Advisories</th>
                  <th className="py-4 px-4">Generic Weather Apps</th>
                  <th className="py-4 px-4 text-cyan-400 font-bold bg-cyan-500/5 rounded-t-lg">Sentinel Risk Intelligence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                <tr>
                  <td className="py-4 px-4 font-semibold text-white">Dynamic 0–100 Weighted Score</td>
                  <td className="py-4 px-4 text-slate-500"><X className="w-4 h-4 text-rose-500 inline mr-1" /> Binary warnings</td>
                  <td className="py-4 px-4 text-slate-500"><X className="w-4 h-4 text-rose-500 inline mr-1" /> Temperature only</td>
                  <td className="py-4 px-4 font-bold text-cyan-300 bg-cyan-500/5"><Check className="w-4 h-4 text-cyan-400 inline mr-1" /> Instant weighted score</td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-semibold text-white">6-Vector Cross Correlation</td>
                  <td className="py-4 px-4 text-slate-500"><X className="w-4 h-4 text-rose-500 inline mr-1" /> Isolated text blurbs</td>
                  <td className="py-4 px-4 text-slate-500"><X className="w-4 h-4 text-rose-500 inline mr-1" /> No security data</td>
                  <td className="py-4 px-4 font-bold text-cyan-300 bg-cyan-500/5"><Check className="w-4 h-4 text-cyan-400 inline mr-1" /> Full 6-vector analysis</td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-semibold text-white">Emergency Hotline Retrieval</td>
                  <td className="py-4 px-4 text-slate-500"><X className="w-4 h-4 text-rose-500 inline mr-1" /> Hard to locate</td>
                  <td className="py-4 px-4 text-slate-500"><X className="w-4 h-4 text-rose-500 inline mr-1" /> Not available</td>
                  <td className="py-4 px-4 font-bold text-cyan-300 bg-cyan-500/5"><Check className="w-4 h-4 text-cyan-400 inline mr-1" /> Police, Med & Fire contacts</td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-semibold text-white">Tailored Traveler Profiles</td>
                  <td className="py-4 px-4 text-slate-500"><X className="w-4 h-4 text-rose-500 inline mr-1" /> Static for all</td>
                  <td className="py-4 px-4 text-slate-500"><X className="w-4 h-4 text-rose-500 inline mr-1" /> None</td>
                  <td className="py-4 px-4 font-bold text-cyan-300 bg-cyan-500/5 rounded-b-lg"><Check className="w-4 h-4 text-cyan-400 inline mr-1" /> Solo, Business & Family modes</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 06. CTA Portal */}
      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto w-full z-10 relative">
        <div className="relative rounded-3xl p-10 md:p-16 overflow-hidden bg-gradient-to-r from-cyan-950/80 via-slate-900 to-blue-950/80 border border-cyan-500/30 text-center shadow-2xl">
          <div className="absolute inset-0 bg-radial-glow opacity-30 pointer-events-none"></div>
          
          <div className="max-w-2xl mx-auto relative z-10">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
              Don't Travel Blind.
            </h2>
            <p className="text-slate-300 text-base sm:text-lg mb-8">
              Analyze your next destination in seconds and generate personalized travel safety intelligence.
            </p>
            <Link
              to="/analyze"
              className="glow-btn px-10 py-5 rounded-2xl text-base font-extrabold inline-flex items-center gap-3 shadow-2xl hover:scale-105 transition-all"
            >
              <span>Get Started Free</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
