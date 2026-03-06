import React, { useState } from 'react';
import { generateLawsuitDraft } from '../services/geminiService';
import { FileText, Send, AlertTriangle, CheckCircle, Loader2 } from 'lucide-react';

const LawsuitGenerator: React.FC = () => {
  const [plaintiff, setPlaintiff] = useState('');
  const [defendant, setDefendant] = useState('');
  const [jurisdiction, setJurisdiction] = useState('International Court of Arbitration');
  const [claim, setClaim] = useState('');
  const [draft, setDraft] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!plaintiff || !defendant || !claim) {
      setError("All fields are required to initiate legal protocol.");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const result = await generateLawsuitDraft(plaintiff, defendant, jurisdiction, claim);
      setDraft(result);
    } catch (err) {
      setError("System Failure: Unable to connect to Legal Core.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
      {/* Input Panel */}
      <div className="bg-law-card border border-slate-700 rounded-lg p-6 shadow-xl flex flex-col gap-4">
        <div className="flex items-center gap-2 mb-4">
          <FileText className="text-law-accent w-6 h-6" />
          <h2 className="text-xl font-bold text-white uppercase tracking-wider">Case Initialization</h2>
        </div>

        <div>
          <label className="block text-xs font-mono text-law-secondary mb-1">PLAINTIFF IDENTITY</label>
          <input 
            type="text" 
            value={plaintiff}
            onChange={(e) => setPlaintiff(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white focus:border-law-accent focus:outline-none transition-colors"
            placeholder="e.g. Quantum Industries Ltd."
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-law-secondary mb-1">DEFENDANT IDENTITY</label>
          <input 
            type="text" 
            value={defendant}
            onChange={(e) => setDefendant(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white focus:border-law-accent focus:outline-none transition-colors"
            placeholder="e.g. Global Tech Corp."
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-law-secondary mb-1">JURISDICTION</label>
          <select 
            value={jurisdiction}
            onChange={(e) => setJurisdiction(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white focus:border-law-accent focus:outline-none transition-colors"
          >
            <option>International Court of Arbitration</option>
            <option>United States District Court (SDNY)</option>
            <option>High Court of Justice (UK)</option>
            <option>European Court of Justice</option>
            <option>Singapore International Commercial Court</option>
            <option>Mars Colony Legal Outpost 1</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-mono text-law-secondary mb-1">CAUSE OF ACTION / CLAIM DETAILS</label>
          <textarea 
            value={claim}
            onChange={(e) => setClaim(e.target.value)}
            rows={5}
            className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white focus:border-law-accent focus:outline-none transition-colors"
            placeholder="Describe the breach of contract, damages, or infringement..."
          />
        </div>

        {error && (
          <div className="bg-red-900/20 border border-red-500/50 p-3 rounded flex items-center gap-2 text-red-200 text-sm">
            <AlertTriangle className="w-4 h-4" />
            {error}
          </div>
        )}

        <button 
          onClick={handleGenerate}
          disabled={loading}
          className="mt-auto flex items-center justify-center gap-2 bg-law-accent hover:bg-cyan-400 text-law-dark font-bold py-3 rounded transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? <Loader2 className="animate-spin" /> : <Send className="w-5 h-5" />}
          {loading ? 'PROCESSING PRECEDENTS...' : 'INITIATE LAWSUIT PROTOCOL'}
        </button>
      </div>

      {/* Output Panel */}
      <div className="bg-slate-900 border border-slate-700 rounded-lg p-6 shadow-xl relative overflow-hidden flex flex-col">
        <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-2">
          <div className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${draft ? 'bg-green-500' : 'bg-slate-600'}`}></div>
            <h2 className="text-xl font-bold text-white uppercase tracking-wider">Document Preview</h2>
          </div>
          {draft && <CheckCircle className="text-green-500 w-5 h-5" />}
        </div>

        <div className="flex-1 overflow-y-auto pr-2 font-mono text-sm leading-relaxed text-slate-300">
          {loading ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-500 gap-4">
              <div className="w-16 h-16 border-4 border-law-accent border-t-transparent rounded-full animate-spin"></div>
              <p className="animate-pulse">Accessing Global Precedents Database...</p>
            </div>
          ) : draft ? (
            <div className="whitespace-pre-wrap">{draft}</div>
          ) : (
            <div className="flex items-center justify-center h-full text-slate-600 italic">
              Awaiting Input Parameters for Draft Generation...
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LawsuitGenerator;