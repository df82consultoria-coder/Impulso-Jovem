
import React from 'react';
import { AppView, UserProgress } from '../types';
import TypewriterTooltip from './TypewriterTooltip';

interface SidebarProps {
  activeView: AppView;
  onViewChange: (view: AppView) => void;
  progress: UserProgress;
  onLogout: () => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
  isCollapsed: boolean;
  setIsCollapsed: (v: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  activeView, 
  onViewChange, 
  progress, 
  onLogout, 
  isCollapsed,
  setIsCollapsed 
}) => {
  const menuItems = [
    { id: 'home', label: 'Início', icon: '🏠', tip: "Painel central de controle." },
    { id: 'radar', label: 'Radar Local', icon: '🎯', tip: "Demandas reais mapeadas por IA." },
    { id: 'academy', label: 'Cursos', icon: '📖', tip: "Treinamentos intensivos de mercado." },
    { id: 'builder', label: 'Laboratório', icon: '🧪', tip: "Crie seu modelo de negócio." },
  ];

  const nextLevelXp = 20; 
  const progressPercent = Math.min((progress.xp / nextLevelXp) * 100, 100);

  return (
    <aside 
      className={`${isCollapsed ? 'w-20' : 'w-20 md:w-56'} bg-[#0f172a] dark:bg-slate-950 text-white flex flex-col h-screen sticky top-0 shrink-0 z-50 shadow-2xl transition-all duration-500 ease-in-out border-r border-white/5`}
    >
      <div className="py-8 px-4 flex flex-col items-center gap-4">
        <TypewriterTooltip text={isCollapsed ? "Expandir Menu" : "Recolher Menu"}>
          <button 
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="w-12 h-12 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center text-2xl shadow-lg shadow-indigo-500/20 hover:scale-110 active:scale-95 transition-all focus:outline-none shrink-0"
          >
            🚀
          </button>
        </TypewriterTooltip>
        {!isCollapsed && (
          <div className="text-center animate-in fade-in zoom-in duration-500 px-2">
            <h1 className="font-extrabold text-[10px] uppercase tracking-tighter text-white leading-tight">
              Impulso Jovem<br/>
              <span className="text-indigo-400">Empreendedor</span>
            </h1>
            <div className="h-0.5 w-4 bg-indigo-500 mx-auto mt-2 rounded-full"></div>
          </div>
        )}
      </div>

      <nav className="flex-1 mt-2 px-3 space-y-1">
        {menuItems.map((item) => (
          <TypewriterTooltip key={item.id} text={item.tip}>
            <button
              onClick={() => onViewChange(item.id as AppView)}
              className={`w-full flex items-center justify-center md:justify-start gap-3 p-3 rounded-xl transition-all duration-300 group ${
                activeView === item.id 
                  ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-500/20 font-bold' 
                  : 'text-slate-400 hover:text-white hover:bg-white/5 font-medium'
              }`}
            >
              <span className={`text-xl transition-transform duration-300 ${activeView === item.id ? 'scale-110' : 'group-hover:scale-110'}`}>{item.icon}</span>
              {!isCollapsed && (
                <span className="hidden md:block text-xs font-semibold animate-in fade-in truncate tracking-tight">{item.label}</span>
              )}
            </button>
          </TypewriterTooltip>
        ))}
      </nav>

      <div className="p-3 space-y-2 mt-auto pb-6">
        {!isCollapsed && (
          <div className="bg-slate-900/50 rounded-2xl p-3 border border-white/5">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-7 h-7 bg-indigo-500 rounded-lg flex items-center justify-center font-bold text-[10px] text-white shadow-lg">
                {progress.level}
              </div>
              <div className="overflow-hidden">
                <p className="text-[9px] font-bold text-slate-300 truncate uppercase tracking-widest leading-none">{progress.name}</p>
              </div>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-1 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full transition-all duration-1000" 
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
          </div>
        )}

        <div className="flex flex-col gap-1.5">
            <button onClick={onLogout} className="w-full p-2.5 rounded-xl bg-red-500/10 border border-red-500/20 hover:bg-red-500 text-red-500 hover:text-white transition-all flex items-center justify-center font-bold text-[10px] uppercase tracking-widest">
                🚪 Sair
            </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
