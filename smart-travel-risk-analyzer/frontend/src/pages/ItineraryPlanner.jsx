import React, { useState, useEffect } from 'react';
import { 
  MapPin, Navigation, Plus, Trash2, Calendar, Clock, ArrowRight, 
  ShieldCheck, ShieldAlert, AlertTriangle, Sparkles, Train, Plane, 
  Bus, Car, CheckCircle2, Activity, Layers, FileText
} from 'lucide-react';
import api from '../services/api';

const DEFAULT_PRESET_CITIES = [
  { name: 'Tokyo', country: 'Japan', baseScore: 15, riskLevel: 'VERY LOW', weatherScore: 15, crimeScore: 10 },
  { name: 'Singapore', country: 'Singapore', baseScore: 18, riskLevel: 'VERY LOW', weatherScore: 20, crimeScore: 12 },
  { name: 'Dubai', country: 'UAE', baseScore: 24, riskLevel: 'LOW', weatherScore: 55, crimeScore: 15 },
  { name: 'Paris', country: 'France', baseScore: 42, riskLevel: 'LOW', weatherScore: 30, crimeScore: 45 },
  { name: 'Bengaluru', country: 'India', baseScore: 46, riskLevel: 'MEDIUM', weatherScore: 35, crimeScore: 50 },
  { name: 'Delhi', country: 'India', baseScore: 66, riskLevel: 'HIGH', weatherScore: 75, crimeScore: 65 }
];

