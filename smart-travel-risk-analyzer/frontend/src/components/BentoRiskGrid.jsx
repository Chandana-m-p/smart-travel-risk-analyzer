import React from 'react';
import { ShieldAlert, CloudLightning, HeartPulse, Bus, Landmark, PhoneCall, ArrowUpRight } from 'lucide-react';

export default function BentoRiskGrid() {
  return (
    <section className="w-full py-16 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-4">
          <span>6-Vector Risk Intelligence</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
          Comprehensive Risk Evaluation Architecture
        </h2>
        <p className="text-slate-400 text-base md:text-lg">
          Unlike standard binary travel advisories, Sentinel continuously analyzes 6 distinct environmental and civil risk vectors to compute a single actionable risk index.
        </p>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1: Security & Defense (Large 2-col span) */}
        <div className="md:col-span-2 glass-card glass-card-hover rounded-2xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute right-0 top-0 w-64 h-64 bg-rose-500/10 rounded-full blur-3xl group-hover:bg-rose-500/20 transition-all pointer-events-none"></div>
          <div>
            <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 mb-6">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Security & Civil Threat Detection</h3>
            <p className="text-slate-400 text-sm max-w-xl mb-6">
              Monitors regional civil unrest, active security advisories, and crime patterns to protect travelers from localized threats in real time.
            </p>
          </div>
          
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-800 text-xs">
            <div>
              <div className="text-slate-500 font-semibold mb-1">Weight</div>
              <div className="text-slate-200 font-bold text-sm">25% Security</div>
            </div>
            <div>
              <div className="text-slate-500 font-semibold mb-1">Crime Weight</div>
              <div className="text-slate-200 font-bold text-sm">20% Index</div>
            </div>
            <div>
              <div className="text-slate-500 font-semibold mb-1">Latency</div>
              <div className="text-emerald-400 font-bold text-sm">Real-Time</div>
            </div>
          </div>
        </div>

        {/* Card 2: Weather & Climate Hazard */}
        <div className="glass-card glass-card-hover rounded-2xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none"></div>
          <div>
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-6">
              <CloudLightning className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Extreme Weather & Hazards</h3>
            <p className="text-slate-400 text-sm mb-4">
              Predictive climate monitoring for monsoons, heatwaves, typhoons, and seasonal weather disruptions.
            </p>
          </div>
          <div className="text-xs text-cyan-400 font-bold flex items-center gap-1">
            <span>15% Model Weight</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Card 3: Health & Infrastructure */}
        <div className="glass-card glass-card-hover rounded-2xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden group">
          <div>
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 mb-6">
              <HeartPulse className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Healthcare & Medical Readiness</h3>
            <p className="text-slate-400 text-sm mb-4">
              Assesses hospital density, local medical emergency responsiveness, and endemic health warnings.
            </p>
          </div>
          <div className="text-xs text-blue-400 font-bold flex items-center gap-1">
            <span>15% Model Weight</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Card 4: Transportation Logistics */}
        <div className="glass-card glass-card-hover rounded-2xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden group">
          <div>
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 mb-6">
              <Bus className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Transit & Transport Safety</h3>
            <p className="text-slate-400 text-sm mb-4">
              Evaluates road safety standards, public transit reliability, and local flight/rail infrastructure status.
            </p>
          </div>
          <div className="text-xs text-purple-400 font-bold flex items-center gap-1">
            <span>15% Model Weight</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Card 5: Political & Emergency Dispatch (Large 1-col) */}
        <div className="glass-card glass-card-hover rounded-2xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden group">
          <div>
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6">
              <PhoneCall className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Emergency Hotlines & Dispatch</h3>
            <p className="text-slate-400 text-sm mb-4">
              Instant auto-retrieval of localized Police (100/911/999), Ambulance, and Fire services for over 195+ countries.
            </p>
          </div>
          <div className="text-xs text-emerald-400 font-bold flex items-center gap-1">
            <span>Instant Dispatch Protocol</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </div>
        </div>

      </div>
    </section>
  );
}
