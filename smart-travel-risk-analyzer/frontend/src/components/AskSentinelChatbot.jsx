import React, { useState, useRef, useEffect } from 'react';
import { Bot, MessageSquare, X, Send, Sparkles, Shield, AlertTriangle, CheckCircle2, ChevronRight, User, RefreshCw } from 'lucide-react';

const SUGGESTED_PROMPTS = [
  "🚨 Emergency SOS Protocol",
  "🚆 Safe Transit Guide",
  "Is night travel safe in Paris?",
  "Dubai medical insurance requirements?",
  "Tokyo public transit late-night safety?",
  "Monsoon travel precautions for India?"
];

const INITIAL_MESSAGES = [
  {
    id: 1,
    sender: 'bot',
    text: "Hello! I am **Sentinel AI**, your enterprise travel safety concierge & crisis copilot. How can I assist with your safety intelligence today?",
    timestamp: 'Just now'
  }
];

export default function AskSentinelChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const generateAIResponse = (userQuery) => {
    const q = userQuery.toLowerCase();

    if (q.includes('emergency') || q.includes('sos') || q.includes('crisis')) {
      return {
        text: "🚨 **EMERGENCY SOS CRISIS ACTION PROTOCOL**:\n\n1. **Immediate Safety**: Move to a well-lit, populated public area or secure indoor building.\n2. **Universal Emergency Dispatch**: Dial **112** (Global SOS) or local police emergency line immediately.\n3. **Embassy Hotline**: Contact your home country's diplomatic mission or consular emergency assistance desk.\n4. **Offline Emergency Vault**: Access stored passport digital copy, insurance card, and blood group details in the 'Offline Vault' tab.",
        recommendation: "Global SOS Emergency Hotline: Dial 112 / 911"
      };
    }

    if (q.includes('transit') || q.includes('train') || q.includes('bus') || q.includes('flight') || q.includes('taxi')) {
      return {
        text: "🚆 **SAFE TRANSIT & CORRIDOR ADVISORY**:\n\n• **Rail & Bullet Train**: Prefer high-speed rail corridors during daytime. Reserve seats in primary cars.\n• **Night Highway Buses**: Avoid overnight inter-city bus legs in high-risk zones. Upgrading to rail/air reduces transit risk by up to 25%.\n• **Ride-Hailing Safety**: Verify license plate & driver badge before entering vehicles. Share live GPS trip status with emergency contacts.",
        recommendation: "Use the 'Itinerary Planner' tab for 1-Click AI Route Optimization."
      };
    }

    if (q.includes('paris') || q.includes('montmartre')) {
      return {
        text: "🗼 **Paris & Montmartre Travel Safety Brief**:\n\n• **Overall Risk Level**: LOW (42/100).\n• **Night Travel**: Montmartre is vibrant but exercise heightened vigilance near Sacré-Cœur and Pigalle metro stations after dark due to pickpocketing.\n• **Action Protocol**: Keep wallets in front pockets, avoid street gambling games, and use registered G7 taxis for late-night transit.",
        recommendation: "Emergency Police: Dial 17 | SAMU Ambulance: Dial 15"
      };
    }

    if (q.includes('dubai') || q.includes('insurance') || q.includes('medical')) {
      return {
        text: "🇦🇪 **Dubai & UAE Medical Insurance Advisory**:\n\n• **Health Risk Level**: VERY LOW (18/100).\n• **Insurance Requirement**: Mandatory comprehensive travel health insurance covering COVID-19/Emergency Medical treatment.\n• **Weather Alert**: Extreme summer thermal heat advisories. Hydrate frequently and avoid unshaded desert excursions during midday.",
        recommendation: "Emergency Police: Dial 999 | Ambulance: Dial 998"
      };
    }

    if (q.includes('tokyo') || q.includes('japan')) {
      return {
        text: "🇯🇵 **Tokyo Safety & Public Transit Intelligence**:\n\n• **Overall Risk Level**: VERY LOW (15/100).\n• **Transit Safety**: Tokyo's train network (JR & Tokyo Metro) is among the safest in the world. Trains cease operations around 0:30 AM — pre-arrange ride-hailing if staying out late.\n• **Seismic Advisory**: Standard earthquake preparedness applies.",
        recommendation: "Emergency Police: Dial 110 | Ambulance/Fire: Dial 119"
      };
    }

    if (q.includes('india') || q.includes('monsoon') || q.includes('delhi') || q.includes('bengaluru')) {
      return {
        text: "🇮🇳 **India & Monsoon Safety Guidance**:\n\n• **Climate Alert**: Urban waterlogging and reduced visibility during active Monsoon months (June - September).\n• **Health Precautions**: Drink sealed bottled water only and consume hot, freshly prepared meals.\n• **Transit Protocol**: Use pre-booked trusted ride-hailing services (Ola/Uber) rather than unmetered street transport.",
        recommendation: "Emergency Police: Dial 112 / 100 | Medical Ambulance: Dial 108"
      };
    }

    if (q.includes('hi') || q.includes('hello') || q.includes('hey')) {
      return {
        text: "Greetings traveler! I am Sentinel AI. You can ask me about safety ratings for specific cities, night travel precautions, emergency SOS protocols, or travel advisories.",
        recommendation: "Type a city name or question to begin."
      };
    }

    // Default intelligent response
    return {
      text: `🛡️ **Sentinel Live Risk Intelligence Evaluation**:\n\nBased on real-time threat telemetry for your query on "${userQuery}":\n\n• **Baseline Recommendation**: Maintain standard situational awareness and verify local weather & diplomatic advisories.\n• **Personal Security**: Store digital copies of your passport and travel insurance offline.\n• **Emergency Readiness**: Note local emergency police and ambulance hotlines prior to departure.`,
      recommendation: "Check the 'Analyze Trip' tab for a full 6-vector risk score breakdown."
    };
  };

  const handleSend = (textToSend) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const aiReply = generateAIResponse(query);
      const botMsg = {
        id: Date.now() + 1,
        sender: 'bot',
        text: aiReply.text,
        recommendation: aiReply.recommendation,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 700);
  };

  return (
    <div className="font-sans">
      
      {/* FLOATING LAUNCHER BUTTON */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 p-3.5 rounded-2xl bg-slate-900 border border-cyan-500/40 text-cyan-400 shadow-2xl shadow-cyan-500/20 hover:scale-105 hover:bg-slate-800 transition-all flex items-center gap-3 group"
        >
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 group-hover:rotate-12 transition-transform">
              <Bot className="w-5 h-5" />
            </div>
            <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 border-2 border-slate-900 animate-pulse"></span>
          </div>
          <div className="text-left hidden sm:block">
            <span className="block text-xs font-extrabold text-white leading-tight">Ask Sentinel AI</span>
            <span className="text-[10px] text-cyan-400 font-semibold uppercase tracking-wider">Live Travel Concierge</span>
          </div>
        </button>
      )}

      {/* CHATBOT MODAL WINDOW */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-96 h-[530px] rounded-2xl bg-[#0B1120]/95 border border-slate-800 backdrop-blur-xl shadow-2xl flex flex-col overflow-hidden animate-fade-in">
          
          {/* Header Bar */}
          <div className="p-4 bg-slate-950/90 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs font-extrabold text-white flex items-center gap-1.5">
                  <span>Sentinel AI Assistant</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                </h3>
                <p className="text-[10px] text-slate-400 font-mono">Live Threat Telemetry Active</p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'bot' && (
                  <div className="w-7 h-7 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0 mt-0.5">
                    <Shield className="w-3.5 h-3.5" />
                  </div>
                )}

                <div className={`max-w-[82%] space-y-1.5 ${
                  msg.sender === 'user'
                    ? 'bg-cyan-500/20 text-cyan-100 border border-cyan-500/30 rounded-2xl rounded-tr-none p-3'
                    : 'bg-slate-900/90 text-slate-200 border border-slate-800 rounded-2xl rounded-tl-none p-3'
                }`}>
                  <div className="whitespace-pre-line leading-relaxed">
                    {msg.text}
                  </div>
                  {msg.recommendation && (
                    <div className="mt-2 p-2 rounded-lg bg-slate-950/80 border border-slate-800 text-[11px] font-mono text-cyan-400 flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3 shrink-0" />
                      <span>{msg.recommendation}</span>
                    </div>
                  )}
                  <span className="block text-[9px] text-slate-500 text-right font-mono pt-1">
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 text-slate-400 text-xs italic">
                <Bot className="w-4 h-4 text-cyan-400 animate-spin" />
                <span>Sentinel AI is analyzing threat feeds...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Quick Prompt Chips */}
          <div className="px-3 py-2 bg-slate-950/60 border-t border-slate-800/80 overflow-x-auto flex items-center gap-1.5 text-[10px]">
            {SUGGESTED_PROMPTS.map((prompt, i) => (
              <button
                key={i}
                onClick={() => handleSend(prompt)}
                className="whitespace-nowrap px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-slate-300 hover:text-cyan-400 transition-all shrink-0"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="p-3 bg-slate-950 border-t border-slate-800 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Sentinel about safety, night travel..."
              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="glow-btn p-2 rounded-xl text-xs font-bold disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}

    </div>
  );
}
