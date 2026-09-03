import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Compass, ArrowRight, Sparkles, Check, ShieldAlert, Globe, Zap, ShieldCheck, PhoneCall, Sliders } from 'lucide-react';
import LiveThreatTicker from '../components/LiveThreatTicker';
import RiskSimulatorWidget from '../components/RiskSimulatorWidget';
import BentoRiskGrid from '../components/BentoRiskGrid';

export default function Home() {
  return (
    <div className="flex flex-col w-full bg-[#070A11] text-slate-100 min-h-screen relative overflow-hidden font-sans">
      
      {/* Background Ambient Radial Spotlights */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-b from-cyan-500/15 via-blue-600/5 to-transparent rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute top-[500px] right-0 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[160px] pointer-events-none"></div>
      
      {/* 01. Streamlined Hero Section */}
      <section className="relative z-10 pt-20 pb-12 px-4 md:px-8 max-w-7xl mx-auto w-full">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
          
          {/* Live System Status Pill */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 backdrop-blur-md mb-8 shadow-xl">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
            </span>
            <span className="text-xs font-semibold text-slate-300 tracking-wide uppercase">
              Sentinel Risk Engine Active • 195+ Countries Monitored
            </span>
          </div>

          {/* Main Hero Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1] mb-6">
            Intelligence Before Itinerary.<br />
            <span className="glow-cyan-text">Travel With Precision.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl leading-relaxed mb-10">
            Real-time AI risk evaluation modeling security, climate hazards, healthcare readiness, transportation logistics, and political stability into a unified safety index.
          </p>

          {/* Single Focused Primary CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
            <Link
              to="/analyze"
              className="glow-btn px-10 py-5 rounded-2xl text-base font-extrabold flex items-center gap-3 group transition-all shadow-2xl hover:scale-105"
            >
              <Zap className="w-5 h-5 text-slate-950 fill-slate-950" />
              <span>Analyze Your Destination</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="text-xs text-slate-500 flex items-center gap-1.5">
            <span>Or browse global node indexes in</span>
            <Link to="/destinations" className="text-cyan-400 hover:underline font-semibold flex items-center gap-0.5">
              <span>Destinations Explorer</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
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

      {/* 05. Streamlined Value Proposition Cards (Replaces dense matrix table) */}
      <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto w-full z-10 relative">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-extrabold text-white tracking-tight mb-3">Why Sentinel Outperforms Legacy Advisories</h2>
          <p className="text-slate-400 text-sm">Static travel warnings lag behind real-world events. Our dynamic multi-vector model delivers immediate clarity.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card rounded-2xl p-6 border border-slate-800">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">01. Multi-Vector Score</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Synthesizes 6 distinct environmental and civil risk vectors into a single 0–100 weighted index instead of binary government warnings.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-slate-800">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4">
              <PhoneCall className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">02. Instant Emergency Hotline</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Auto-retrieves localized Police, Ambulance, and Fire emergency contacts for over 195+ countries in one click.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-slate-800">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 mb-4">
              <Sliders className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">03. Tailored Traveler Modes</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Calibrates risk recommendations based on whether you are traveling Solo, as a Business Delegation, or with Family.
            </p>
          </div>
        </div>
      </section>

      {/* 06. CTA Portal */}
      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto w-full z-10 relative">
        <div className="relative rounded-3xl p-10 md:p-16 overflow-hidden bg-gradient-to-r from-cyan-950/80 via-slate-900 to-blue-950/80 border border-cyan-500/30 text-center shadow-2xl">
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
