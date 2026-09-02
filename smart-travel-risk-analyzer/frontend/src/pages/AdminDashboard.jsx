import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Shield, Globe, Activity, Plus, Search, Edit3, Trash2, LogOut, 
  CheckCircle2, X, RefreshCw, AlertTriangle, Filter, Save 
} from 'lucide-react';
import AdminLogoutModal from '../components/AdminLogoutModal';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ totalDestinations: 0, totalAnalyses: 0 });
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterLevel, setFilterLevel] = useState('ALL');
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  
  // Modals state
  const [editingDest, setEditingDest] = useState(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [deletingDestId, setDeletingDestId] = useState(null);

  // Form State for Add / Edit
  const [formData, setFormData] = useState({
    name: '',
    country: '',
    description: '',
    bestTravelSeason: '',
    currency: '',
    languages: '',
    emergencyPolice: '100',
    emergencyAmbulance: '108',
    emergencyFire: '101',
    riskData: {
      securityScore: 30,
      crimeScore: 30,
      weatherScore: 30,
      healthScore: 30,
      transportScore: 30,
      politicalScore: 30
    }
  });

  const adminEmail = localStorage.getItem('adminEmail') || 'admin@smartrisk.com';

  const fetchData = async () => {
    setLoading(true);
    try {
      const [statsRes, destRes] = await Promise.all([
        axios.get('http://localhost:8081/api/admin/dashboard'),
        axios.get('http://localhost:8081/api/destinations')
      ]);
      setStats(statsRes.data);
      setDestinations(destRes.data);
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Handle Edit Trigger
  const handleEditClick = (dest) => {
    setEditingDest(dest);
    setFormData({
      name: dest.name,
      country: dest.country,
      description: dest.description || '',
      bestTravelSeason: dest.bestTravelSeason || '',
      currency: dest.currency || '',
      languages: dest.languages || '',
      emergencyPolice: dest.emergencyPolice || '100',
      emergencyAmbulance: dest.emergencyAmbulance || '108',
      emergencyFire: dest.emergencyFire || '101',
      riskData: dest.riskData ? { ...dest.riskData } : {
        securityScore: 30, crimeScore: 30, weatherScore: 30,
        healthScore: 30, transportScore: 30, politicalScore: 30
      }
    });
  };

  // Handle Add Trigger
  const handleAddNewClick = () => {
    setIsAddingNew(true);
    setFormData({
      name: '',
      country: '',
      description: '',
      bestTravelSeason: 'October to March',
      currency: 'USD',
      languages: 'English',
      emergencyPolice: '911',
      emergencyAmbulance: '911',
      emergencyFire: '911',
      riskData: {
        securityScore: 30, crimeScore: 30, weatherScore: 30,
        healthScore: 30, transportScore: 30, politicalScore: 30
      }
    });
  };

  // Submit Save/Update
  const handleSaveDestination = async (e) => {
    e.preventDefault();
    try {
      if (editingDest) {
        await axios.put(`http://localhost:8081/api/admin/destinations/${editingDest.id}`, formData);
      } else if (isAddingNew) {
        await axios.post('http://localhost:8081/api/admin/destinations', formData);
      }
      setEditingDest(null);
      setIsAddingNew(false);
      fetchData();
    } catch (err) {
      console.error('Error saving destination:', err);
      alert('Failed to save destination details.');
    }
  };

  // Delete Destination
  const handleDeleteConfirm = async () => {
    if (!deletingDestId) return;
    try {
      await axios.delete(`http://localhost:8081/api/admin/destinations/${deletingDestId}`);
      setDeletingDestId(null);
      fetchData();
    } catch (err) {
      console.error('Error deleting destination:', err);
      alert('Failed to delete destination.');
    }
  };

  // Helper score calculator for display
  const calcScore = (rd) => {
    if (!rd) return 0;
    const score = (rd.securityScore || 0) * 0.25 +
                  (rd.crimeScore || 0) * 0.20 +
                  (rd.weatherScore || 0) * 0.15 +
                  (rd.healthScore || 0) * 0.15 +
                  (rd.transportScore || 0) * 0.15 +
                  (rd.politicalScore || 0) * 0.10;
    return Math.round(score);
  };

  const getLevelBadge = (score) => {
    if (score <= 25) return <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">VERY LOW</span>;
    if (score <= 45) return <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">LOW</span>;
    if (score <= 65) return <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30">MEDIUM</span>;
    return <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-500/10 text-rose-400 border border-rose-500/30">HIGH</span>;
  };

  // Filtered destinations list
  const filteredDestinations = destinations.filter(d => {
    const matchesSearch = d.name.toLowerCase().includes(search.toLowerCase()) || 
                          d.country.toLowerCase().includes(search.toLowerCase());
    if (!matchesSearch) return false;

    if (filterLevel === 'ALL') return true;
    const score = calcScore(d.riskData);
    if (filterLevel === 'LOW' && score <= 35) return true;
    if (filterLevel === 'MEDIUM' && score > 35 && score <= 60) return true;
    if (filterLevel === 'HIGH' && score > 60) return true;
    return false;
  });

  return (
    <div className="min-h-screen bg-[#070A11] text-slate-100 p-4 md:p-8 font-sans relative">
      
      {/* Top Portal Command Header */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-extrabold text-white tracking-tight">Sentinel Admin Portal</h1>
              <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold uppercase">
                System Active
              </span>
            </div>
            <p className="text-xs text-slate-400">Governance & Risk Vector Management Command Center</p>
          </div>
        </div>

        {/* User Session & Logout Controls */}
        <div className="flex items-center gap-3 bg-slate-900/90 px-4 py-2 rounded-xl border border-slate-800">
          <div className="text-right text-xs">
            <div className="text-slate-400 text-[10px] uppercase font-bold">Authenticated Admin</div>
            <div className="font-semibold text-slate-200">{adminEmail}</div>
          </div>
          <button
            onClick={() => setShowLogoutModal(true)}
            className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 transition-all flex items-center gap-1.5 text-xs font-bold"
            title="Sign Out"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Metric Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="glass-card rounded-xl p-5 border border-slate-800">
            <div className="flex items-center justify-between text-slate-400 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider">Destinations</span>
              <Globe className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="text-3xl font-extrabold text-white">{stats.totalDestinations}</div>
            <div className="text-[11px] text-slate-500 mt-1">Monitored Global Nodes</div>
          </div>

          <div className="glass-card rounded-xl p-5 border border-slate-800">
            <div className="flex items-center justify-between text-slate-400 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider">Trip Analyses</span>
              <Activity className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-3xl font-extrabold text-white">{stats.totalAnalyses}</div>
            <div className="text-[11px] text-slate-500 mt-1">Total Risk Queries Processed</div>
          </div>

          <div className="glass-card rounded-xl p-5 border border-slate-800">
            <div className="flex items-center justify-between text-slate-400 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider">High Risk Alert Ratio</span>
              <AlertTriangle className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-3xl font-extrabold text-amber-400">10%</div>
            <div className="text-[11px] text-slate-500 mt-1">Nodes requiring elevated caution</div>
          </div>

          <div className="glass-card rounded-xl p-5 border border-slate-800">
            <div className="flex items-center justify-between text-slate-400 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider">API Health</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-3xl font-extrabold text-emerald-400">100%</div>
            <div className="text-[11px] text-slate-500 mt-1">Database & Model Gateway</div>
          </div>
        </div>

        {/* Destination Governance Workspace */}
        <div className="glass-card rounded-2xl border border-slate-800 p-6">
          
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl font-bold text-white">Destination Risk Vector Governance</h2>
              <p className="text-xs text-slate-400">View, update, or remove destination entries and risk scoring metrics.</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
              {/* Search Bar */}
              <div className="relative flex-1 md:w-64">
                <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search city or country..."
                  className="w-full bg-slate-900/90 border border-slate-800 rounded-xl py-2 pl-9 pr-3 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-all"
                />
              </div>

              {/* Filter */}
              <select
                value={filterLevel}
                onChange={(e) => setFilterLevel(e.target.value)}
                className="bg-slate-900/90 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
              >
                <option value="ALL">All Risk Levels</option>
                <option value="LOW">Low Risk (&le; 35)</option>
                <option value="MEDIUM">Medium Risk (36 - 60)</option>
                <option value="HIGH">High Risk (&gt; 60)</option>
              </select>

              {/* Add New Button */}
              <button
                onClick={handleAddNewClick}
                className="glow-btn px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Add Destination</span>
              </button>
            </div>
          </div>

          {/* Table */}
          {loading ? (
            <div className="py-12 text-center text-slate-400 text-sm">Loading destinations from Sentinel Risk Engine...</div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-900/90 text-slate-400 uppercase tracking-wider text-[10px] font-bold border-b border-slate-800">
                  <tr>
                    <th className="p-3.5">ID</th>
                    <th className="p-3.5">Destination Node</th>
                    <th className="p-3.5">Overall Index</th>
                    <th className="p-3.5">Risk Vector Breakdown (Sec / Crm / Wtr / Hlt / Trn / Pol)</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-300">
                  {filteredDestinations.map(d => {
                    const score = calcScore(d.riskData);
                    const rd = d.riskData || {};
                    return (
                      <tr key={d.id} className="hover:bg-slate-900/50 transition-colors">
                        <td className="p-3.5 font-mono text-slate-500">{d.id}</td>
                        <td className="p-3.5">
                          <div className="font-bold text-white text-sm">{d.name}</div>
                          <div className="text-slate-400 text-[11px]">{d.country}</div>
                        </td>
                        <td className="p-3.5">
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-extrabold text-sm text-white">{score}</span>
                            {getLevelBadge(score)}
                          </div>
                        </td>
                        <td className="p-3.5 font-mono text-[11px]">
                          <span className="text-rose-400" title="Security">{rd.securityScore || 0}</span> / {' '}
                          <span className="text-amber-400" title="Crime">{rd.crimeScore || 0}</span> / {' '}
                          <span className="text-cyan-400" title="Weather">{rd.weatherScore || 0}</span> / {' '}
                          <span className="text-blue-400" title="Health">{rd.healthScore || 0}</span> / {' '}
                          <span className="text-purple-400" title="Transport">{rd.transportScore || 0}</span> / {' '}
                          <span className="text-emerald-400" title="Political">{rd.politicalScore || 0}</span>
                        </td>
                        <td className="p-3.5 text-right space-x-2">
                          <button
                            onClick={() => handleEditClick(d)}
                            className="px-2.5 py-1 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 hover:bg-cyan-500/20 font-semibold transition-all inline-flex items-center gap-1"
                          >
                            <Edit3 className="w-3 h-3" /> Edit
                          </button>
                          <button
                            onClick={() => setDeletingDestId(d.id)}
                            className="px-2.5 py-1 rounded bg-rose-500/10 text-rose-400 border border-rose-500/30 hover:bg-rose-500/20 font-semibold transition-all inline-flex items-center gap-1"
                          >
                            <Trash2 className="w-3 h-3" /> Delete
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                  {filteredDestinations.length === 0 && (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-slate-500">
                        No destinations found matching filter parameters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

        </div>

      </div>

      {/* Edit / Add Modal */}
      {(editingDest || isAddingNew) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
          <div className="glass-card rounded-2xl border border-slate-800 max-w-2xl w-full p-6 shadow-2xl relative my-8">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-800">
              <h3 className="text-xl font-bold text-white">
                {editingDest ? `Edit Node: ${editingDest.name}` : 'Add New Destination Node'}
              </h3>
              <button 
                onClick={() => { setEditingDest(null); setIsAddingNew(false); }}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveDestination} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 font-bold mb-1">City / Location Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Country</label>
                  <input
                    type="text"
                    required
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-bold mb-1">Description</label>
                <textarea
                  rows={2}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-cyan-500"
                />
              </div>

              {/* 6 Risk Vectors Sliders */}
              <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-3">
                <div className="font-bold text-cyan-400 uppercase tracking-wider text-[11px]">
                  6-Vector Risk Index Calibration (0 = Safe, 100 = Danger)
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    { key: 'securityScore', label: 'Security Threat (25%)' },
                    { key: 'crimeScore', label: 'Crime Index (20%)' },
                    { key: 'weatherScore', label: 'Weather Hazard (15%)' },
                    { key: 'healthScore', label: 'Health Readiness (15%)' },
                    { key: 'transportScore', label: 'Transit Risk (15%)' },
                    { key: 'politicalScore', label: 'Political Stability (10%)' }
                  ].map(v => (
                    <div key={v.key}>
                      <div className="flex justify-between mb-1">
                        <span className="text-slate-300 font-semibold">{v.label}</span>
                        <span className="font-mono text-cyan-400 font-bold">{formData.riskData[v.key]}</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={formData.riskData[v.key]}
                        onChange={(e) => setFormData({
                          ...formData,
                          riskData: { ...formData.riskData, [v.key]: parseInt(e.target.value) }
                        })}
                        className="w-full accent-cyan-400"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => { setEditingDest(null); setIsAddingNew(false); }}
                  className="px-4 py-2 rounded-xl text-slate-300 bg-slate-800 hover:bg-slate-700 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="glow-btn px-6 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" /> Save Destination Node
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingDestId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="glass-card rounded-2xl border border-slate-800 max-w-sm w-full p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-2">Delete Destination Entry?</h3>
            <p className="text-slate-400 text-xs mb-6">
              This action permanently removes the destination node from the Sentinel Risk Database.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeletingDestId(null)}
                className="px-4 py-2 rounded-xl text-xs text-slate-300 bg-slate-800 hover:bg-slate-700"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteConfirm}
                className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-rose-600 hover:bg-rose-500 shadow-lg shadow-rose-500/20"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Logout Confirmation Modal */}
      <AdminLogoutModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
      />

    </div>
  );
}
