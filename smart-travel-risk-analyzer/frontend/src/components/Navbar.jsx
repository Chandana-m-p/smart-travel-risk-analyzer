import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shield, Menu, X, Compass, Zap, UserCheck, Lock, Sliders, CheckCircle2 } from 'lucide-react';
import { useRiskPreference } from '../context/RiskPreferenceContext';

export default function Navbar() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isAdmin = !!localStorage.getItem('adminToken');
  const { isLowDensityLowRisk, toggleLowDensityLowRisk } = useRiskPreference();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="fixed top-0 w-full z-50 bg-[#070A11]/85 backdrop-blur-md border-b border-slate-800/80">
      <div className="h-16 w-full px-4 md:px-8 flex items-center justify-between max-w-7xl mx-auto">
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500/20 transition-all shadow-md shadow-cyan-500/10">
            <Shield className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-sm text-white tracking-tight leading-none group-hover:text-cyan-400 transition-colors">
              SENTINEL RISK
            </span>
            <span className="text-[10px] font-semibold text-slate-400 tracking-wider uppercase">
              Intelligence System
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-semibold">
          <Link
            to="/"
            className={`transition-all py-1 border-b-2 ${
              isActive('/') 
                ? 'text-cyan-400 border-cyan-400 font-bold' 
                : 'text-slate-400 border-transparent hover:text-slate-200'
            }`}
          >
            Home
          </Link>

          <Link
            to="/analyze"
            className={`transition-all py-1 border-b-2 flex items-center gap-1.5 ${
              isActive('/analyze') 
                ? 'text-cyan-400 border-cyan-400 font-bold' 
                : 'text-slate-400 border-transparent hover:text-slate-200'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Analyze Trip</span>
          </Link>

          <Link
            to="/destinations"
            className={`transition-all py-1 border-b-2 flex items-center gap-1.5 ${
              isActive('/destinations') 
                ? 'text-cyan-400 border-cyan-400 font-bold' 
                : 'text-slate-400 border-transparent hover:text-slate-200'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Destinations</span>
          </Link>
        </nav>

        {/* Desktop Right CTA / Preference Switch & Admin Button */}
        <div className="hidden md:flex items-center gap-3">
          
          {/* Global Low Density Low Risk Toggle Switch */}
          <button
            onClick={toggleLowDensityLowRisk}
            title="Toggle global Low Density & Low Risk mode across all pages"
            className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition-all flex items-center gap-2 ${
              isLowDensityLowRisk 
                ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/40 shadow-lg shadow-emerald-500/10' 
                : 'bg-slate-900/90 text-slate-400 border-slate-800 hover:text-slate-200 hover:border-slate-700'
            }`}
          >
            <Shield className={`w-3.5 h-3.5 ${isLowDensityLowRisk ? 'text-emerald-400' : 'text-slate-500'}`} />
            <span>Low Density, Low Risk</span>
            <div className={`w-7 h-4 rounded-full p-0.5 transition-colors relative flex items-center ${isLowDensityLowRisk ? 'bg-emerald-500' : 'bg-slate-700'}`}>
              <div className={`w-3 h-3 rounded-full bg-white transition-transform ${isLowDensityLowRisk ? 'translate-x-3' : 'translate-x-0'}`} />
            </div>
          </button>

          {isAdmin ? (
            <Link
              to="/admin"
              className="px-3.5 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold transition-all flex items-center gap-1.5"
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Admin Portal</span>
            </Link>
          ) : (
            <Link
              to="/admin/login"
              className="px-3.5 py-1.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 text-slate-300 border border-slate-700 hover:border-slate-600 text-xs font-bold transition-all flex items-center gap-1.5"
            >
              <Lock className="w-3.5 h-3.5 text-cyan-400" />
              <span>Admin Sign In</span>
            </Link>
          )}
        </div>

        {/* Mobile Menu Hamburger Toggle */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#070A11]/95 border-b border-slate-800 px-4 py-4 space-y-3 backdrop-blur-xl animate-fade-in">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3 py-2 rounded-lg text-sm font-semibold ${isActive('/') ? 'bg-cyan-500/10 text-cyan-400' : 'text-slate-300 hover:bg-slate-800'}`}
          >
            Home
          </Link>
          <Link
            to="/analyze"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3 py-2 rounded-lg text-sm font-semibold ${isActive('/analyze') ? 'bg-cyan-500/10 text-cyan-400' : 'text-slate-300 hover:bg-slate-800'}`}
          >
            Analyze Trip
          </Link>
          <Link
            to="/destinations"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3 py-2 rounded-lg text-sm font-semibold ${isActive('/destinations') ? 'bg-cyan-500/10 text-cyan-400' : 'text-slate-300 hover:bg-slate-800'}`}
          >
            Destinations
          </Link>
          <div className="pt-2 border-t border-slate-800">
            {isAdmin ? (
              <Link
                to="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-center px-4 py-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-bold"
              >
                Admin Portal
              </Link>
            ) : (
              <Link
                to="/admin/login"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-center px-4 py-2 rounded-lg bg-slate-900 text-slate-300 border border-slate-800 text-xs font-bold"
              >
                Admin Sign In
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
