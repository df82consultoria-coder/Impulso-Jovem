
import React, { useState, useMemo, useEffect } from 'react';
import { Lesson, LessonCategory } from '../types';
import TypewriterTooltip from './TypewriterTooltip';

interface AcademyProps {
  onComplete: (xp: number) => void;
}

const Academy: React.FC<AcademyProps> = ({ onComplete }) => {
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('impulso_completed_lessons');
    return saved ? JSON.parse(saved) : [];
  });
  const [likedIds, setLikedIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('impulso_liked_lessons');
    return saved ? JSON.parse(saved) : [];
  });
  const [showCelebration, setShowCelebration] = useState(false);
  const [xpEarnedThisSession, setXpEarnedThisSession] = useState(0);

  useEffect(() => {
    localStorage.setItem('impulso_completed_lessons', JSON.stringify(completedIds));
  }, [completedIds]);

  useEffect(() => {
    localStorage.setItem('impulso_liked_lessons', JSON.stringify(likedIds));
  }, [likedIds]);

  const lessons: Lesson[] = [
    { id: '1', title: '01. Mentalidade Vencedora', description: 'O despertar do jovem empreendedor.', content: ["O QUE É EMPREENDER?", "MITOS DO DINHEIRO", "RESILIÊNCIA NO BAIRRO"], progress: 0, icon: '🧠', color: 'bg-indigo-600', category: 'Gestão', status: 'not_started' },
    { id: '2', title: '02. Radar de Oportunidades', description: 'Como enxergar lucro onde outros veem problemas.', content: ["IDENTIFICANDO DORES", "PESQUISA DE CAMPO", "MAPA DE SOLUÇÕES"], progress: 0, icon: '🎯', color: 'bg-blue-600', category: 'Marketing', status: 'not_started' },
    { id: '3', title: '03. Plano de Ação Express', description: 'Tirando a ideia do papel em 24h.', content: ["MODELO CANVAS SIMPLIFICADO", "PRIMEIROS PASSOS", "ESTRUTURA MÍNIMA"], progress: 0, icon: '📝', color: 'bg-purple-600', category: 'Gestão', status: 'not_started' },
    { id: '4', title: '04. Finanças do Zero', description: 'Separando o dinheiro do pão do dinheiro do negócio.', content: ["CAIXA SEPARADO", "CUSTO FIXO VS VARIÁVEL", "MARGEM DE LUCRO"], progress: 0, icon: '💰', color: 'bg-green-600', category: 'Finanças', status: 'not_started' },
    { id: '5', title: '05. Marketing de Guerrilha', description: 'WhatsApp e Instagram para vender no bairro.', content: ["CATÁLOGO QUE VENDE", "STATUS DO WHATSAPP", "NETWORKING LOCAL"], progress: 0, icon: '📢', color: 'bg-orange-600', category: 'Marketing', status: 'not_started' },
    { id: '6', title: '06. A Arte da Venda', description: 'Técnicas de persuasão e fechamento.', content: ["ESCUTA ATIVA", "QUEBRA DE OBJEÇÕES", "GATILHOS MENTAIS"], progress: 0, icon: '🤝', color: 'bg-red-600', category: 'Vendas', status: 'not_started' },
    { id: '7', title: '07. Estoque e Operação', description: 'Organizando a produção e as entregas.', content: ["GIRO DE ESTOQUE", "LOGÍSTICA SIMPLES", "CONTROLE DE QUALIDADE"], progress: 0, icon: '📦', color: 'bg-slate-600', category: 'Gestão', status: 'not_started' },
    { id: '8', title: '08. Cliente para Sempre', description: 'O segredo da recorrência e fidelidade.', content: ["PÓS-VENDA", "PROGRAMA DE INDICAÇÃO", "ATENDIMENTO UAU"], progress: 0, icon: '⭐', color: 'bg-yellow-600', category: 'Vendas', status: 'not_started' },
    { id: '9', title: '09. MEI e Legalização', description: 'Saindo da informalidade com segurança.', content: ["BENEFÍCIOS DO MEI", "COMO SE FORMALIZAR", "DIREITOS E DEVERES"], progress: 0, icon: '⚖️', color: 'bg-cyan-600', category: 'Gestão', status: 'not_started' },
    { id: '10', title: '10. Escala e Futuro', description: 'Como crescer e contratar sua primeira ajuda.', content: ["DELEGAÇÃO", "REINVESTIMENTO", "VISÃO DE LONGO PRAZO"], progress: 0, icon: '📈', color: 'bg-emerald-600', category: 'Gestão', status: 'not_started' },
  ];

  const handleCompleteLesson = () => {
    if (selectedLesson && !completedIds.includes(selectedLesson.id)) {
      setCompletedIds(prev => [...prev, selectedLesson.id]);
      setXpEarnedThisSession(4);
      onComplete(4);
    }
  };

  const handleLikeLesson = () => {
    if (selectedLesson && !likedIds.includes(selectedLesson.id)) {
      setLikedIds(prev => [...prev, selectedLesson.id]);
      setXpEarnedThisSession(prev => prev + 1);
      onComplete(1);
    }
  };

  const isUnlocked = (index: number) => {
    if (index === 0) return true;
    return completedIds.includes(lessons[index - 1].id);
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-700 pb-20">
      {selectedLesson && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/95 backdrop-blur-xl" onClick={() => setSelectedLesson(null)}></div>
          <div className="relative bg-white dark:bg-slate-900 w-full max-w-2xl max-h-[90vh] flex flex-col rounded-[40px] shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800 animate-in zoom-in duration-300">
            <div className="p-10 border-b border-slate-100 dark:border-slate-800">
              <button onClick={() => setSelectedLesson(null)} className="absolute top-8 right-8 text-2xl text-slate-400 hover:text-slate-600 transition-colors">✕</button>
              <div className={`w-16 h-16 ${selectedLesson.color} text-white rounded-2xl flex items-center justify-center text-3xl shadow-lg mb-6`}>
                {selectedLesson.icon}
              </div>
              <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tighter leading-tight">{selectedLesson.title}</h3>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-2">{selectedLesson.category}</p>
            </div>
            
            <div className="flex-1 overflow-y-auto p-10 space-y-8 scrollbar-hide">
              <p className="text-slate-500 dark:text-slate-400 font-medium text-lg leading-relaxed italic border-l-4 border-indigo-500 pl-6 py-2 bg-indigo-50/50 dark:bg-indigo-900/10 rounded-r-xl">
                {selectedLesson.description}
              </p>
              
              <div className="space-y-4">
                <h4 className="text-sm font-black uppercase tracking-widest text-slate-400">Tópicos da Aula</h4>
                {selectedLesson.content.map((item, i) => (
                  <div key={i} className="flex gap-4 p-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800 group transition-all">
                    <span className="text-xl font-black text-indigo-500">{String(i+1).padStart(2, '0')}</span>
                    <p className="text-base font-bold text-slate-700 dark:text-slate-200 uppercase tracking-tight">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-10 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-4">
               {!completedIds.includes(selectedLesson.id) ? (
                 <button 
                   onClick={handleCompleteLesson}
                   className="w-full py-5 bg-indigo-600 text-white font-black rounded-2xl uppercase tracking-widest text-sm hover:bg-slate-900 transition-all shadow-xl shadow-indigo-500/20 active:scale-95"
                 >
                   Finalizar Aula (+4 XP)
                 </button>
               ) : (
                 <div className="space-y-4 animate-in fade-in">
                    <div className="bg-green-100 text-green-700 p-4 rounded-xl text-center font-bold text-xs uppercase tracking-widest">
                      ✓ Aula Concluída com Sucesso!
                    </div>
                    {!likedIds.includes(selectedLesson.id) && (
                      <button 
                        onClick={handleLikeLesson}
                        className="w-full py-4 border-2 border-indigo-500 text-indigo-600 font-black rounded-2xl uppercase tracking-widest text-[10px] hover:bg-indigo-50 transition-all active:scale-95"
                      >
                        👍 Gostou? Deixe uma sugestão (+1 XP)
                      </button>
                    )}
                    {likedIds.includes(selectedLesson.id) && (
                       <div className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                         Obrigado pelo seu feedback! ✨
                       </div>
                    )}
                 </div>
               )}
            </div>
          </div>
        </div>
      )}

      <header className="space-y-4 border-b border-slate-200 dark:border-slate-800 pb-10">
        <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tighter uppercase leading-none">
          Impulso <span className="text-indigo-600">Academy</span>
        </h2>
        <p className="text-slate-500 font-bold text-sm tracking-widest uppercase">Trilha estratégica de 10 aulas para o sucesso local.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {lessons.map((lesson, index) => {
          const unlocked = isUnlocked(index);
          const completed = completedIds.includes(lesson.id);

          return (
            <div key={lesson.id} className="relative">
              {!unlocked && (
                <div className="absolute inset-0 z-10 bg-slate-50/60 dark:bg-slate-950/60 backdrop-blur-[2px] rounded-[32px] flex items-center justify-center border-2 border-dashed border-slate-200 dark:border-slate-800">
                  <div className="bg-white dark:bg-slate-900 p-4 rounded-full shadow-lg">
                    <span className="text-2xl">🔒</span>
                  </div>
                </div>
              )}
              
              <div 
                onClick={() => unlocked && setSelectedLesson(lesson)}
                className={`premium-card p-8 rounded-[32px] h-full flex flex-col justify-between transition-all ${unlocked ? 'cursor-pointer hover:border-indigo-500' : 'opacity-40 grayscale pointer-events-none'}`}
              >
                <div>
                  <div className={`w-14 h-14 ${lesson.color} text-white rounded-xl flex items-center justify-center text-2xl mb-6 shadow-lg`}>
                    {lesson.icon}
                  </div>
                  <h3 className={`text-xl font-extrabold tracking-tight mb-2 ${completed ? 'text-green-600 dark:text-green-400' : 'text-slate-900 dark:text-white'}`}>
                    {lesson.title}
                  </h3>
                  <p className="text-slate-500 text-xs font-bold leading-relaxed line-clamp-2">
                    {lesson.description}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-50 dark:border-slate-800 flex items-center justify-between">
                  {completed ? (
                    <span className="text-[10px] font-black text-green-500 uppercase tracking-widest flex items-center gap-2">
                       ✓ Concluída
                    </span>
                  ) : (
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                       {unlocked ? 'Disponível' : 'Bloqueada'}
                    </span>
                  )}
                  {unlocked && !completed && (
                    <span className="text-indigo-600 font-black text-[10px] uppercase tracking-widest">Iniciar →</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Academy;
