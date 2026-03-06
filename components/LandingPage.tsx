import React from 'react';
import { ArrowRight, Brain, Zap, BarChart, Shield, Search, CheckCircle } from 'lucide-react';

interface LandingPageProps {
  onEnter: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onEnter }) => {
  return (
    <div className="min-h-screen bg-law-dark text-slate-200 font-sans selection:bg-law-accent/30 overflow-y-auto">
        {/* Hero Section */}
        <div className="relative overflow-hidden border-b border-slate-800">
             {/* Background effects */}
             <div className="absolute -top-40 -right-40 w-96 h-96 bg-law-accent/10 rounded-full blur-3xl pointer-events-none"></div>
             <div className="absolute top-20 -left-20 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

             <div className="max-w-7xl mx-auto px-6 pt-24 pb-16 relative z-10 text-center">
                 <div className="inline-block mb-6 px-3 py-1 rounded-full border border-law-accent/30 bg-law-accent/10 text-law-accent text-xs font-mono tracking-widest animate-pulse">
                    QUANTUM LAW INSTITUTE
                 </div>
                 <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
                    THE LAW LAB <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-law-accent to-blue-500">
                        FUTURE LEGAL SYSTEMS
                    </span>
                 </h1>
                 <p className="text-xl text-slate-400 max-w-3xl mx-auto mb-10 leading-relaxed">
                    Legal research and productivity in the modern landscape are intertwining with AI. 
                    Welcome to the premier platform for automated litigation and compliance.
                 </p>
                 
                 <button 
                    onClick={onEnter}
                    className="group relative px-8 py-4 bg-law-accent text-law-dark font-bold text-lg rounded-lg hover:bg-cyan-400 transition-all shadow-[0_0_20px_rgba(56,189,248,0.3)] hover:shadow-[0_0_40px_rgba(56,189,248,0.5)] flex items-center gap-3 mx-auto"
                 >
                    ENTER SYSTEM
                    <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                 </button>
             </div>
        </div>

        {/* Research & Intelligence Grid */}
        <div className="max-w-7xl mx-auto px-6 py-16 pb-24">
            <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-white mb-4">Strategic Intelligence Briefing</h2>
                <p className="text-slate-400 max-w-2xl mx-auto">
                    Executive summary of productivity shifts, AI adoption, and workflow optimization for the 2025-2026 legal calendar.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                
                {/* AI Research */}
                <div className="bg-law-card border border-slate-700 p-8 rounded-xl hover:border-law-accent/50 transition-colors group">
                    <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                        <Brain size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-4">AI-Driven Research</h3>
                    <p className="text-slate-400 text-sm mb-4 leading-relaxed">
                        Attorneys now sift through data using natural language processing (NLP) rather than keywords.
                    </p>
                    <ul className="space-y-3 text-slate-300 text-sm">
                        <li className="flex items-start gap-2">
                            <CheckCircle size={16} className="text-law-accent mt-0.5 shrink-0" />
                            <span><strong>Analysis:</strong> Tools like CoCounsel & Westlaw summarize massive legal datasets.</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <CheckCircle size={16} className="text-law-accent mt-0.5 shrink-0" />
                            <span><strong>Prediction:</strong> Advanced analytics forecast case outcomes and judge behavior.</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <CheckCircle size={16} className="text-law-accent mt-0.5 shrink-0" />
                            <span><strong>Sourcing:</strong> Custom relevance algorithms via Fastcase & Google Scholar.</span>
                        </li>
                    </ul>
                </div>

                {/* Workflow Optimization */}
                <div className="bg-law-card border border-slate-700 p-8 rounded-xl hover:border-law-accent/50 transition-colors group">
                    <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition-transform">
                        <Zap size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-4">Workflow & Productivity</h3>
                    <p className="text-slate-400 text-sm mb-4 leading-relaxed">
                        Firms are reducing administrative burdens to increase billable hours through automation.
                    </p>
                    <ul className="space-y-3 text-slate-300 text-sm">
                        <li className="flex items-start gap-2">
                            <CheckCircle size={16} className="text-purple-400 mt-0.5 shrink-0" />
                            <span><strong>Automation:</strong> Routine contract review, e-discovery, and evidence analysis.</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <CheckCircle size={16} className="text-purple-400 mt-0.5 shrink-0" />
                            <span><strong>Deep Work:</strong> 25-minute focus timers and batched task delegation.</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <CheckCircle size={16} className="text-purple-400 mt-0.5 shrink-0" />
                            <span><strong>Drafting:</strong> Document automation tools for generating legal templates.</span>
                        </li>
                    </ul>
                </div>

                {/* Metrics & Tools */}
                <div className="bg-law-card border border-slate-700 p-8 rounded-xl hover:border-law-accent/50 transition-colors group">
                    <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center text-green-400 mb-6 group-hover:scale-110 transition-transform">
                        <BarChart size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-4">Metrics & Top Tools</h3>
                    <div className="space-y-4 text-sm">
                        <div className="bg-slate-900/50 p-3 rounded border-l-2 border-green-500">
                            <strong className="text-white block mb-1">Key Metrics</strong>
                            <span className="text-slate-400">Billable hours tracking, cases per lawyer, and time-to-value task auditing.</span>
                        </div>
                        <div>
                            <strong className="text-slate-200 block mb-2">2025-2026 Toolkit:</strong>
                            <div className="flex flex-wrap gap-2">
                                {['CoCounsel', 'Spellbook', 'Lexis+ AI', 'Clio', 'LawPay Pro', 'Westlaw'].map(tool => (
                                    <span key={tool} className="px-2 py-1 bg-slate-800 border border-slate-600 rounded text-xs text-slate-300 hover:text-white hover:border-law-accent transition-colors">
                                        {tool}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Strategic Advice Banner */}
                <div className="col-span-1 md:col-span-2 lg:col-span-3 mt-4">
                    <div className="bg-gradient-to-r from-slate-800 to-slate-900 border border-slate-700 p-8 rounded-xl relative overflow-hidden">
                        <div className="absolute right-0 top-0 h-full w-1/3 bg-law-accent/5 skew-x-12"></div>
                        <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start">
                            <div className="flex-1">
                                <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
                                    <Shield className="text-law-accent" />
                                    Strategic Implementation Advice
                                </h3>
                                <p className="text-slate-400 mb-6 text-lg">
                                    71% of top UK firms use legal tech to boost productivity. To remain competitive:
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="bg-law-dark/80 p-4 rounded border-t-2 border-law-accent">
                                        <strong className="text-white block mb-1">Embrace Technology</strong>
                                        <span className="text-sm text-slate-500">Adoption is rapidly increasing. Don't fall behind.</span>
                                    </div>
                                    <div className="bg-law-dark/80 p-4 rounded border-t-2 border-blue-500">
                                        <strong className="text-white block mb-1">Prioritize Focus</strong>
                                        <span className="text-sm text-slate-500">Set interruption-free time blocks for high-value tasks.</span>
                                    </div>
                                    <div className="bg-law-dark/80 p-4 rounded border-t-2 border-purple-500">
                                        <strong className="text-white block mb-1">Outsource Non-Core</strong>
                                        <span className="text-sm text-slate-500">Utilize LPO for document review to free up strategic time.</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
        
        {/* Footer */}
        <div className="border-t border-slate-800 bg-slate-900 py-8 text-center">
            <p className="text-slate-500 text-xs font-mono mb-2">QUANTUM LAW INSTITUTE | © 2026 SYSTEM</p>
            <p className="text-slate-600 text-xs">AUTHORIZED PERSONNEL ONLY</p>
        </div>
    </div>
  );
};

export default LandingPage;