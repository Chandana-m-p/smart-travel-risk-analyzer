import React, { useState, useEffect } from 'react';
import { ShieldAlert, AlertTriangle, CheckCircle2, Thermometer, Wind, Activity, Radio } from 'lucide-react';

const initialThreatAlerts = [
  { id: 1, city: 'Tokyo, Japan', score: 15, level: 'VERY LOW', icon: CheckCircle2, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/30', text: 'All security systems green. Optimal travel window.' },
  { id: 2, city: 'Paris, France', score: 48, level: 'MEDIUM', icon: AlertTriangle, color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/30', text: 'Civil protest scheduled in Sector 4. High security presence.' },
  { id: 3, city: 'Dubai, UAE', score: 20, level: 'LOW', icon: Thermometer, color: 'text-cyan-400', bg: 'bg-cyan-500/10 border-cyan-500/30', text: 'Extreme heat warning (41°C). Maintain hydration.' },
  { id: 4, city: 'Delhi, India', score: 70, level: 'HIGH', icon: ShieldAlert, color: 'text-rose-400', bg: 'bg-rose-500/10 border-rose-500/30', text: 'AQI alert & heavy rainfall expected in northern corridors.' },
  { id: 5, city: 'Sydney, Australia', score: 22, level: 'LOW', icon: Wind, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/30', text: 'Coastal wind advisory in effect. Public transport operational.' },
  { id: 6, city: 'London, UK', score: 32, level: 'LOW', icon: Activity, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/30', text: 'Minor transit delays on Central line. Security status normal.' },
];

export default function LiveThreatTicker() {
  const [alerts, setAlerts] = useState(initialThreatAlerts);
  const [sseConnected, setSseConnected] = useState(false);

  useEffect(() => {
    let eventSource;
    try {
      eventSource = new EventSource('/api/threats/stream');
      eventSource.onopen = () => setSseConnected(true);
      eventSource.addEventListener('INIT', (event) => {
        setSseConnected(true);
      });
      eventSource.onerror = () => {
        setSseConnected(false);
        eventSource?.close();
      };
    } catch (err) {
      setSseConnected(false);
    }
    return () => {
      if (eventSource) eventSource.close();
    };
  }, []);
  return (
    <div className="w-full bg-[#0B0F19]/90 border-y border-slate-800/80 backdrop-blur-md overflow-hidden py-3">
      <div className="flex items-center">
        {/* Fixed Label */}
        <div className="z-10 bg-[#0B0F19] px-4 py-1 flex items-center gap-2 border-r border-slate-800 shrink-0 shadow-lg">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500"></span>
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
            LIVE RISK TICKER {sseConnected && <span className="text-[10px] text-cyan-400 font-mono font-bold ml-1.5 px-1.5 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30">SSE ACTIVE</span>}
          </span>
        </div>

        {/* Scrolling Ticker Track */}
        <div className="flex overflow-hidden relative w-full">
          <div className="animate-ticker flex items-center gap-6 pl-6">
            {[...alerts, ...alerts].map((alert, index) => {
              const Icon = alert.icon || ShieldAlert;
              return (
                <div 
                  key={`${alert.id}-${index}`} 
                  className={`flex items-center gap-3 px-3.5 py-1.5 rounded-full border text-xs font-medium backdrop-blur-sm shrink-0 ${alert.bg}`}
                >
                  <Icon className={`w-3.5 h-3.5 ${alert.color}`} />
                  <span className="font-semibold text-slate-200">{alert.city}</span>
                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${alert.color} bg-black/40`}>
                    Score: {alert.score}
                  </span>
                  <span className="text-slate-400 text-[11px]">{alert.text}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
