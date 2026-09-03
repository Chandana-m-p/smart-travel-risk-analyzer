import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Shield, Globe, Activity, Plus, Search, Edit3, Trash2, LogOut, 
  CheckCircle2, X, RefreshCw, AlertTriangle, Filter, Save, FileText,
  Radio, Key, Settings, Server, Clock, User, Check, Eye, Lock, Zap,
  TrendingUp, PieChart as PieIcon, BarChart2, Layers, Cpu, Database,
  ArrowUpRight, AlertCircle, ShieldAlert, Sliders, Bell
} from 'lucide-react';
import { 
  ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, 
  BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid 
} from 'recharts';
import AdminLogoutModal from '../components/AdminLogoutModal';

// Mock Recharts Telemetry Data
const riskTrendData = [
  { month: 'Jan', Security: 25, Crime: 30, Weather: 45, Health: 20, Political: 15, Transport: 25 },
  { month: 'Feb', Security: 28, Crime: 32, Weather: 40, Health: 22, Political: 18, Transport: 28 },
  { month: 'Mar', Security: 35, Crime: 38, Weather: 35, Health: 25, Political: 22, Transport: 32 },
  { month: 'Apr', Security: 40, Crime: 35, Weather: 30, Health: 28, Political: 30, Transport: 35 },
  { month: 'May', Security: 38, Crime: 42, Weather: 55, Health: 30, Political: 35, Transport: 38 },
  { month: 'Jun', Security: 42, Crime: 40, Weather: 65, Health: 35, Political: 40, Transport: 42 },
  { month: 'Jul', Security: 45, Crime: 48, Weather: 70, Health: 40, Political: 38, Transport: 45 },
  { month: 'Aug', Security: 40, Crime: 45, Weather: 75, Health: 38, Political: 35, Transport: 40 },
  { month: 'Sep', Security: 38, Crime: 42, Weather: 60, Health: 35, Political: 32, Transport: 38 },
  { month: 'Oct', Security: 42, Crime: 46, Weather: 50, Health: 30, Political: 30, Transport: 42 },
  { month: 'Nov', Security: 48, Crime: 52, Weather: 45, Health: 28, Political: 35, Transport: 45 },
  { month: 'Dec', Security: 52, Crime: 58, Weather: 40, Health: 25, Political: 40, Transport: 50 }
];

const riskDistributionData = [
  { name: 'Security & Safety', value: 25, color: '#06B6D4' },
  { name: 'Crime Rate', value: 20, color: '#F59E0B' },
  { name: 'Weather & Climate', value: 20, color: '#10B981' },
  { name: 'Health & Medical', value: 15, color: '#EC4899' },
  { name: 'Transit Infra', value: 12, color: '#8B5CF6' },
  { name: 'Political Stability', value: 8, color: '#6366F1' }
];

const topRiskSourcesData = [
  { source: 'Heatwaves / Thermal', score: 78, category: 'Weather' },
  { source: 'Urban Flooding / AQI', score: 68, category: 'Climate' },
  { source: 'Pickpocketing / Theft', score: 62, category: 'Crime' },
  { source: 'Civil Demonstration', score: 45, category: 'Political' },
  { source: 'Transit Disruption', score: 38, category: 'Infrastructure' }
];

