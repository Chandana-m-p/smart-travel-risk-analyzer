import React, { useState } from 'react';
import { LogOut, AlertCircle, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function AdminLogoutModal({ isOpen, onClose }) {
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);

  if (!isOpen) return null;

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await api.post('/admin/logout');
    } catch (err) {
      // Clear local session state even if the backend cookie is already expired/unreachable
      console.error('Logout request failed:', err);
    } finally {
      localStorage.removeItem('adminToken');
      localStorage.removeItem('adminEmail');
      setLoggingOut(false);
      onClose();
      navigate('/admin/login');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fade-in">
      <div className="glass-card rounded-2xl border border-slate-800 max-w-md w-full p-6 shadow-2xl relative overflow-hidden">
        {/* Top Glow Accent */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-rose-500 to-amber-500"></div>

        <div className="flex justify-between items-start mb-4">
          <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
            <AlertCircle className="w-5 h-5" />
          </div>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <h3 className="text-xl font-bold text-white mb-2">End Administrative Session?</h3>
        <p className="text-slate-400 text-sm mb-6">
          Are you sure you want to sign out of the Sentinel Risk Intelligence Portal? Unsaved modifications will be discarded.
        </p>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800/80">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-300 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 transition-all"
          >
            Cancel
          </button>
          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 shadow-lg shadow-rose-500/20 transition-all flex items-center gap-2 disabled:opacity-50"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{loggingOut ? 'Signing Out...' : 'Confirm Sign Out'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
