import React, { useState } from 'react';
import { ViewState } from './types';
import Dashboard from './components/Dashboard';
import NinjaLawyerChat from './components/NinjaLawyerChat';
import LawsuitGenerator from './components/LawsuitGenerator';
import FinancialIntel from './components/FinancialIntel';
import LandingPage from './components/LandingPage';
import { LayoutDashboard, MessageSquare, FileText, Globe, Menu, X, Gavel, Scale } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.LANDING);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Helper to render current content
  const renderContent = () => {
    switch (currentView) {
      case ViewState.DASHBOARD:
        return <Dashboard onChangeView={setCurrentView} />;
      case ViewState.NINJA_CHAT:
        return <NinjaLawyerChat />;
      case ViewState.LAWSUIT_GENERATOR:
        return <LawsuitGenerator />;
      case ViewState.FINANCIAL_INTEL:
        return <FinancialIntel />;
      default:
        return <Dashboard onChangeView={setCurrentView} />;
    }
  };

  const NavItem = ({ view, icon: Icon, label }: { view: ViewState, icon: any, label: string }) => (
    <button
      onClick={() => {
        setCurrentView(view);
        if (window.innerWidth < 768) setSidebarOpen(false);
      }}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
        currentView === view 
          ? 'bg-law-accent/10 text-law-accent border-r-2 border-law-accent' 
          : 'text-slate-400 hover:bg-slate-800 hover:text-white'
      }`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </button>
  );

  // If on landing page, show full screen landing component
  if (currentView === ViewState.LANDING) {
    return <LandingPage onEnter={() => setCurrentView(ViewState.DASHBOARD)} />;
  }

  return (
    <div className="flex h-screen w-full bg-law-dark text-slate-200 overflow-hidden font-sans selection:bg-law-accent/30 selection:text-white">
      
      {/* Sidebar */}
      <aside 
        className={`${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } fixed md:relative z-30 w-64 h-full bg-slate-900 border-r border-slate-800 transition-transform duration-300 ease-in-out md:translate-x-0 flex flex-col`}
      >
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className="bg-gradient-to-br from-law-accent to-blue-600 p-2 rounded-lg shadow-lg shadow-blue-500/20">
            <Scale className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white leading-none">LAW LAB</h1>
            <p className="text-[10px] text-law-accent tracking-widest mt-1">QUANTUM INSTITUTE</p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <div className="text-xs font-mono text-slate-500 mb-2 px-4 mt-2">CORE MODULES</div>
          <NavItem view={ViewState.DASHBOARD} icon={LayoutDashboard} label="Command Center" />
          <NavItem view={ViewState.NINJA_CHAT} icon={MessageSquare} label="Ninja AI Lawyer" />
          
          <div className="text-xs font-mono text-slate-500 mb-2 px-4 mt-6">LEGAL TOOLS</div>
          <NavItem view={ViewState.LAWSUIT_GENERATOR} icon={FileText} label="Auto-Litigation" />
          <NavItem view={ViewState.FINANCIAL_INTEL} icon={Globe} label="Financial Intel" />
        </nav>

        <div className="p-4 border-t border-slate-800">
           <div className="bg-slate-800 rounded p-3 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center font-bold text-white text-xs">
                QL
              </div>
              <div>
                <p className="text-xs font-bold text-white">Quantum License</p>
                <p className="text-[10px] text-green-400 flex items-center gap-1">
                   <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span> Active
                </p>
              </div>
           </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full relative">
        {/* Header */}
        <header className="h-16 bg-slate-900/50 backdrop-blur-md border-b border-slate-800 flex items-center justify-between px-6 z-20">
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden text-slate-400 hover:text-white"
          >
            {sidebarOpen ? <X /> : <Menu />}
          </button>

          <div className="hidden md:flex items-center gap-2 text-sm text-slate-400">
            <Gavel size={16} />
            <span className="text-law-secondary">System Status:</span>
            <span className="text-green-400 font-mono">OPERATIONAL</span>
          </div>

          <div className="flex items-center gap-4">
             <div className="text-right hidden sm:block">
               <p className="text-xs text-law-secondary">CURRENT JURISDICTION</p>
               <p className="text-sm font-bold text-white">International / Virtual</p>
             </div>
          </div>
        </header>

        {/* View Content */}
        <div className="flex-1 overflow-auto p-4 md:p-8 relative">
           <div className="max-w-7xl mx-auto h-full flex flex-col">
              {renderContent()}
           </div>
        </div>
      </main>
      
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default App;