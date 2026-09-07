import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Shield, PhoneCall, Trash2, ExternalLink, WifiOff, FileText, Lock, Unlock, Key, Plus, CheckCircle2, ShieldCheck, Eye, EyeOff } from 'lucide-react';
import { getOfflineReports, deleteOfflineReport } from '../utils/offlineStorage';
import { encryptDocumentData, decryptDocumentData } from '../utils/cryptoVault';
import { saveEncryptedDocument, getAllEncryptedDocuments, deleteEncryptedDocument } from '../utils/indexedDbVault';

export default function OfflineVault() {
  const [activeTab, setActiveTab] = useState('briefs'); // 'briefs' | 'documents'
  const [reports, setReports] = useState([]);
  const [selectedReport, setSelectedReport] = useState(null);

  // Encrypted Vault State
  const [encryptedDocs, setEncryptedDocs] = useState([]);
  const [passphrase, setPassphrase] = useState('');
  const [showPassphrase, setShowPassphrase] = useState(false);
  const [decryptedContents, setDecryptedContents] = useState({}); // { docId: decryptedObj }
  
  // New Document Modal Form
  const [showAddDocModal, setShowAddDocModal] = useState(false);
  const [docTitle, setDocTitle] = useState('');
  const [docCategory, setDocCategory] = useState('passport'); // 'passport' | 'insurance' | 'contact'
  const [docSecretContent, setDocSecretContent] = useState('');
  const [encryptSuccess, setEncryptSuccess] = useState('');

  useEffect(() => {
    const loaded = getOfflineReports();
    setReports(loaded);
    if (loaded.length > 0) {
      setSelectedReport(loaded[0]);
    }
    loadEncryptedDocs();
  }, []);

  const loadEncryptedDocs = async () => {
    try {
      const docs = await getAllEncryptedDocuments();
      setEncryptedDocs(docs);
    } catch (err) {
      console.error('Failed to load IndexedDB documents:', err);
    }
  };

  const handleDeleteReport = (id, e) => {
    e.stopPropagation();
    deleteOfflineReport(id);
    const updated = getOfflineReports();
    setReports(updated);
    if (selectedReport && String(selectedReport.id) === String(id)) {
      setSelectedReport(updated.length > 0 ? updated[0] : null);
    }
  };

  const handleCreateEncryptedDoc = async (e) => {
    e.preventDefault();
    if (!docTitle || !docSecretContent || !passphrase) {
      alert('Please provide Document Title, Secret Content, and Encryption Master Passphrase.');
      return;
    }

    try {
      const docPayload = {
        title: docTitle,
        category: docCategory,
        content: docSecretContent,
        createdAt: new Date().toISOString()
      };

      const encrypted = await encryptDocumentData(docPayload, passphrase);
      const record = {
        id: `enc_doc_${Date.now()}`,
        title: docTitle,
        category: docCategory,
        ...encrypted
      };

      await saveEncryptedDocument(record);
      await loadEncryptedDocs();

      setDocTitle('');
      setDocSecretContent('');
      setShowAddDocModal(false);
      setEncryptSuccess('Document encrypted with AES-256 & saved to IndexedDB!');
      setTimeout(() => setEncryptSuccess(''), 4000);
    } catch (err) {
      console.error('Encryption failure:', err);
      alert('Failed to encrypt document: ' + err.message);
    }
  };

  const handleDecryptDoc = async (docRecord) => {
    if (!passphrase) {
      alert('Please enter your Master Encryption Passphrase to decrypt this document.');
      return;
    }

    try {
      const decrypted = await decryptDocumentData(docRecord, passphrase);
      setDecryptedContents(prev => ({
        ...prev,
        [docRecord.id]: decrypted
      }));
    } catch (err) {
      alert('Decryption failed! Invalid Master Passphrase or corrupted cipher.');
    }
  };

  const handleDeleteEncryptedDoc = async (id, e) => {
    e.stopPropagation();
    await deleteEncryptedDocument(id);
    await loadEncryptedDocs();
    setDecryptedContents(prev => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  };

  const getRiskBadge = (level) => {
    switch (level) {
      case 'VERY LOW':
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">VERY LOW RISK</span>;
      case 'LOW':
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">LOW RISK</span>;
      case 'MEDIUM':
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-500/10 text-amber-400 border border-amber-500/30">MEDIUM RISK</span>;
      default:
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-500/10 text-rose-400 border border-rose-500/30">{level} RISK</span>;
    }
  };

  return (
    <div className="min-h-screen bg-[#070A11] text-slate-100 py-12 px-4 md:px-8 max-w-7xl mx-auto relative font-sans">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-2">
            <WifiOff className="w-3.5 h-3.5" />
            <span>Offline Security Storage Vault</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Offline Risk Briefs & AES-256 Encrypted Vault</h1>
          <p className="text-xs text-slate-400 mt-1">Access saved travel briefs & client-side encrypted emergency documents (Passports, Insurance) without an internet connection.</p>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs shrink-0">
          <button
            onClick={() => setActiveTab('briefs')}
            className={`px-4 py-2 rounded-lg font-bold transition-all flex items-center gap-2 ${
              activeTab === 'briefs' ? 'bg-cyan-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Offline Briefs ({reports.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('documents')}
            className={`px-4 py-2 rounded-lg font-bold transition-all flex items-center gap-2 ${
              activeTab === 'documents' ? 'bg-emerald-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Lock className="w-4 h-4" />
            <span>Encrypted Vault ({encryptedDocs.length})</span>
          </button>
        </div>
      </div>

      {/* Success Notification Banner */}
      {encryptSuccess && (
        <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center gap-2">
          <ShieldCheck className="w-4 h-4" />
          <span>{encryptSuccess}</span>
        </div>
      )}

      {/* TAB 1: OFFLINE TRAVEL BRIEFS */}
      {activeTab === 'briefs' && (
        <>
          {reports.length === 0 ? (
            <div className="glass-card rounded-2xl p-12 text-center border border-slate-800 space-y-4 max-w-md mx-auto my-12">
              <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500 mx-auto">
                <FileText className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-white">No Offline Briefs Saved</h3>
              <p className="text-xs text-slate-400">
                Generate a trip risk assessment and click <strong className="text-cyan-400">"Save Brief Offline"</strong> to store emergency hotlines & packing lists locally.
              </p>
              <Link to="/analyze" className="glow-btn inline-block px-5 py-2.5 rounded-xl text-xs font-bold">
                Analyze Trip & Save Offline
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Column: List of Saved Reports */}
              <div className="lg:col-span-4 space-y-3">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Saved Emergency Briefs</h3>
                
                {reports.map((r) => {
                  const isSelected = selectedReport && String(selectedReport.id) === String(r.id);
                  return (
                    <div
                      key={r.id}
                      onClick={() => setSelectedReport(r)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between group ${
                        isSelected
                          ? 'bg-cyan-500/15 border-cyan-500/40 text-white shadow-lg shadow-cyan-500/10'
                          : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:bg-slate-800/80'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="font-bold text-sm text-white flex items-center gap-2">
                          <span>{r.destination}, {r.country}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[10px] text-slate-400 font-mono">
                          <span>Score: <strong className="text-cyan-400">{r.overallScore}/100</strong></span>
                          <span>•</span>
                          <span>Saved: {new Date(r.savedAt).toLocaleDateString()}</span>
                        </div>
                        <div>{getRiskBadge(r.riskLevel)}</div>
                      </div>

                      <button
                        onClick={(e) => handleDeleteReport(r.id, e)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                        title="Remove from Offline Vault"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Right Column: Active Selected Offline Brief Viewer */}
              {selectedReport && (
                <div className="lg:col-span-8 space-y-6">
                  <div className="glass-card rounded-2xl p-6 sm:p-8 border border-slate-800 space-y-6">
                    
                    {/* Brief Title Bar */}
                    <div className="flex items-start justify-between border-b border-slate-800 pb-4">
                      <div>
                        <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider block">OFFLINE EMERGENCY BRIEF AVAILABLE</span>
                        <h2 className="text-2xl font-extrabold text-white">{selectedReport.destination}, {selectedReport.country}</h2>
                      </div>
                      <Link
                        to={`/analysis/${selectedReport.id}`}
                        className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-cyan-400 text-xs font-bold inline-flex items-center gap-1.5"
                      >
                        <span>Full Live Analysis</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>
                    </div>

                    {/* Emergency Hotlines Quick Dial Cards */}
                    <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
                      <div className="flex items-center gap-2 text-rose-400 text-xs font-bold uppercase tracking-wider">
                        <PhoneCall className="w-4 h-4" />
                        <span>Local Offline Emergency Hotlines</span>
                      </div>

                      <div className="grid grid-cols-3 gap-3 text-center">
                        <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                          <div className="font-mono font-black text-rose-400 text-xl">{selectedReport.emergencyPolice || '100'}</div>
                          <div className="text-[10px] text-slate-400 font-bold uppercase mt-1">Police</div>
                        </div>
                        <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                          <div className="font-mono font-black text-rose-400 text-xl">{selectedReport.emergencyAmbulance || '108'}</div>
                          <div className="text-[10px] text-slate-400 font-bold uppercase mt-1">Ambulance</div>
                        </div>
                        <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                          <div className="font-mono font-black text-rose-400 text-xl">{selectedReport.emergencyFire || '101'}</div>
                          <div className="text-[10px] text-slate-400 font-bold uppercase mt-1">Fire</div>
                        </div>
                      </div>
                    </div>

                    {/* Vector Scores Matrix */}
                    <div className="space-y-2 text-xs">
                      <span className="font-bold text-slate-400 uppercase tracking-wider block">Risk Vector Breakdown</span>
                      <div className="grid grid-cols-3 gap-2 font-mono">
                        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-center">
                          <span className="text-[10px] text-slate-500 block">SECURITY</span>
                          <span className="text-rose-400 font-extrabold text-base">{selectedReport.security}/100</span>
                        </div>
                        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-center">
                          <span className="text-[10px] text-slate-500 block">CRIME</span>
                          <span className="text-amber-400 font-extrabold text-base">{selectedReport.crime}/100</span>
                        </div>
                        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-center">
                          <span className="text-[10px] text-slate-500 block">WEATHER</span>
                          <span className="text-emerald-400 font-extrabold text-base">{selectedReport.weather}/100</span>
                        </div>
                      </div>
                    </div>

                    {/* Recommendations */}
                    <div className="space-y-2 text-xs">
                      <span className="font-bold text-slate-400 uppercase tracking-wider block">Offline Safety Guidance</span>
                      <div className="space-y-2">
                        {(selectedReport.recommendations || []).map((rec, i) => (
                          <div key={i} className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                            <span>{rec}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>
              )}

            </div>
          )}
        </>
      )}

      {/* TAB 2: AES-256 ENCRYPTED DOCUMENT VAULT */}
      {activeTab === 'documents' && (
        <div className="space-y-8">
          
          {/* Master Passphrase Bar */}
          <div className="glass-card p-6 rounded-2xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                <Key className="w-4 h-4" />
                <span>AES-256 Client-Side Encryption Key</span>
              </div>
              <p className="text-xs text-slate-400">Enter your master passphrase to unlock & decrypt documents stored in local IndexedDB.</p>
            </div>

            <div className="flex items-center gap-2 w-full md:w-auto">
              <div className="relative flex-1 md:w-64">
                <input
                  type={showPassphrase ? 'text' : 'password'}
                  placeholder="Master Passphrase"
                  value={passphrase}
                  onChange={(e) => setPassphrase(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 pr-9"
                />
                <button
                  type="button"
                  onClick={() => setShowPassphrase(!showPassphrase)}
                  className="absolute right-2.5 top-2.5 text-slate-500 hover:text-slate-300"
                >
                  {showPassphrase ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              <button
                onClick={() => setShowAddDocModal(true)}
                className="glow-btn px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>Add Document</span>
              </button>
            </div>
          </div>

          {/* Encrypted Documents Grid */}
          {encryptedDocs.length === 0 ? (
            <div className="glass-card rounded-2xl p-12 text-center border border-slate-800 space-y-4 max-w-md mx-auto">
              <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-emerald-400 mx-auto">
                <Lock className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-white">Encrypted Vault Empty</h3>
              <p className="text-xs text-slate-400">
                Store sensitive emergency documents (Passport scans, Travel Insurance Policy numbers, Embassy contacts) with client-side AES-256 encryption.
              </p>
              <button
                onClick={() => setShowAddDocModal(true)}
                className="glow-btn inline-block px-5 py-2.5 rounded-xl text-xs font-bold"
              >
                Encrypt & Save Document
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {encryptedDocs.map((doc) => {
                const decrypted = decryptedContents[doc.id];
                return (
                  <div key={doc.id} className="glass-card rounded-2xl p-6 border border-slate-800 flex flex-col justify-between space-y-4 relative">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                          {decrypted ? <Unlock className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
                        </div>
                        <div>
                          <h4 className="font-bold text-sm text-white">{doc.title}</h4>
                          <span className="text-[10px] text-slate-400 font-mono uppercase">{doc.category} • AES-256</span>
                        </div>
                      </div>

                      <button
                        onClick={(e) => handleDeleteEncryptedDoc(doc.id, e)}
                        className="text-slate-500 hover:text-rose-400 p-1.5 rounded-lg hover:bg-rose-500/10 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Decrypted Payload or Lock State */}
                    {decrypted ? (
                      <div className="bg-slate-950 p-4 rounded-xl border border-emerald-500/30 text-xs font-mono space-y-2">
                        <div className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>DECRYPTED PAYLOAD</span>
                        </div>
                        <p className="text-slate-200 whitespace-pre-wrap break-all">{decrypted.content}</p>
                      </div>
                    ) : (
                      <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-xs font-mono space-y-1">
                        <div className="text-[10px] text-slate-500">CIPHER: {doc.cipherText.substring(0, 32)}...</div>
                        <div className="text-[10px] text-slate-600">IV: {doc.iv}</div>
                      </div>
                    )}

                    <button
                      onClick={() => handleDecryptDoc(doc)}
                      className={`w-full py-2 rounded-xl text-xs font-bold transition-all ${
                        decrypted
                          ? 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
                          : 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/30'
                      }`}
                    >
                      {decrypted ? 'Hide Decrypted Content' : 'Decrypt Document (AES-256)'}
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {/* Modal Form for Adding Encrypted Document */}
          {showAddDocModal && (
            <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="glass-card rounded-2xl p-6 md:p-8 max-w-lg w-full border border-slate-800 space-y-6">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                    <Lock className="w-4 h-4" />
                    <span>AES-256 Encrypted Document Creator</span>
                  </div>
                  <button onClick={() => setShowAddDocModal(false)} className="text-slate-400 hover:text-white text-xs">✕</button>
                </div>

                <form onSubmit={handleCreateEncryptedDoc} className="space-y-4 text-xs">
                  <div>
                    <label className="block text-slate-300 font-bold mb-1">Document Title</label>
                    <input
                      type="text"
                      placeholder="e.g. Passport Scan ID & Emergency Insurance"
                      value={docTitle}
                      onChange={(e) => setDocTitle(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-emerald-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-bold mb-1">Document Category</label>
                    <select
                      value={docCategory}
                      onChange={(e) => setDocCategory(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-emerald-500"
                    >
                      <option value="passport">Passport & Legal ID</option>
                      <option value="insurance">Travel Insurance Policy</option>
                      <option value="contact">Emergency Embassy Contact</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-300 font-bold mb-1">Secret Document Content / Text Payload</label>
                    <textarea
                      rows={4}
                      placeholder="Paste passport numbers, policy details, or emergency instructions here..."
                      value={docSecretContent}
                      onChange={(e) => setDocSecretContent(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-emerald-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-bold mb-1">Master Passphrase (Encryption Key)</label>
                    <input
                      type="password"
                      placeholder="Master Passphrase for PBKDF2 AES Key Derivation"
                      value={passphrase}
                      onChange={(e) => setPassphrase(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-emerald-500"
                      required
                    />
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                    <button
                      type="button"
                      onClick={() => setShowAddDocModal(false)}
                      className="px-4 py-2 rounded-xl bg-slate-900 text-slate-400 hover:text-white font-bold"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="glow-btn px-5 py-2 rounded-xl text-slate-950 font-bold"
                    >
                      Encrypt & Save (IndexedDB)
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
}