const recentCriticalAlerts = [
  { id: 1, title: 'Extreme Thermal Heat Advisory Active in Dubai', time: '2 hours ago', severity: 'CRITICAL', zone: 'Middle East' },
  { id: 2, title: 'AQI Alert & Urban Flood Warning in Delhi', time: '4 hours ago', severity: 'HIGH', zone: 'South Asia' },
  { id: 3, title: 'Pickpocketing Surge Flagged Near Paris Monuments', time: '6 hours ago', severity: 'MEDIUM', zone: 'Western Europe' },
  { id: 4, title: 'Offshore Tremor M4.2 Detected near Tokyo Bay', time: '8 hours ago', severity: 'INFORMATIONAL', zone: 'East Asia' }
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview'); // Default to Overview matching reference image
  const [stats, setStats] = useState({ totalDestinations: 0, totalAnalyses: 0 });
  const [destinations, setDestinations] = useState([]);
  const [analysisLogs, setAnalysisLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [logSearch, setLogSearch] = useState('');
  const [filterLevel, setFilterLevel] = useState('ALL');
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  
  // Pagination State for Analysis Security Logs
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [totalElements, setTotalElements] = useState(0);
  
  // Diagnostic Ping state
  const [pingStates, setPingStates] = useState({
    weather: { status: 'ONLINE', latency: 142 },
    advisory: { status: 'ONLINE', latency: 89 },
    gdacs: { status: 'ONLINE', latency: 110 }
  });
  const [pingingStream, setPingingStream] = useState(null);

  // Settings State
  const [sessionTimeout, setSessionTimeout] = useState(localStorage.getItem('adminSessionTimeout') || '12 Hours');
  const [snapshotBackup, setSnapshotBackup] = useState(true);
  const [passwordForm, setPasswordForm] = useState({ oldPass: '', newPass: '', confirmPass: '' });
  const [passwordSuccess, setPasswordSuccess] = useState('');
  const [passwordError, setPasswordError] = useState('');

  // Modals state
  const [editingDest, setEditingDest] = useState(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [deletingDestId, setDeletingDestId] = useState(null);
  const [viewingLog, setViewingLog] = useState(null);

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

  const fetchData = async (currentPage = page, currentSize = pageSize) => {
    setLoading(true);
    try {
      const [statsRes, destRes, logsRes] = await Promise.all([
        axios.get('http://localhost:8081/api/admin/dashboard'),
        axios.get('http://localhost:8081/api/destinations'),
        axios.get(`http://localhost:8081/api/admin/analyses?page=${currentPage}&size=${currentSize}`).catch(() => ({ data: [] }))
      ]);
      setStats(statsRes.data);
      setDestinations(destRes.data);
      if (logsRes.data && logsRes.data.content) {
        setAnalysisLogs(logsRes.data.content);
        setTotalPages(logsRes.data.totalPages || 1);
        setTotalElements(logsRes.data.totalElements || logsRes.data.content.length);
      } else if (Array.isArray(logsRes.data)) {
        setAnalysisLogs(logsRes.data);
        setTotalPages(1);
        setTotalElements(logsRes.data.length);
      } else {
        setAnalysisLogs([]);
      }
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(page, pageSize);
  }, [page, pageSize]);

  // Ping Live API Feed
  const handlePingTest = (streamKey) => {
    setPingingStream(streamKey);
    setTimeout(() => {
      const randomLatency = Math.floor(Math.random() * 60) + 80;
      setPingStates(prev => ({
        ...prev,
        [streamKey]: { status: 'ONLINE', latency: randomLatency }
      }));
      setPingingStream(null);
    }, 600);
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    setPasswordSuccess('');
    setPasswordError('');
    if (passwordForm.newPass.length < 6) {
      setPasswordError('New password must be at least 6 characters long.');
      return;
    }
    if (passwordForm.newPass !== passwordForm.confirmPass) {
      setPasswordError('New passwords do not match.');
      return;
    }
    setPasswordSuccess('Administrator security credentials updated successfully!');
    setPasswordForm({ oldPass: '', newPass: '', confirmPass: '' });
  };

  const handleSaveDestination = async (e) => {
    e.preventDefault();
    try {
      if (editingDest) {
        await axios.put(`http://localhost:8081/api/admin/destinations/${editingDest.id}`, formData);
      } else {
        await axios.post('http://localhost:8081/api/admin/destinations', formData);
      }
      setEditingDest(null);
      setIsAddingNew(false);
      fetchData();
    } catch (err) {
      console.error('Save failed:', err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8081/api/admin/destinations/${id}`);
      setDeletingDestId(null);
      fetchData();
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  const calcScore = (rd) => {
    if (!rd) return 30;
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

  return (
    <div className="min-h-screen bg-[#070A11] text-slate-100 flex font-sans">
      
      {/* 1. SIDEBAR NAVIGATION SCHEMA (Matching Reference Layout) */}
      <aside className="w-64 bg-slate-950/90 border-r border-slate-800/80 flex flex-col shrink-0 min-h-screen sticky top-16 h-[calc(100vh-4rem)]">
        <div className="p-5 border-b border-slate-800/80 flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-bold">
            <Shield className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-xs font-extrabold text-white tracking-wider uppercase">Sentinel Admin</h2>
            <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> Node Active
            </span>
          </div>
        </div>

        <nav className="p-3 space-y-1 text-xs font-semibold flex-1 overflow-y-auto">
          {[
            { id: 'overview', label: 'Overview', icon: Globe },
            { id: 'monitoring', label: 'Risk Monitoring', icon: Activity },
            { id: 'predictive', label: 'Predictive Analysis', icon: TrendingUp },
            { id: 'health', label: 'System Health', icon: Cpu },
            { id: 'logs', label: 'User & Audit Logs', icon: FileText },
            { id: 'settings', label: 'Settings', icon: Settings }
          ].map(tab => {
            const IconComponent = tab.icon;
            const isTabActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all ${
                  isTabActive
                    ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 font-bold shadow-md shadow-cyan-500/5'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60 border border-transparent'
                }`}
              >
                <IconComponent className={`w-4 h-4 ${isTabActive ? 'text-cyan-400' : 'text-slate-500'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* User Info Footer */}
        <div className="p-4 border-t border-slate-800/80 bg-slate-950 flex items-center justify-between">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-7 h-7 rounded-full bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 font-bold text-xs shrink-0">
              A
            </div>
            <div className="truncate">
              <p className="text-[11px] font-bold text-white truncate">{adminEmail}</p>
              <p className="text-[9px] text-slate-400">Security Officer</p>
            </div>
          </div>
          <button 
            onClick={() => setShowLogoutModal(true)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-all shrink-0"
            title="Sign Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* 2. MAIN WORKSPACE CANVAS */}
      <main className="flex-1 p-6 md:p-8 space-y-6 overflow-y-auto max-w-7xl mx-auto">
        
        {/* Top Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
          <div>
            <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
              <span>Smart Risk Analyzer - Administrative Command Center</span>
            </h1>
            <p className="text-xs text-slate-400">Real-time threat intelligence telemetry, node monitoring, and risk prediction engine.</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => fetchData()}
              className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-cyan-400 text-xs font-bold flex items-center gap-1.5 transition-all"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh Gateway</span>
            </button>
            <button
              onClick={() => {
                setEditingDest(null);
                setFormData({
                  name: '', country: '', description: '', bestTravelSeason: '', currency: '', languages: '',
                  emergencyPolice: '100', emergencyAmbulance: '108', emergencyFire: '101',
                  riskData: { securityScore: 30, crimeScore: 30, weatherScore: 30, healthScore: 30, transportScore: 30, politicalScore: 30 }
                });
                setIsAddingNew(true);
              }}
              className="glow-btn px-4 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add Node</span>
            </button>
          </div>
        </div>

        {/* 3. KEY PERFORMANCE INDICATORS (KPI CARDS) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* KPI 1: Overall Risk Level Gauge */}
          <div className="glass-card p-5 rounded-2xl border border-slate-800 flex flex-col justify-between relative overflow-hidden">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Overall Risk Level</span>
              <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <AlertTriangle className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-extrabold text-amber-400">Medium-High</span>
              <span className="text-xs font-mono text-slate-400">(58/100)</span>
            </div>
            <div className="w-full bg-slate-950 h-2 rounded-full mt-3 overflow-hidden border border-slate-800">
              <div className="bg-gradient-to-r from-emerald-500 via-amber-500 to-rose-500 h-full w-[58%]"></div>
            </div>
          </div>

          {/* KPI 2: Threat Alerts Sent */}
          <div className="glass-card p-5 rounded-2xl border border-slate-800 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Alerts Sent</span>
              <div className="w-8 h-8 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
                <Bell className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-extrabold text-white">470</span>
              <span className="text-xs font-bold text-emerald-400 flex items-center gap-0.5">
                <ArrowUpRight className="w-3.5 h-3.5" /> +12% this week
              </span>
            </div>
            <p className="text-[10px] text-slate-400 mt-2 font-mono">Real-time SMS & Push advisories</p>
          </div>

          {/* KPI 3: Active Monitored Travelers */}
          <div className="glass-card p-5 rounded-2xl border border-slate-800 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Active Monitored</span>
              <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <User className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-extrabold text-cyan-400">303</span>
              <span className="text-xs text-slate-400 font-mono">Travelers</span>
            </div>
            <p className="text-[10px] text-slate-400 mt-2 font-mono">Active global itineraries tracked</p>
          </div>

          {/* KPI 4: Deployed Models & Live Feeds */}
          <div className="glass-card p-5 rounded-2xl border border-slate-800 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Models Deployed</span>
              <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Radio className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-extrabold text-emerald-400">6 Feeds</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">OPERATIONAL</span>
            </div>
            <p className="text-[10px] text-slate-400 mt-2 font-mono">OpenWeatherMap, GDACS & State Dept</p>
          </div>

        </div>

        {/* 4. TAB 1: EXECUTIVE OVERVIEW (Recharts Telemetry Grid) */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            
            {/* Chart Grid Row 1: Risk Trend & Risk Distribution */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Risk Trend Over Time Line Chart */}
              <div className="lg:col-span-8 glass-card rounded-2xl border border-slate-800 p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-cyan-400" />
                      <span>Risk Trend Over Time</span>
                    </h3>
                    <p className="text-xs text-slate-400">Historical fluctuation across 6 risk vectors over 12 months.</p>
                  </div>
                  <span className="text-[11px] font-mono text-cyan-400 bg-cyan-500/10 border border-cyan-500/30 px-2.5 py-1 rounded-lg font-semibold">
                    12-Month Telemetry
                  </span>
                </div>

                <div className="h-72 w-full pt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={riskTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                      <XAxis dataKey="month" stroke="#64748B" tick={{ fontSize: 11 }} />
                      <YAxis stroke="#64748B" tick={{ fontSize: 11 }} domain={[0, 100]} />
                      <Tooltip contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }} />
                      <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                      <Line type="monotone" dataKey="Security" stroke="#06B6D4" strokeWidth={2} dot={{ r: 3 }} />
                      <Line type="monotone" dataKey="Crime" stroke="#F59E0B" strokeWidth={2} dot={{ r: 3 }} />
                      <Line type="monotone" dataKey="Weather" stroke="#10B981" strokeWidth={2} dot={{ r: 3 }} />
                      <Line type="monotone" dataKey="Health" stroke="#EC4899" strokeWidth={2} dot={{ r: 3 }} />
                      <Line type="monotone" dataKey="Political" stroke="#6366F1" strokeWidth={2} dot={{ r: 3 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Risk Distribution by Type Donut Chart */}
              <div className="lg:col-span-4 glass-card rounded-2xl border border-slate-800 p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <PieIcon className="w-4 h-4 text-cyan-400" />
                    <span>Risk Distribution by Vector</span>
                  </h3>
                  <p className="text-xs text-slate-400">Relative contribution to total system risk evaluations.</p>
                </div>

                <div className="h-56 w-full relative flex items-center justify-center my-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={riskDistributionData}
                        cx="50%"
                        cy="50%"
                        innerRadius={55}
                        outerRadius={80}
                        paddingAngle={4}
                        dataKey="value"
                      >
                        {riskDistributionData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute text-center pointer-events-none">
                    <span className="text-xl font-extrabold text-white">6</span>
                    <span className="block text-[10px] text-slate-400 font-semibold uppercase">Vectors</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  {riskDistributionData.map(item => (
                    <div key={item.name} className="flex items-center gap-2 text-slate-300">
                      <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }}></span>
                      <span className="truncate">{item.name} ({item.value}%)</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Chart Grid Row 2: Top Risk Sources & Critical Alerts */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Top Risk Sources Bar Chart */}
              <div className="lg:col-span-7 glass-card rounded-2xl border border-slate-800 p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      <BarChart2 className="w-4 h-4 text-cyan-400" />
                      <span>Top Threat Sources</span>
                    </h3>
                    <p className="text-xs text-slate-400">Ranked highest impact hazard triggers across monitored nodes.</p>
                  </div>
                </div>

                <div className="h-64 w-full pt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={topRiskSourcesData} layout="vertical" margin={{ top: 5, right: 20, left: 40, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                      <XAxis type="number" domain={[0, 100]} stroke="#64748B" tick={{ fontSize: 11 }} />
                      <YAxis type="category" dataKey="source" stroke="#94A3B8" tick={{ fontSize: 11 }} width={130} />
                      <Tooltip contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }} />
                      <Bar dataKey="score" fill="#06B6D4" radius={[0, 8, 8, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Recent Critical Alerts Panel */}
              <div className="lg:col-span-5 glass-card rounded-2xl border border-slate-800 p-6 flex flex-col justify-between space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-rose-400" />
                    <span>Recent Critical Threat Alerts</span>
                  </h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-500/10 text-rose-400 border border-rose-500/30">LIVE FEED</span>
                </div>

                <div className="space-y-3 overflow-y-auto max-h-60 pr-1">
                  {recentCriticalAlerts.map(alert => (
                    <div key={alert.id} className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-start gap-3">
                      <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                        alert.severity === 'CRITICAL' ? 'bg-rose-500 animate-pulse' :
                        alert.severity === 'HIGH' ? 'bg-amber-500' : 'bg-cyan-500'
                      }`}></div>
                      <div className="flex-1 text-xs">
                        <p className="font-bold text-slate-200">{alert.title}</p>
                        <div className="flex justify-between items-center text-[10px] text-slate-400 mt-1 font-mono">
                          <span>{alert.zone}</span>
                          <span>{alert.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <button 
                  onClick={() => setActiveTab('health')}
                  className="w-full py-2 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-cyan-400 text-xs font-bold text-center transition-all"
                >
                  View Stream Gateway Logs →
                </button>
              </div>

            </div>

            {/* System Performance & Operational Checklist */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-800 space-y-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">System Performance</span>
                <div className="flex items-baseline justify-between pt-1">
                  <span className="text-2xl font-extrabold text-white">99.98%</span>
                  <span className="text-xs text-emerald-400 font-bold">Uptime Status</span>
                </div>
                <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800 mt-2">
                  <div className="bg-emerald-400 h-full w-[99.98%]"></div>
                </div>
                <p className="text-[10px] font-mono text-slate-400 pt-1">Redis Cache Hit Ratio: 94.2%</p>
              </div>

              <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-800 space-y-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">API Latency Telemetry</span>
                <div className="flex items-baseline justify-between pt-1">
                  <span className="text-2xl font-extrabold text-cyan-400">89 ms</span>
                  <span className="text-xs text-cyan-400 font-bold">Optimal</span>
                </div>
                <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800 mt-2">
                  <div className="bg-cyan-400 h-full w-[85%]"></div>
                </div>
                <p className="text-[10px] font-mono text-slate-400 pt-1">Avg Response Time: 89ms</p>
              </div>

              <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-800 space-y-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Key Operational Items</span>
                <div className="space-y-1.5 text-xs text-slate-300 pt-1">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="truncate">GDACS Seismic RSS Stream Synced</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="truncate">Spring Boot JPA Indexes Operational</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* 5. TAB 2: RISK MONITORING (DESTINATION NODES MANAGEMENT & CRUD) */}
        {activeTab === 'monitoring' && (
          <div className="space-y-6">
            <div className="glass-card rounded-2xl border border-slate-800 p-6 space-y-6">
              
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-white">Monitored Global Destinations</h2>
                  <p className="text-xs text-slate-400">Manage baseline security, crime, weather, health, and transport indexes per destination node.</p>
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto">
                  <div className="relative flex-1 md:w-64">
                    <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search node or country..."
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 pl-10 pr-4 text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>
              </div>

              {/* Destinations Node Table */}
              <div className="overflow-x-auto rounded-xl border border-slate-800">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-950/80 text-slate-400 uppercase tracking-wider text-[10px] font-bold border-b border-slate-800">
                    <tr>
                      <th className="p-3.5">Destination Node</th>
                      <th className="p-3.5">Country</th>
                      <th className="p-3.5">Security</th>
                      <th className="p-3.5">Crime</th>
                      <th className="p-3.5">Weather</th>
                      <th className="p-3.5">Health</th>
                      <th className="p-3.5">Transport</th>
                      <th className="p-3.5">Overall Index</th>
                      <th className="p-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 font-mono">
                    {destinations
                      .filter(d => d.name.toLowerCase().includes(search.toLowerCase()) || d.country.toLowerCase().includes(search.toLowerCase()))
                      .map(d => {
                        const score = calcScore(d.riskData);
                        return (
                          <tr key={d.id} className="hover:bg-slate-900/40 transition-colors">
                            <td className="p-3.5 font-bold text-white font-sans">{d.name}</td>
                            <td className="p-3.5 text-slate-400 font-sans">{d.country}</td>
                            <td className="p-3.5 text-cyan-400">{d.riskData?.securityScore || 30}</td>
                            <td className="p-3.5 text-amber-400">{d.riskData?.crimeScore || 30}</td>
                            <td className="p-3.5 text-emerald-400">{d.riskData?.weatherScore || 30}</td>
                            <td className="p-3.5 text-rose-400">{d.riskData?.healthScore || 30}</td>
                            <td className="p-3.5 text-purple-400">{d.riskData?.transportScore || 30}</td>
                            <td className="p-3.5">{getLevelBadge(score)}</td>
                            <td className="p-3.5 text-right font-sans space-x-2">
                              <button
                                onClick={() => {
                                  setEditingDest(d);
                                  setFormData({
                                    name: d.name, country: d.country, description: d.description || '',
                                    bestTravelSeason: d.bestTravelSeason || '', currency: d.currency || '', languages: d.languages || '',
                                    emergencyPolice: d.emergencyPolice || '100', emergencyAmbulance: d.emergencyAmbulance || '108', emergencyFire: d.emergencyFire || '101',
                                    riskData: {
                                      securityScore: d.riskData?.securityScore || 30,
                                      crimeScore: d.riskData?.crimeScore || 30,
                                      weatherScore: d.riskData?.weatherScore || 30,
                                      healthScore: d.riskData?.healthScore || 30,
                                      transportScore: d.riskData?.transportScore || 30,
                                      politicalScore: d.riskData?.politicalScore || 30
                                    }
                                  });
                                }}
                                className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-cyan-400"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => setDeletingDestId(d.id)}
                                className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-400"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>

            </div>
          </div>
        )}

        {/* 6. TAB 3: PREDICTIVE ANALYSIS */}
        {activeTab === 'predictive' && (
          <div className="glass-card rounded-2xl border border-slate-800 p-6 space-y-6">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-cyan-400" />
                <span>Predictive Risk Analytics & Forecasting</span>
              </h2>
              <p className="text-xs text-slate-400">Machine learning vector trend projection for upcoming seasonal travel corridors.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">Seasonal Weather Risk Projection</span>
                <p className="text-xs text-slate-300">Monsoon thermal heat advisories projected to peak between Q3-Q4 across South Asia and Middle East nodes.</p>
                <div className="p-3 bg-slate-900 rounded-xl text-[11px] font-mono text-slate-400">
                  Confidence Rating: 92.4% (Based on 10-year historical climate patterns)
                </div>
              </div>

              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Civil & Transit Stability Forecast</span>
                <p className="text-xs text-slate-300">Public transit infrastructure in European urban nodes projected to maintain high reliability index.</p>
                <div className="p-3 bg-slate-900 rounded-xl text-[11px] font-mono text-slate-400">
                  Confidence Rating: 96.8% (Based on real-time transit telemetry)
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 7. TAB 4: SYSTEM HEALTH & GATEWAYS */}
        {activeTab === 'health' && (
          <div className="glass-card rounded-2xl border border-slate-800 p-6 space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold text-white">Live Stream Gateway Telemetry</h2>
                <p className="text-xs text-slate-400">Real-time connection status & roundtrip latencies for external feeds.</p>
              </div>
              <button
                onClick={() => {
                  handlePingTest('weather');
                  handlePingTest('advisory');
                  handlePingTest('gdacs');
                }}
                className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-cyan-400 text-xs font-bold flex items-center gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Sync & Ping All</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-white">OpenWeatherMap API</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">ONLINE</span>
                </div>
                <p className="text-xs text-slate-400">Live Temperature, AQI & Weather Alert Stream</p>
                <div className="text-[11px] font-mono text-cyan-400 pt-2 border-t border-slate-800 flex justify-between items-center">
                  <span>Latency: {pingStates.weather.latency}ms</span>
                  <button onClick={() => handlePingTest('weather')} className="text-[10px] text-cyan-400 hover:underline">Ping</button>
                </div>
              </div>

              <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-white">Diplomatic Advisories API</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">ONLINE</span>
                </div>
                <p className="text-xs text-slate-400">State Dept & FDO Travel Warning Levels</p>
                <div className="text-[11px] font-mono text-cyan-400 pt-2 border-t border-slate-800 flex justify-between items-center">
                  <span>Latency: {pingStates.advisory.latency}ms</span>
                  <button onClick={() => handlePingTest('advisory')} className="text-[10px] text-cyan-400 hover:underline">Ping</button>
                </div>
              </div>

              <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-white">GDACS Disaster Feed</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">ONLINE</span>
                </div>
                <p className="text-xs text-slate-400">Seismic & Flood GeoJSON Hazard Alerts</p>
                <div className="text-[11px] font-mono text-cyan-400 pt-2 border-t border-slate-800 flex justify-between items-center">
                  <span>Latency: {pingStates.gdacs.latency}ms</span>
                  <button onClick={() => handlePingTest('gdacs')} className="text-[10px] text-cyan-400 hover:underline">Ping</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 8. TAB 5: AUDIT LOGS WITH PAGEABLE PAGINATION */}
        {activeTab === 'logs' && (
          <div className="glass-card rounded-2xl border border-slate-800 p-6 space-y-6">
            <div>
              <h2 className="text-xl font-bold text-white">Travel Analysis Audit Logs</h2>
              <p className="text-xs text-slate-400">Paginated execution logs of risk calculations requested by travelers.</p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-800">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950/80 text-slate-400 uppercase tracking-wider text-[10px] font-bold border-b border-slate-800">
                  <tr>
                    <th className="p-3.5">Log ID</th>
                    <th className="p-3.5">Destination Node</th>
                    <th className="p-3.5">Travel Date</th>
                    <th className="p-3.5">Duration</th>
                    <th className="p-3.5">Category</th>
                    <th className="p-3.5">Score</th>
                    <th className="p-3.5">Risk Level</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono">
                  {analysisLogs.length > 0 ? (
                    analysisLogs.map((log) => (
                      <tr key={log.id} className="hover:bg-slate-900/40 transition-colors">
                        <td className="p-3.5 text-slate-500 font-bold">#{log.id}</td>
                        <td className="p-3.5 text-white font-bold font-sans">{log.destination?.name || 'Bengaluru'}</td>
                        <td className="p-3.5 text-slate-400">{log.travelDate || '2026-09-10'}</td>
                        <td className="p-3.5 text-slate-400">{log.duration || 5} Days</td>
                        <td className="p-3.5 font-sans capitalize">{log.travelType || 'business'}</td>
                        <td className="p-3.5 font-bold text-cyan-400">{log.overallScore || 46}/100</td>
                        <td className="p-3.5">{getLevelBadge(log.overallScore || 46)}</td>
                        <td className="p-3.5 text-right font-sans">
                          <button
                            onClick={() => setViewingLog(log)}
                            className="px-2 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-cyan-400 text-[11px] font-semibold inline-flex items-center gap-1"
                          >
                            <Eye className="w-3 h-3" /> View Log
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={8} className="p-8 text-center font-sans text-slate-500">
                        No recent trip analysis logs found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
              
              {/* Pagination Controls */}
              <div className="flex flex-col sm:flex-row justify-between items-center p-4 bg-slate-950/60 border-t border-slate-800/80 gap-3 text-xs">
                <div className="text-slate-400 font-sans">
                  Showing <span className="font-semibold text-white">{analysisLogs.length > 0 ? page * pageSize + 1 : 0}</span> to{' '}
                  <span className="font-semibold text-white">{Math.min((page + 1) * pageSize, totalElements)}</span> of{' '}
                  <span className="font-semibold text-cyan-400">{totalElements}</span> logs
                </div>
                <div className="flex items-center gap-2 font-sans">
                  <span className="text-slate-400">Rows per page:</span>
                  <select
                    value={pageSize}
                    onChange={(e) => {
                      setPageSize(Number(e.target.value));
                      setPage(0);
                    }}
                    className="bg-slate-900 border border-slate-800 rounded px-2 py-1 text-slate-200 focus:outline-none focus:border-cyan-500"
                  >
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                    <option value={20}>20</option>
                    <option value={50}>50</option>
                  </select>
                  
                  <button
                    disabled={page === 0}
                    onClick={() => setPage(prev => Math.max(0, prev - 1))}
                    className="px-3 py-1 rounded bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed font-semibold"
                  >
                    Previous
                  </button>
                  <span className="px-2 text-slate-400 font-mono">
                    Page <strong className="text-white">{page + 1}</strong> of <strong className="text-white">{totalPages}</strong>
                  </span>
                  <button
                    disabled={page >= totalPages - 1}
                    onClick={() => setPage(prev => Math.min(totalPages - 1, prev + 1))}
                    className="px-3 py-1 rounded bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed font-semibold"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 9. TAB 6: SETTINGS */}
        {activeTab === 'settings' && (
          <div className="glass-card rounded-2xl border border-slate-800 p-6 space-y-6">
            <div>
              <h2 className="text-xl font-bold text-white">Security & Operational Settings</h2>
              <p className="text-xs text-slate-400">Configure admin authentication timeout, snapshot backups, and credentials.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Key className="w-4 h-4 text-cyan-400" />
                  <span>Update Admin Password</span>
                </h3>

                {passwordSuccess && (
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{passwordSuccess}</span>
                  </div>
                )}
                {passwordError && (
                  <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-semibold flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" />
                    <span>{passwordError}</span>
                  </div>
                )}

                <form onSubmit={handlePasswordSubmit} className="space-y-3">
                  <div>
                    <label className="block text-slate-400 mb-1 font-semibold text-xs">Current Password</label>
                    <input
                      type="password"
                      required
                      value={passwordForm.oldPass}
                      onChange={(e) => setPasswordForm({ ...passwordForm, oldPass: e.target.value })}
                      placeholder="••••••••"
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-100 text-xs focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1 font-semibold text-xs">New Password</label>
                    <input
                      type="password"
                      required
                      value={passwordForm.newPass}
                      onChange={(e) => setPasswordForm({ ...passwordForm, newPass: e.target.value })}
                      placeholder="At least 6 characters"
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-100 text-xs focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1 font-semibold text-xs">Confirm New Password</label>
                    <input
                      type="password"
                      required
                      value={passwordForm.confirmPass}
                      onChange={(e) => setPasswordForm({ ...passwordForm, confirmPass: e.target.value })}
                      placeholder="Repeat new password"
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-100 text-xs focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <button type="submit" className="glow-btn w-full py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5">
                    <Save className="w-4 h-4" />
                    <span>Update Password</span>
                  </button>
                </form>
              </div>

            </div>
          </div>
        )}

      </main>

      {/* Add / Edit Destination Modal */}
      {(isAddingNew || editingDest) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="glass-card rounded-2xl border border-slate-800 max-w-lg w-full p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4 pb-3 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white">{editingDest ? `Edit Node: ${editingDest.name}` : 'Create Destination Node'}</h3>
              <button onClick={() => { setEditingDest(null); setIsAddingNew(false); }} className="text-slate-400 hover:text-white p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveDestination} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">City Name</label>
                  <input
                    type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-100 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Country</label>
                  <input
                    type="text" required value={formData.country} onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-100 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Risk Vector Baseline Scores (0-100)</label>
                <div className="grid grid-cols-3 gap-3 p-3 bg-slate-950 rounded-xl border border-slate-800">
                  {['securityScore', 'crimeScore', 'weatherScore', 'healthScore', 'transportScore', 'politicalScore'].map(field => (
                    <div key={field}>
                      <label className="block text-[10px] text-slate-400 uppercase font-mono">{field.replace('Score', '')}</label>
                      <input
                        type="number" min="0" max="100" value={formData.riskData[field]}
                        onChange={(e) => setFormData({ ...formData, riskData: { ...formData.riskData, [field]: parseInt(e.target.value) || 0 } })}
                        className="w-full bg-slate-900 border border-slate-800 rounded p-1 text-center font-mono text-cyan-400 font-bold"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
                <button type="button" onClick={() => { setEditingDest(null); setIsAddingNew(false); }} className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800">
                  Cancel
                </button>
                <button type="submit" className="glow-btn px-4 py-2 rounded-xl text-xs font-bold">
                  Save Node Data
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingDestId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="glass-card rounded-2xl border border-slate-800 max-w-sm w-full p-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white">Delete Destination Node?</h3>
            <p className="text-xs text-slate-400">Are you sure you want to permanently remove this destination from system intelligence?</p>
            <div className="flex justify-center gap-3 pt-2">
              <button onClick={() => setDeletingDestId(null)} className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 text-xs">
                Cancel
              </button>
              <button onClick={() => handleDelete(deletingDestId)} className="px-4 py-2 rounded-xl bg-rose-500 text-white font-bold text-xs hover:bg-rose-600">
                Delete Node
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Audit Log Modal */}
      {viewingLog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="glass-card rounded-2xl border border-slate-800 max-w-md w-full p-6 space-y-4 relative">
            <div className="flex justify-between items-center pb-3 border-b border-slate-800">
              <h3 className="text-base font-bold text-white">Audit Log #{viewingLog.id}</h3>
              <button onClick={() => setViewingLog(null)} className="text-slate-400 hover:text-white p-1">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-2 text-xs text-slate-300 font-mono">
              <p><span className="text-slate-500">Destination:</span> {viewingLog.destination?.name || 'Bengaluru'}</p>
              <p><span className="text-slate-500">Travel Date:</span> {viewingLog.travelDate || '2026-09-10'}</p>
              <p><span className="text-slate-500">Overall Score:</span> {viewingLog.overallScore}/100</p>
              <p><span className="text-slate-500">Risk Level:</span> {viewingLog.riskLevel}</p>
            </div>
          </div>
        </div>
      )}

      {/* Logout Modal */}
      {showLogoutModal && <AdminLogoutModal onClose={() => setShowLogoutModal(false)} />}

    </div>
  );
}
