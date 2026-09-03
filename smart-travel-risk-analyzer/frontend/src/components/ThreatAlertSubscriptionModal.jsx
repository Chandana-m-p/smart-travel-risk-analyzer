import React, { useState } from 'react';
import { Bell, X, CheckCircle2, Shield, Mail, Phone, AlertTriangle } from 'lucide-react';

export default function ThreatAlertSubscriptionModal({ destinationName, onClose }) {
  const [channel, setChannel] = useState('email');
  const [contactValue, setContactValue] = useState('');
  const [minSeverity, setMinSeverity] = useState('MEDIUM');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!contactValue.trim()) return;
    setSubscribed(true);
    setTimeout(() => {
      // Auto-close after 2.5s
      setTimeout(onClose, 2000);
    }, 500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md font-sans">
      <div className="glass-card rounded-2xl border border-slate-800 max-w-md w-full p-6 shadow-2xl relative overflow-hidden">
        
        {/* Background Ambient Spotlight */}
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none"></div>

        <div className="flex justify-between items-center pb-4 border-b border-slate-800 mb-5">
          <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm">
            <Bell className="w-4 h-4" />
            <span>Subscribe to Threat Advisories</span>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {subscribed ? (
          <div className="text-center py-6 space-y-3">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/10">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold text-white">Subscription Confirmed!</h3>
            <p className="text-xs text-slate-300">
              You will receive automated broadcast advisories for <strong className="text-cyan-400">{destinationName}</strong> when risk levels equal or exceed <strong className="text-amber-400">{minSeverity}</strong> severity.
            </p>
            <div className="p-3 bg-slate-950 rounded-xl text-[11px] font-mono text-slate-400">
              Target Channel: {contactValue} ({channel.toUpperCase()})
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <p className="text-slate-300">
              Receive real-time email or SMS alert notifications for security escalations, weather warnings, and diplomatic travel advisories in <strong className="text-white">{destinationName}</strong>.
            </p>

            {/* Channel Selection */}
            <div>
              <label className="block text-slate-400 font-semibold mb-1.5">Notification Channel</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setChannel('email')}
                  className={`p-2.5 rounded-xl border flex items-center justify-center gap-2 font-bold transition-all ${
                    channel === 'email'
                      ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-400'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <Mail className="w-4 h-4" /> Email Broadcast
                </button>
                <button
                  type="button"
                  onClick={() => setChannel('sms')}
                  className={`p-2.5 rounded-xl border flex items-center justify-center gap-2 font-bold transition-all ${
                    channel === 'sms'
                      ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-400'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <Phone className="w-4 h-4" /> SMS Mobile
                </button>
              </div>
            </div>

            {/* Contact Input */}
            <div>
              <label className="block text-slate-400 font-semibold mb-1">
                {channel === 'email' ? 'Email Address' : 'Mobile Phone Number (+country code)'}
              </label>
              <input
                type={channel === 'email' ? 'email' : 'tel'}
                required
                value={contactValue}
                onChange={(e) => setContactValue(e.target.value)}
                placeholder={channel === 'email' ? 'traveler@example.com' : '+1 555-0199'}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-cyan-500"
              />
            </div>

            {/* Severity Threshold */}
            <div>
              <label className="block text-slate-400 font-semibold mb-1">Minimum Alert Threshold</label>
              <select
                value={minSeverity}
                onChange={(e) => setMinSeverity(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-cyan-500"
              >
                <option value="LOW">LOW (All Advisories)</option>
                <option value="MEDIUM">MEDIUM (Moderate & Critical Threats)</option>
                <option value="HIGH">HIGH (High Severity & Disasters Only)</option>
              </select>
            </div>

            <div className="pt-2 flex justify-end gap-2 border-t border-slate-800">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="glow-btn px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5"
              >
                <Bell className="w-4 h-4" /> Subscribe
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}
