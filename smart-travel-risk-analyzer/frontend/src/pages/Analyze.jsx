import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { Shield, Zap, Calendar, Clock, MapPin, User, ArrowRight, AlertTriangle, Sparkles, CheckCircle2 } from 'lucide-react';
import { useRiskPreference } from '../context/RiskPreferenceContext';

export default function Analyze() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const preSelectedDestId = searchParams.get('destinationId');
  const { isLowDensityLowRisk } = useRiskPreference();

  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    destinationId: preSelectedDestId || '',
    travelDate: new Date().toISOString().split('T')[0],
    duration: isLowDensityLowRisk ? 3 : 7,
    travelType: isLowDensityLowRisk ? 'leisure' : 'business',
    travelerProfile: isLowDensityLowRisk ? 'frequent' : 'solo'
  });

  useEffect(() => {
    if (isLowDensityLowRisk) {
      setFormData(prev => ({
        ...prev,
        travelerProfile: 'frequent',
        travelType: 'leisure'
      }));
    }
  }, [isLowDensityLowRisk]);

  useEffect(() => {
    axios.get('http://localhost:8081/api/destinations')
      .then(res => {
        setDestinations(res.data);
        if (res.data.length > 0) {
          // If query param exists, select it, otherwise default to first
          const targetId = preSelectedDestId && res.data.some(d => String(d.id) === String(preSelectedDestId))
            ? preSelectedDestId
            : res.data[0].id;
          setFormData(prev => ({ ...prev, destinationId: targetId }));
        }
      })
      .catch(err => console.error("Failed to load destinations", err));
  }, [preSelectedDestId]);

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!formData.destinationId || !formData.travelDate || !formData.duration) {
      setError('Please fill in all required travel parameters.');
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      const res = await axios.post('http://localhost:8081/api/analyze', formData);
      navigate(`/analysis/${res.data.id}`);
    } catch (err) {
      console.error(err);
      setError('Trip analysis failed. Ensure backend service is reachable.');
      setLoading(false);
    }
  };

  const selectedDestination = destinations.find(d => String(d.id) === String(formData.destinationId));

  return (
    <div className="min-h-screen bg-[#070A11] text-slate-100 py-12 px-4 md:px-8 max-w-7xl mx-auto relative overflow-hidden font-sans">
      
      {/* Background Ambient Glow */}
      <div className="absolute top-0 left-1/3 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none"></div>

      {/* Page Header */}
      {isLowDensityLowRisk && (
        <div className="mb-8 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center justify-between shadow-lg shadow-emerald-500/5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold shrink-0">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-white uppercase tracking-wider block">Global Preference: Low Density, Low Risk Mode Applied</span>
              <span className="text-slate-300 text-[11px]">Analysis form defaults have been pre-configured with conservative risk margins and low-density safety weights.</span>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-[10px] font-extrabold uppercase tracking-wider">
            ENFORCED
          </span>
        </div>
      )}

      <div className="max-w-3xl mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Pre-Travel Risk Assessment</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">Analyze Trip Risk</h1>
        <p className="text-slate-400 text-sm sm:text-base mt-2">Generate a real-time risk assessment evaluating security, health, climate, and civil stability metrics for your travel itinerary.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Form Workspace */}
        <div className="lg:col-span-7">
          <form onSubmit={handleAnalyze} className="glass-card rounded-2xl p-6 sm:p-8 border border-slate-800 space-y-6">
            
            {error && (
              <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-semibold flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Destination Selection */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Target Destination
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <select
                  value={formData.destinationId}
                  onChange={(e) => setFormData({ ...formData, destinationId: e.target.value })}
                  className="w-full bg-slate-900/90 border border-slate-800 focus:border-cyan-500 rounded-xl py-3 pl-10 pr-4 text-xs text-slate-100 focus:outline-none appearance-none font-semibold transition-all"
                >
                  <option value="">Select target location...</option>
                  {destinations.map(d => (
                    <option key={d.id} value={d.id}>{d.name}, {d.country}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Travel Date & Duration */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Departure Date
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="date"
                    value={formData.travelDate}
                    onChange={(e) => setFormData({ ...formData, travelDate: e.target.value })}
                    className="w-full bg-slate-900/90 border border-slate-800 focus:border-cyan-500 rounded-xl py-3 pl-10 pr-4 text-xs text-slate-100 focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Duration (Days)
                </label>
                <div className="relative">
                  <Clock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="number"
                    min="1"
                    max="365"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) || 1 })}
                    className="w-full bg-slate-900/90 border border-slate-800 focus:border-cyan-500 rounded-xl py-3 pl-10 pr-4 text-xs text-slate-100 focus:outline-none transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Travel Type Selectors */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Travel Category
              </label>
              <div className="flex flex-wrap gap-2">
                {['business', 'leisure', 'solo', 'family', 'backpacking'].map(t => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setFormData({ ...formData, travelType: t })}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all border ${
                      formData.travelType === t 
                        ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-lg shadow-cyan-500/20 font-bold' 
                        : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Traveler Profile Selectors */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Traveler Profile Risk Mode
              </label>
              <div className="flex flex-wrap gap-2">
                {[
                  { key: 'solo', label: 'Solo Traveler' },
                  { key: 'frequent', label: 'Frequent Traveler' },
                  { key: 'first-time', label: 'First-time Visitor' },
                  { key: 'business-delegation', label: 'Business Delegation' }
                ].map(p => (
                  <button
                    key={p.key}
                    type="button"
                    onClick={() => setFormData({ ...formData, travelerProfile: p.key })}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
                      formData.travelerProfile === p.key 
                        ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-lg shadow-emerald-500/20 font-bold' 
                        : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Submit Action */}
            <button
              type="submit"
              disabled={loading}
              className="glow-btn w-full py-4 rounded-xl text-sm font-extrabold flex items-center justify-center gap-2 mt-8 disabled:opacity-50 transition-all"
            >
              <Zap className="w-4 h-4 text-slate-950 fill-slate-950" />
              <span>{loading ? 'Evaluating Risk Parameters...' : 'Generate Risk Analysis Report'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

          </form>
        </div>

        {/* Right Intelligence Preview Panel */}
        <div className="lg:col-span-5">
          <div className="glass-card rounded-2xl p-6 border border-slate-800 h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Node Target Preview</span>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
                </span>
              </div>

              {selectedDestination ? (
                <div>
                  <div className="text-2xl font-extrabold text-white">{selectedDestination.name}</div>
                  <div className="text-xs text-cyan-400 font-semibold mb-4">{selectedDestination.country}</div>
                  <p className="text-xs text-slate-400 leading-relaxed mb-6">
                    {selectedDestination.description}
                  </p>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between py-2 border-b border-slate-800/60">
                      <span className="text-slate-400">Best Season</span>
                      <span className="font-semibold text-slate-200">{selectedDestination.bestTravelSeason}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-slate-800/60">
                      <span className="text-slate-400">Police Hotline</span>
                      <span className="font-mono text-emerald-400 font-bold">{selectedDestination.emergencyPolice}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="py-12 text-center text-slate-500 text-xs">
                  Select a destination node from the form to view real-time intelligence summary.
                </div>
              )}
            </div>

            <div className="mt-8 p-4 rounded-xl bg-slate-900/80 border border-slate-800/80 text-[11px] text-slate-400">
              🛡️ Sentinel risk engine calculates a weighted index based on 6 environmental and security risk vectors.
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
