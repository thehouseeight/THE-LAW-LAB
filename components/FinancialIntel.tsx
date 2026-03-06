import React, { useState } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell, Legend } from 'recharts';
import { analyzeFinancialRisk } from '../services/geminiService';
import { Loader2, ShieldAlert, Globe, Landmark } from 'lucide-react';

const complianceData = [
  { name: 'GDPR', score: 92 },
  { name: 'PSD2', score: 85 },
  { name: 'AML/CFT', score: 78 },
  { name: 'FATCA', score: 88 },
  { name: 'Basel III', score: 95 },
];

const sectorRiskData = [
  { name: 'Virtual Casinos', value: 45, color: '#ef4444' }, // Red
  { name: 'Offshore Banks', value: 30, color: '#f59e0b' }, // Amber
  { name: 'DeFi Platforms', value: 15, color: '#3b82f6' }, // Blue
  { name: 'Trad. Banking', value: 10, color: '#10b981' }, // Green
];

const FinancialIntel: React.FC = () => {
  const [scenario, setScenario] = useState('');
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = async () => {
    if (!scenario) return;
    setIsAnalyzing(true);
    try {
      const result = await analyzeFinancialRisk(scenario);
      setAnalysis(result);
    } catch (e) {
      console.error(e);
      setAnalysis("Error retrieving financial intelligence.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Metric Card 1 */}
        <div className="bg-law-card border border-slate-700 p-4 rounded-lg">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-law-secondary text-sm font-mono">GLOBAL RISK INDEX</p>
              <h3 className="text-3xl font-bold text-white mt-1">High</h3>
            </div>
            <div className="bg-red-500/20 p-2 rounded text-red-400">
              <ShieldAlert size={24} />
            </div>
          </div>
          <div className="mt-4 text-xs text-slate-400">
            Driven by virtual assets & cross-border volatility.
          </div>
        </div>

        {/* Metric Card 2 */}
        <div className="bg-law-card border border-slate-700 p-4 rounded-lg">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-law-secondary text-sm font-mono">ACTIVE JURISDICTIONS</p>
              <h3 className="text-3xl font-bold text-white mt-1">142</h3>
            </div>
            <div className="bg-law-accent/20 p-2 rounded text-law-accent">
              <Globe size={24} />
            </div>
          </div>
          <div className="mt-4 text-xs text-slate-400">
            Monitoring OFCs and Major Financial Hubs.
          </div>
        </div>

        {/* Metric Card 3 */}
        <div className="bg-law-card border border-slate-700 p-4 rounded-lg">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-law-secondary text-sm font-mono">OPEN BANKING APIS</p>
              <h3 className="text-3xl font-bold text-white mt-1">98.4%</h3>
            </div>
            <div className="bg-purple-500/20 p-2 rounded text-purple-400">
              <Landmark size={24} />
            </div>
          </div>
          <div className="mt-4 text-xs text-slate-400">
            Uptime for PSD2 compliant interfaces.
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Compliance Scores */}
        <div className="bg-law-card border border-slate-700 p-6 rounded-lg shadow-lg">
          <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">Regulatory Adherence Metrics</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={complianceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" stroke="#94a3b8" tick={{fontSize: 12}} />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#475569', color: '#fff' }}
                  cursor={{fill: '#334155'}}
                />
                <Bar dataKey="score" fill="#38bdf8" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Sector Risk Distribution */}
        <div className="bg-law-card border border-slate-700 p-6 rounded-lg shadow-lg">
          <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">Sector Risk Allocation</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sectorRiskData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {sectorRiskData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#475569', color: '#fff' }} />
                <Legend iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* AI Risk Analyzer */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-lg">
         <h3 className="text-lg font-bold text-law-accent mb-4 uppercase tracking-wider flex items-center gap-2">
            <ShieldAlert className="w-5 h-5" />
            Ninja AI Risk Assessment
         </h3>
         <div className="flex flex-col md:flex-row gap-4">
            <textarea
                value={scenario}
                onChange={(e) => setScenario(e.target.value)}
                placeholder="Paste financial scenario here (e.g., 'A Cayman Islands entity transferring crypto assets to a Maltese virtual casino via an unregulated intermediary...')"
                className="flex-1 bg-black/30 border border-slate-700 rounded p-4 text-white focus:border-law-accent focus:outline-none min-h-[120px]"
            />
            <button 
                onClick={handleAnalyze}
                disabled={isAnalyzing || !scenario}
                className="md:w-48 bg-law-accent/10 border border-law-accent/50 text-law-accent hover:bg-law-accent hover:text-law-dark font-bold rounded p-4 transition-all disabled:opacity-50 flex items-center justify-center"
            >
                {isAnalyzing ? <Loader2 className="animate-spin w-6 h-6" /> : "RUN ANALYSIS"}
            </button>
         </div>
         {analysis && (
            <div className="mt-6 p-4 bg-slate-800/50 border-l-4 border-law-accent rounded animate-in fade-in slide-in-from-bottom-2">
                <h4 className="text-sm font-mono text-law-secondary mb-2">ANALYSIS OUTPUT</h4>
                <div className="text-slate-200 whitespace-pre-wrap leading-relaxed text-sm">
                    {analysis}
                </div>
            </div>
         )}
      </div>
    </div>
  );
};

export default FinancialIntel;