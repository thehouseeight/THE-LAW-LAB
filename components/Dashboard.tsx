import React from 'react';
import { ViewState } from '../types';
import { Scale, Gavel, Globe, Activity, ShieldCheck, Zap } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface DashboardProps {
  onChangeView: (view: ViewState) => void;
}

const activityData = [
  { time: '08:00', cases: 12 },
  { time: '10:00', cases: 35 },
  { time: '12:00', cases: 88 },
  { time: '14:00', cases: 65 },
  { time: '16:00', cases: 92 },
  { time: '18:00', cases: 45 },
];

const Dashboard: React.FC<DashboardProps> = ({ onChangeView }) => {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 border border-slate-700 p-8 shadow-2xl">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Scale size={200} className="text-white" />
        </div>
        <div className="relative z-10">
          <h1 className="text-4xl font-bold text-white mb-2">Welcome to THE LAW LAB</h1>
          <p className="text-law-secondary text-lg max-w-2xl">
            The Quantum Law Institute's advanced interface for AI-driven legal processes. 
            Initiate Ninja AI Lawyers for multidisciplinary analysis and automated filing.
          </p>
          <div className="flex flex-wrap gap-4 mt-8">
             <button 
                onClick={() => onChangeView(ViewState.LAWSUIT_GENERATOR)}
                className="flex items-center gap-2 bg-law-accent text-law-dark px-6 py-3 rounded font-bold hover:bg-cyan-400 transition-colors"
             >
                <Gavel size={20} /> START NEW CASE
             </button>
             <button 
                onClick={() => onChangeView(ViewState.NINJA_CHAT)}
                className="flex items-center gap-2 bg-slate-700 text-white border border-slate-600 px-6 py-3 rounded font-bold hover:bg-slate-600 transition-colors"
             >
                <Zap size={20} /> AI CONSULTATION
             </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: Scale, label: "Active Lawsuits", val: "1,284", color: "text-blue-400", sub: "+12% this week" },
          { icon: ShieldCheck, label: "Compliance Rate", val: "99.8%", color: "text-green-400", sub: "Global Standards" },
          { icon: Globe, label: "Jurisdictions", val: "194", color: "text-purple-400", sub: "Cross-border active" },
          { icon: Activity, label: "AI Accuracy", val: "98.2%", color: "text-law-accent", sub: "Legal Predictions" }
        ].map((stat, i) => (
          <div key={i} className="bg-law-card border border-slate-700 p-6 rounded-lg hover:border-law-accent/50 transition-colors cursor-default group">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-lg bg-slate-800 group-hover:bg-slate-700 transition-colors ${stat.color}`}>
                <stat.icon size={24} />
              </div>
              <span className="text-xs font-mono text-law-secondary bg-slate-900 px-2 py-1 rounded">LIVE</span>
            </div>
            <h3 className="text-3xl font-bold text-white mb-1">{stat.val}</h3>
            <p className="text-sm text-slate-400">{stat.label}</p>
            <p className="text-xs text-law-secondary mt-2">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Analytics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         {/* Main Chart */}
         <div className="lg:col-span-2 bg-law-card border border-slate-700 p-6 rounded-lg">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-white font-bold uppercase tracking-wider">Case Processing Volume</h3>
                <select className="bg-slate-900 border border-slate-700 text-xs text-white p-1 rounded">
                    <option>Last 24 Hours</option>
                    <option>Last 7 Days</option>
                </select>
            </div>
            <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={activityData}>
                        <defs>
                            <linearGradient id="colorCases" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#38bdf8" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                        <XAxis dataKey="time" stroke="#64748b" tick={{fontSize: 12}} />
                        <YAxis stroke="#64748b" tick={{fontSize: 12}} />
                        <Tooltip 
                            contentStyle={{ backgroundColor: '#1e293b', borderColor: '#475569', color: '#fff' }}
                            itemStyle={{ color: '#38bdf8' }}
                        />
                        <Area type="monotone" dataKey="cases" stroke="#38bdf8" fillOpacity={1} fill="url(#colorCases)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
         </div>

         {/* Quick Actions / News */}
         <div className="bg-law-card border border-slate-700 p-6 rounded-lg flex flex-col">
            <h3 className="text-white font-bold uppercase tracking-wider mb-4">Legal Intelligence Feed</h3>
            <div className="flex-1 space-y-4 overflow-y-auto pr-2 max-h-[250px] custom-scrollbar">
                {[
                    { title: "New AML Regulations in EU", time: "2m ago", level: "Critical" },
                    { title: "Offshore Account Freeze: Cayman", time: "14m ago", level: "High" },
                    { title: "Space Law Amendment Ratified", time: "1h ago", level: "Medium" },
                    { title: "Virtual Casino Licensure Update", time: "3h ago", level: "Low" },
                ].map((news, i) => (
                    <div key={i} className="bg-slate-900/50 p-3 rounded border-l-2 border-law-accent">
                        <div className="flex justify-between items-center mb-1">
                            <span className="text-[10px] text-law-secondary font-mono">{news.time}</span>
                            <span className={`text-[10px] px-1.5 py-0.5 rounded ${
                                news.level === 'Critical' ? 'bg-red-500/20 text-red-400' : 
                                news.level === 'High' ? 'bg-orange-500/20 text-orange-400' : 'bg-blue-500/20 text-blue-400'
                            }`}>{news.level}</span>
                        </div>
                        <h4 className="text-sm text-slate-200">{news.title}</h4>
                    </div>
                ))}
            </div>
            <button 
                onClick={() => onChangeView(ViewState.FINANCIAL_INTEL)}
                className="mt-4 w-full bg-slate-800 hover:bg-slate-700 text-law-accent text-sm py-2 rounded transition-colors border border-slate-700"
            >
                VIEW FULL REPORT
            </button>
         </div>
      </div>
    </div>
  );
};

export default Dashboard;