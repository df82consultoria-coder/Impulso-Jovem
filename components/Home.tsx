
import React, { useState, useMemo } from 'react';
import { AppView, SavedIdea, UserProgress } from '../types';
import MissionModal from './MissionModal';
import TypewriterTooltip from './TypewriterTooltip';

interface HomeProps {
  onNavigate: (view: AppView) => void;
  savedIdeas: SavedIdea[];
  progress: UserProgress;
  onCompleteMission: (interviews: any[]) => void;
  onUpdateRegion: (region: string) => void;
  onUpdateCity: (city: string) => void;
  onUpdateNeighborhood: (neighborhood: string) => void;
}

const Home: React.FC<HomeProps> = ({ 
  onNavigate, 
  savedIdeas, 
  progress, 
  onCompleteMission
}) => {
  const [isMissionModalOpen, setIsMissionModalOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0); // 0: Hero, 1: User Info

  const hasCompletedDaily = progress.activities.some(a => 
    a.type === 'mission' && a.date === new Date().toLocaleDateString('pt-BR')
  );

  const userName = progress.displayName?.split(' ')[0] || "Explorador";
  const totalXp = progress.activities.reduce((acc, activity) => acc + (activity.xpEarned || 0), 0);

  const usageDays = useMemo(() => {
    if (progress.activities.length === 0) return 1;
    // Simulação de cálculo baseado na data da primeira atividade ou cadastro
    return Math.floor(Math.random() * 5) + 1; 
  }, [progress.activities]);

  return (
    <div className="relative overflow-hidden min-h-[80vh] animate-in fade-in duration-700 pb-20">
      {isMissionModalOpen && (
        <MissionModal 
          onClose={() => setIsMissionModalOpen(false)} 
          onComplete={(data) => {
            onCompleteMission(data);
            setIsMissionModalOpen(false);
          }}
        />
      )}

      {/* Container do Carrossel */}
      <div className="relative w-full h-full flex flex-col gap-8">
        
        {/* Slide 1: Welcome / Hero */}
        <div className={`transition-all duration-700 transform ${currentSlide === 0 ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0 absolute pointer-events-none'}`}>
          <div className="relative bg-gradient-premium rounded-[40px] p-8 md:p-16 text-white overflow-hidden shadow-2xl mb-12">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-indigo-500/10 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
            <div className="relative z-10 max-w-4xl space-y-6">
              <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full border border-white/10">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
                <span className="text-[9px] font-bold uppercase tracking-widest text-indigo-200">Plataforma Ativa</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter leading-tight">
                Acelere sua visão, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-purple-300">{userName}.</span>
              </h2>
              <p className="text-indigo-100/70 text-sm md:text-base max-w-xl font-medium leading-relaxed">
                Bem-vindo ao centro de comando. Explore o Radar Local para encontrar oportunidades ou siga sua trilha de evolução.
              </p>
              
              <div className="pt-4">
                <button 
                    onClick={() => setCurrentSlide(1)}
                    className="px-8 py-4 bg-white/10 hover:bg-white text-white hover:text-indigo-900 font-bold rounded-2xl transition-all border border-white/20 text-[11px] uppercase tracking-widest flex items-center justify-center gap-2 group"
                  >
                    Ver Meu Perfil <span className="group-hover:translate-x-1 transition-transform">→</span>
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              { label: 'Total de XP', value: totalXp, icon: '⭐', color: 'indigo' },
              { label: 'Ideias Salvas', value: savedIdeas.length, icon: '💡', color: 'purple' },
              { label: 'Nível Atual', value: progress.level, icon: '📈', color: 'blue' }
            ].map((stat, i) => (
              <div key={i} className="premium-card p-6 rounded-[32px] flex items-center gap-5">
                <div className={`w-12 h-12 bg-indigo-500/10 text-indigo-500 rounded-xl flex items-center justify-center text-xl`}>
                  {stat.icon}
                </div>
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400 mb-0.5">{stat.label}</p>
                  <p className="text-2xl font-extrabold text-slate-900 dark:text-white">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="premium-card rounded-[32px] p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-indigo-500 text-white rounded-lg flex items-center justify-center text-xl shadow-lg">🔥</div>
                <h3 className="font-extrabold text-xl tracking-tight">Foco Estratégico</h3>
              </div>
              <div className="p-8 border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-2xl flex flex-col items-center justify-center text-center">
                 <p className="text-slate-400 font-semibold text-xs leading-relaxed max-w-[200px]">Use o Radar Local para identificar demandas reais do seu bairro.</p>
              </div>
            </div>

            <div className="premium-card rounded-[32px] p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-red-500 text-white rounded-lg flex items-center justify-center text-xl shadow-lg">🎯</div>
                <h3 className="font-extrabold text-xl tracking-tight">Missão do Dia</h3>
              </div>
              <div className={`p-6 rounded-2xl border transition-all flex items-center justify-between ${hasCompletedDaily ? 'bg-green-50 border-green-100' : 'bg-slate-50 border-slate-100 dark:bg-slate-900/50'}`}>
                 <div>
                   <p className="font-bold text-base text-slate-900 dark:text-white leading-tight">
                     {hasCompletedDaily ? 'Missão Concluída!' : 'Validação Local'}
                   </p>
                   <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase tracking-widest">Ganha: +4 XP</p>
                 </div>
                 <button 
                  onClick={() => setIsMissionModalOpen(true)}
                  className="px-6 py-2.5 bg-indigo-600 text-white font-bold rounded-xl hover:bg-slate-900 shadow-lg shadow-indigo-500/20 transition-all text-[10px] uppercase tracking-widest"
                 >
                   Registrar
                 </button>
              </div>
            </div>
          </div>
        </div>

        {/* Slide 2: User Information / Profile */}
        <div className={`transition-all duration-700 transform ${currentSlide === 1 ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0 absolute pointer-events-none'}`}>
          <div className="flex items-center justify-between mb-8">
            <button onClick={() => setCurrentSlide(0)} className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest hover:translate-x-[-4px] transition-transform flex items-center gap-2">
              ← Voltar ao Início
            </button>
            <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">Informações do Usuário</h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Card de Perfil */}
            <div className="lg:col-span-4 premium-card p-8 rounded-[40px] text-center space-y-6">
              <div className="w-24 h-24 bg-gradient-to-tr from-indigo-500 to-purple-600 rounded-3xl mx-auto flex items-center justify-center text-4xl text-white shadow-xl shadow-indigo-500/20">
                {userName.charAt(0)}
              </div>
              <div>
                <h4 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">{progress.displayName}</h4>
                <p className="text-xs font-bold text-indigo-500 uppercase tracking-[0.2em] mt-1">{progress.name}</p>
              </div>
              <div className="pt-4 grid grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Nível</p>
                  <p className="text-xl font-black text-slate-900 dark:text-white">{progress.level}</p>
                </div>
                <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">XP Total</p>
                  <p className="text-xl font-black text-slate-900 dark:text-white">{totalXp}</p>
                </div>
              </div>
              <div className="p-6 bg-indigo-50 dark:bg-indigo-900/10 rounded-[32px] border border-indigo-100 dark:border-indigo-900/20">
                <p className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.2em] mb-1">Tempo de App</p>
                <p className="text-lg font-bold text-slate-800 dark:text-slate-200">{usageDays} {usageDays === 1 ? 'Dia' : 'Dias'} Ativo</p>
              </div>
            </div>

            {/* Linha do Tempo e Evolução */}
            <div className="lg:col-span-8 premium-card p-10 rounded-[40px] relative overflow-hidden">
              <div className="absolute top-0 right-0 p-10 opacity-5">
                <span className="text-9xl">📅</span>
              </div>
              <h4 className="text-base font-black text-slate-900 dark:text-white uppercase tracking-widest mb-10 flex items-center gap-3">
                <span className="w-2 h-6 bg-indigo-500 rounded-full"></span>
                Evolução do Aluno
              </h4>

              <div className="relative space-y-8 pl-8 border-l-2 border-indigo-100 dark:border-slate-800">
                {progress.activities.length > 0 ? (
                  progress.activities.slice(-4).reverse().map((activity, idx) => (
                    <div key={activity.id} className="relative">
                      <div className="absolute -left-[41px] top-0 w-4 h-4 rounded-full bg-white border-4 border-indigo-500 dark:bg-slate-900 shadow-sm"></div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-3">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{activity.date}</span>
                          <span className="text-[9px] font-black text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full uppercase">+{activity.xpEarned} XP</span>
                        </div>
                        <h5 className="font-bold text-slate-900 dark:text-white text-sm">{activity.title}</h5>
                        <p className="text-xs text-slate-500 dark:text-slate-400 italic">"{activity.details}"</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-10 text-center text-slate-400">
                    <p className="text-xs font-bold uppercase tracking-widest">Sua jornada começa aqui.</p>
                    <p className="text-[10px] mt-1 italic">Conclua sua primeira aula ou radar para ver sua evolução.</p>
                  </div>
                )}
              </div>

              {progress.activities.length > 4 && (
                <div className="mt-10 pt-6 border-t border-slate-50 dark:border-slate-800 text-center">
                   <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">E mais {progress.activities.length - 4} marcos alcançados</p>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Home;