export default function ItineraryPlanner() {
  const [cities, setCities] = useState(DEFAULT_PRESET_CITIES);
  const [stops, setStops] = useState([
    { id: 1, cityName: 'Tokyo', duration: 4, transitMode: 'flight' },
    { id: 2, cityName: 'Paris', duration: 3, transitMode: 'bullet_train' },
    { id: 3, cityName: 'Dubai', duration: 4, transitMode: 'flight' }
  ]);

  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [evaluated, setEvaluated] = useState(false);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizationApplied, setOptimizationApplied] = useState(false);

  useEffect(() => {
    api.get('/destinations')
      .then((res) => {
        if (res.data && res.data.length > 0) {
          const loadedCities = res.data.map(d => ({
            name: d.name,
            country: d.country,
            baseScore: d.riskData ? d.riskData.securityScore : 30,
            riskLevel: d.riskData && d.riskData.securityScore <= 25 ? 'VERY LOW' : d.riskData && d.riskData.securityScore <= 45 ? 'LOW' : d.riskData && d.riskData.securityScore <= 65 ? 'MEDIUM' : 'HIGH',
            weatherScore: d.riskData ? d.riskData.weatherScore : 30,
            crimeScore: d.riskData ? d.riskData.crimeScore : 30
          }));
          setCities(loadedCities);
        }
      })
      .catch((err) => console.warn('Failed to load destinations from API, using fallback presets', err));
  }, []);

  const addStop = () => {
    if (stops.length >= 5) return;
    const nextCity = cities[stops.length % cities.length].name;
    setStops(prev => [
      ...prev,
      { id: Date.now(), cityName: nextCity, duration: 3, transitMode: 'flight' }
    ]);
    setOptimizationApplied(false);
  };

  const removeStop = (id) => {
    if (stops.length <= 2) return;
    setStops(prev => prev.filter(s => s.id !== id));
    setOptimizationApplied(false);
  };

  const updateStop = (id, field, val) => {
    setStops(prev => prev.map(s => s.id === id ? { ...s, [field]: val } : s));
    setOptimizationApplied(false);
  };

  // Cumulative Risk Calculation Engine
  const calculateRouteTelemetry = () => {
    let totalDays = 0;
    let sumScore = 0;

    const stopData = stops.map(s => {
      const preset = cities.find(c => c.name.toLowerCase() === s.cityName.toLowerCase()) || {
        name: s.cityName, country: 'Global Node', baseScore: 35, riskLevel: 'LOW', weatherScore: 30, crimeScore: 30
      };
      totalDays += parseInt(s.duration) || 1;
      sumScore += preset.baseScore * (parseInt(s.duration) || 1);
      return { ...s, ...preset };
    });

    // Average weighted base score
    const avgScore = Math.round(sumScore / Math.max(1, totalDays));

    // Transit corridor penalty factor
    let transitPenalty = 0;
    stops.forEach(s => {
      if (s.transitMode === 'overnight_bus') transitPenalty += 12;
      if (s.transitMode === 'road') transitPenalty += 6;
      if (s.transitMode === 'bullet_train') transitPenalty += 2;
    });

    const cumulativeScore = Math.min(99, Math.max(12, avgScore + Math.round(transitPenalty / stops.length)));

    // Generate Day-by-Day Risk Schedule
    const timeline = [];
    let currentDay = 1;

    stopData.forEach((stop, idx) => {
      const stayDays = parseInt(stop.duration) || 1;
      
      // Days in City
      for (let d = 1; d <= stayDays; d++) {
        timeline.push({
          dayNumber: currentDay++,
          cityName: stop.cityName,
          type: 'STAY',
          riskScore: stop.baseScore,
          title: `Day in ${stop.cityName}`,
          details: `Exploring local corridors. Security baseline: ${stop.baseScore}/100.`
        });
      }

      // Transit Day between legs
      if (idx < stopData.length - 1) {
        const nextStop = stopData[idx + 1];
        let legRisk = Math.round((stop.baseScore + nextStop.baseScore) / 2) + 5;
        if (stop.transitMode === 'overnight_bus') legRisk += 15;
        
        timeline.push({
          dayNumber: currentDay++,
          cityName: `${stop.cityName} ➔ ${nextStop.cityName}`,
          type: 'TRANSIT',
          riskScore: legRisk,
          title: `Transit Leg: ${stop.cityName} to ${nextStop.cityName}`,
          details: `Inter-city transfer via ${stop.transitMode.replace('_', ' ').toUpperCase()}. Keep luggage secured.`
        });
      }
    });

    return { totalDays, cumulativeScore, stopData, timeline };
  };

  const telemetry = calculateRouteTelemetry();

  // AI Optimizer Recommendations Logic
  const getAISafetyRecommendations = () => {
    const recs = [];
    let potentialScoreReduction = 0;
    const isBusUsed = stops.some(s => s.transitMode === 'overnight_bus');
    const isRoadUsed = stops.some(s => s.transitMode === 'road');
    const highRiskStops = stops.filter(s => {
      const preset = cities.find(c => c.name.toLowerCase() === s.cityName.toLowerCase());
      return preset && preset.baseScore >= 50;
    });

    if (isBusUsed) {
      recs.push({
        type: 'TRANSIT_UPGRADE',
        icon: Train,
        title: 'Upgrade Overnight Bus to High-Speed Rail / Flight',
        description: 'Overnight bus routes introduce elevated nighttime security hazards (+12 risk penalty). Upgrading to High-Speed Rail or Commercial Flights reduces risk by ~18%.',
        impact: '-14 pts'
      });
      potentialScoreReduction += 14;
    }

    if (isRoadUsed) {
      recs.push({
        type: 'ROAD_SAFETY',
        icon: ShieldAlert,
        title: 'Daylight Driving Window Protocol',
        description: 'Switch long-distance road transit to daytime departures between 08:00 and 16:00 to bypass highway piracy and low visibility risks.',
        impact: '-6 pts'
      });
      potentialScoreReduction += 6;
    }

    if (highRiskStops.length > 0) {
      recs.push({
        type: 'DURATION_BALANCE',
        icon: Clock,
        title: `Optimize Stay Exposure in Elevated Risk Zones (${highRiskStops.map(h => h.cityName).join(', ')})`,
        description: `Cap high-risk city stay duration to <= 2 days and expand low-risk safe hubs (e.g. Tokyo / Singapore) to lower cumulative itinerary exposure score.`,
        impact: '-8 pts'
      });
      potentialScoreReduction += 8;
    }

    if (recs.length === 0) {
      recs.push({
        type: 'OPTIMAL',
        icon: ShieldCheck,
        title: 'Route Security Profile Optimal',
        description: 'Your current transit modes and city sequence meet maximum travel security standards.',
        impact: '0 pts'
      });
    }

    const optimizedScore = Math.max(12, telemetry.cumulativeScore - potentialScoreReduction);
    return { recs, potentialScoreReduction, optimizedScore };
  };

  const aiOptimization = getAISafetyRecommendations();

  const handleApplyAIOptimization = () => {
    setIsOptimizing(true);
    setTimeout(() => {
      setStops(prev => prev.map(s => {
        let newMode = s.transitMode;
        if (s.transitMode === 'overnight_bus') newMode = 'bullet_train';
        if (s.transitMode === 'road') newMode = 'flight';

        const preset = cities.find(c => c.name.toLowerCase() === s.cityName.toLowerCase());
        let newDuration = s.duration;
        if (preset && preset.baseScore >= 50 && s.duration > 2) {
          newDuration = 2;
        }

        return { ...s, transitMode: newMode, duration: newDuration };
      }));
      setIsOptimizing(false);
      setOptimizationApplied(true);
    }, 600);
  };

  const getRiskBadge = (score) => {
    if (score <= 25) return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">VERY LOW RISK</span>;
    if (score <= 45) return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">LOW RISK</span>;
    if (score <= 65) return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-500/10 text-amber-400 border border-amber-500/30">MEDIUM RISK</span>;
    return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-500/10 text-rose-400 border border-rose-500/30">HIGH RISK</span>;
  };

  const getTransitIcon = (mode) => {
    switch (mode) {
      case 'bullet_train': return <Train className="w-4 h-4 text-cyan-400" />;
      case 'flight': return <Plane className="w-4 h-4 text-purple-400" />;
      case 'overnight_bus': return <Bus className="w-4 h-4 text-amber-400" />;
      default: return <Car className="w-4 h-4 text-emerald-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#070A11] text-slate-100 py-12 px-4 md:px-8 max-w-7xl mx-auto relative font-sans">
      
      {/* Background Ambient Spotlights */}
      <div className="absolute top-0 right-1/3 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none"></div>

      {/* Header Bar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-2">
            <Navigation className="w-3.5 h-3.5" />
            <span>Multi-Stop Corridor Intelligence</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Multi-City Itinerary Route Risk Planner</h1>
          <p className="text-xs text-slate-400 mt-1">Build multi-stop travel itineraries, evaluate cumulative leg hazards, and analyze day-by-day risk timelines.</p>
        </div>

        <button
          onClick={() => setEvaluated(true)}
          className="glow-btn px-5 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4" />
          <span>Calculate Route Risk</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Itinerary Builder */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-5">
            <div className="flex justify-between items-center">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-400" />
                <span>Configure Journey Stops ({stops.length}/5)</span>
              </h2>
              <button
                onClick={addStop}
                disabled={stops.length >= 5}
                className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 hover:bg-slate-800 text-cyan-400 text-xs font-bold flex items-center gap-1 disabled:opacity-40"
              >
                <Plus className="w-3.5 h-3.5" /> Add Stop
              </button>
            </div>

            {/* Departure Date */}
            <div>
              <label className="block text-xs text-slate-400 font-semibold mb-1">Departure Date</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
              />
            </div>

            {/* Stopover Cards */}
            <div className="space-y-4">
              {stops.map((stop, idx) => (
                <div key={stop.id} className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3 relative group">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-extrabold text-cyan-400 font-mono">STOP {idx + 1}</span>
                    {stops.length > 2 && (
                      <button onClick={() => removeStop(stop.id)} className="text-slate-500 hover:text-rose-400 p-1">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="block text-[10px] text-slate-400 uppercase font-semibold mb-1">Destination City</label>
                      <select
                        value={stop.cityName}
                        onChange={(e) => updateStop(stop.id, 'cityName', e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-100 focus:outline-none focus:border-cyan-500 font-semibold"
                      >
                        {cities.map(c => (
                          <option key={c.name} value={c.name}>{c.name} ({c.country})</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] text-slate-400 uppercase font-semibold mb-1">Stay Duration</label>
                      <select
                        value={stop.duration}
                        onChange={(e) => updateStop(stop.id, 'duration', parseInt(e.target.value))}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-100 focus:outline-none focus:border-cyan-500 font-mono"
                      >
                        <option value={1}>1 Day</option>
                        <option value={2}>2 Days</option>
                        <option value={3}>3 Days</option>
                        <option value={4}>4 Days</option>
                        <option value={5}>5 Days</option>
                        <option value={7}>7 Days</option>
                      </select>
                    </div>
                  </div>

                  {idx < stops.length - 1 && (
                    <div>
                      <label className="block text-[10px] text-slate-400 uppercase font-semibold mb-1">Transit Mode to Next Leg</label>
                      <select
                        value={stop.transitMode}
                        onChange={(e) => updateStop(stop.id, 'transitMode', e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-100 focus:outline-none focus:border-cyan-500"
                      >
                        <option value="flight">✈️ Commercial Flight</option>
                        <option value="bullet_train">🚆 High-Speed Rail / Bullet Train</option>
                        <option value="road">🚗 Private Vehicle / Taxi</option>
                        <option value="overnight_bus">🚌 Overnight Highway Bus</option>
                      </select>
                    </div>
                  )}
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* Right Column: Cumulative Risk Telemetry & Day-by-Day Visual Timeline */}
        <div className="lg:col-span-7 space-y-6">

          {/* AI ITINERARY SAFETY OPTIMIZER WIDGET */}
          <div className="glass-card rounded-2xl p-6 border border-cyan-500/30 bg-gradient-to-br from-cyan-950/20 via-slate-950/80 to-purple-950/20 space-y-4 relative overflow-hidden">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shrink-0">
                  <Sparkles className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-extrabold text-white">Automated AI Itinerary Safety Optimizer</h3>
                    {optimizationApplied && (
                      <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-400 text-[10px] font-mono font-bold border border-emerald-500/30 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> AI OPTIMIZED
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400">Scan itinerary corridor hazards and apply dynamic transit upgrades.</p>
                </div>
              </div>

              {aiOptimization.potentialScoreReduction > 0 && !optimizationApplied && (
                <button
                  onClick={handleApplyAIOptimization}
                  disabled={isOptimizing}
                  className="glow-btn px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 shrink-0 self-stretch sm:self-auto justify-center"
                >
                  {isOptimizing ? (
                    <>
                      <Sparkles className="w-3.5 h-3.5 animate-spin" />
                      <span>Optimizing Route...</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Apply AI Safety Recommendation (-{aiOptimization.potentialScoreReduction} pts)</span>
                    </>
                  )}
                </button>
              )}
            </div>

            {/* AI Safety Recommendations Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {aiOptimization.recs.map((rec, idx) => {
                const IconComponent = rec.icon;
                return (
                  <div key={idx} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-start gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0 mt-0.5">
                      <IconComponent className="w-3.5 h-3.5" />
                    </div>
                    <div className="space-y-0.5 flex-1">
                      <div className="flex justify-between items-center text-xs font-extrabold text-slate-200">
                        <span>{rec.title}</span>
                        <span className="font-mono text-cyan-400 text-[10px]">{rec.impact}</span>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-snug">{rec.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
          {/* Cumulative Route Brief Card */}
          <div className="glass-card rounded-2xl p-6 sm:p-8 border border-slate-800 space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <span className="text-slate-400 text-xs font-bold uppercase tracking-wider block mb-1">Cumulative Itinerary Risk Score</span>
                <div className="text-5xl font-black text-white mb-2 flex items-baseline gap-3">
                  <span>{telemetry.cumulativeScore}</span>
                  <span className="text-slate-500 text-lg font-medium">/ 100</span>
                  {optimizationApplied && (
                    <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-lg border border-emerald-500/30 font-mono">
                      Score Optimized!
                    </span>
                  )}
                </div>
                {getRiskBadge(telemetry.cumulativeScore)}
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs font-mono space-y-1.5 shrink-0">
                <div className="text-slate-400">Total Duration: <strong className="text-white">{telemetry.totalDays} Days</strong></div>
                <div className="text-slate-400">Total Stopovers: <strong className="text-cyan-400">{stops.length} Cities</strong></div>
                <div className="text-slate-400">Transit Corridors: <strong className="text-purple-400">{stops.length - 1} Legs</strong></div>
              </div>
            </div>

            {/* Route Chain Preview Pills */}
            <div className="pt-4 border-t border-slate-800 flex items-center gap-2 overflow-x-auto text-xs font-bold">
              {telemetry.stopData.map((s, idx) => (
                <React.Fragment key={s.id}>
                  <div className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 shrink-0 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                    <span>{s.cityName} ({s.duration}d)</span>
                  </div>
                  {idx < telemetry.stopData.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-slate-600 shrink-0" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* VISUAL DAY-BY-DAY RISK TIMELINE */}
          <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-5">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Calendar className="w-4 h-4 text-cyan-400" />
                <span>Day-by-Day Risk Schedule & Transit Corridor Warnings</span>
              </h3>
              <span className="text-[11px] font-mono text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-lg border border-cyan-500/30">
                {telemetry.timeline.length} Days Evaluated
              </span>
            </div>

            <div className="relative border-l-2 border-slate-800 ml-4 pl-6 space-y-6 text-xs">
              {telemetry.timeline.map((item, idx) => (
                <div key={idx} className="relative group">
                  
                  {/* Timeline Dot */}
                  <div className={`absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full border-2 bg-slate-950 ${
                    item.type === 'TRANSIT' 
                      ? 'border-purple-400' 
                      : item.riskScore <= 35 ? 'border-emerald-400' : item.riskScore <= 60 ? 'border-amber-400' : 'border-rose-400'
                  }`}></div>

                  <div className={`p-4 rounded-xl border transition-all ${
                    item.type === 'TRANSIT'
                      ? 'bg-purple-950/20 border-purple-500/30 text-purple-200'
                      : 'bg-slate-950/80 border-slate-800 text-slate-200'
                  }`}>
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-cyan-400 font-mono">DAY {item.dayNumber}</span>
                        <span className="font-bold text-white">{item.title}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {item.type === 'TRANSIT' && getTransitIcon(stops[Math.floor(idx/2)]?.transitMode)}
                        {getRiskBadge(item.riskScore)}
                      </div>
                    </div>

                    <p className="text-slate-400 text-xs mt-1">{item.details}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
