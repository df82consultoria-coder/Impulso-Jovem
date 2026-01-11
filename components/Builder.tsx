
import React, { useState, useEffect } from 'react';
import { BusinessIdea, SavedIdea, Opportunity, DetailedPlan } from '../types';
import { analyzeBusinessIdea, elaborateDetailedPlan } from '../services/geminiService';
import TypewriterTooltip from './TypewriterTooltip';

interface BuilderProps {
  onSaveIdea: (idea: SavedIdea, isFromRadar: boolean, internalScore?: number) => void;
  preSelectedOpportunity?: Opportunity;
  preFilledContext?: string | null;
}

const Builder: React.FC<BuilderProps> = ({ onSaveIdea, preSelectedOpportunity, preFilledContext }) => {
  const [step, setStep] = useState(1);
  const [idea, setIdea] = useState<BusinessIdea>({ problem: '', solution: '', customer: '' });
  const [loading, setLoading] = useState(false);
  const [elaborating, setElaborating] = useState(false);
  const [result, setResult] = useState<SavedIdea | null>(null);
  const [showTakeoff, setShowTakeoff] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if (preSelectedOpportunity) {
      setIdea({
        problem: `Oportunidade identificada: ${preSelectedOpportunity.marketInsight}`,
        solution: `Vou aproveitar o desafio de ${preSelectedOpportunity.title} para criar algo que...`,
        customer: "Moradores e trabalhadores da região que sofrem com isso."
      });
    } else if (preFilledContext) {
      const [title, ...descArr] = preFilledContext.split(':');
      const desc = descArr.join(':');
      setIdea({
        problem: `Demanda detectada: ${desc.trim()}`,
        solution: `Minha proposta de ${title.trim()} foca em...`,
        customer: "Público do bairro afetado por essa falta de serviço."
      });
    }
  }, [preSelectedOpportunity, preFilledContext]);

  const handleSubmit = async () => {
    setLoading(true);
    const analysis = await analyzeBusinessIdea(idea);
    if (analysis) {
      const newSavedIdea: SavedIdea = {
        ...idea,
        id: crypto.randomUUID(),
        slogan: analysis.slogan,
        feedback: analysis.feedback,
        steps: analysis.steps,
        estimatedValue: analysis.estimatedValue,
        date: new Date().toLocaleDateString('pt-BR')
      };
      setResult(newSavedIdea);
      setShowTakeoff(true);
      setTimeout(() => setShowTakeoff(false), 2000);
      onSaveIdea(newSavedIdea, !!(preSelectedOpportunity || preFilledContext), analysis.qualityScore || 30);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 3000);
    }
    setLoading(false);
    setStep(4);
  };

  const handleElaborate = async () => {
    if (!result) return;
    setElaborating(true);
    const detailed = await elaborateDetailedPlan(idea, result.feedback);
    if (detailed) {
      setResult({ ...result, detailedPlan: detailed });
      setStep(5);
    }
    setElaborating(false);
  };

  const handlePrint = () => {
    window.print();
  };

  const renderStep = () => {
    if (loading) return (
      <div className="py-16 text-center animate-pulse">
        <span className="text-6xl sm:text-8xl block mb-6">🤖</span>
        <h3 className="text-xl sm:text-3xl md:text-4xl font-black uppercase italic tracking-tighter text-indigo-600">IA Calculando Sucesso...</h3>
        <p className="text-slate-500 dark:text-slate-400 font-bold mt-2 text-sm sm:text-lg px-4">Analisando dados do bairro para validar seu lucro.</p>
      </div>
    );
    
    if (elaborating) return (
      <div className="py-16 sm:py-24 text-center space-y-8 animate-in fade-in zoom-in duration-500">
        <div className="relative inline-block">
          <span className="text-6xl sm:text-8xl block animate-bounce">🏗️</span>
          <div className="absolute -top-4 -right-4 w-6 h-6 sm:w-8 sm:h-8 bg-indigo-600 rounded-full animate-ping"></div>
        </div>
        <div className="space-y-4 px-4">
          <h3 className="text-2xl sm:text-4xl md:text-5xl font-black uppercase italic tracking-tighter text-slate-900 dark:text-white">Gerando Plano Estratégico...</h3>
          <p className="text-slate-500 dark:text-slate-300 font-bold max-w-sm mx-auto leading-relaxed text-sm sm:text-lg">Desenhando precificação, rotina e checklists operacionais.</p>
        </div>
      </div>
    );

    if (showTakeoff) return (
      <div className="fixed inset-0 z-[250] flex items-center justify-center bg-indigo-600/90 backdrop-blur-sm">
        <div className="text-center text-white space-y-8 p-6">
          <span className="text-7xl sm:text-9xl block animate-takeoff">🚀</span>
          <h2 className="text-3xl sm:text-6xl font-black uppercase italic tracking-tighter animate-in fade-in slide-in-from-bottom duration-500">Ideia Decolando!</h2>
          <p className="text-lg sm:text-2xl font-bold opacity-80">Validado com sucesso</p>
        </div>
      </div>
    );

    switch (step) {
      case 1: 
      case 2: 
      case 3: return (
        <div className="space-y-6 sm:space-y-10 animate-in slide-in-from-bottom no-print">
          <div className="space-y-2">
            <h3 className="text-lg sm:text-3xl md:text-4xl font-black text-slate-900 dark:text-white uppercase italic leading-tight">
              {step === 1 ? 'O que falta na sua rua?' : step === 2 ? 'Qual sua solução genial?' : 'Quem pagaria por isso?'}
            </h3>
            <p className="text-slate-600 dark:text-slate-400 font-bold text-xs sm:text-base md:text-lg">
              {step === 1 ? 'Descreva um problema real que você notou no bairro.' : step === 2 ? 'Como você pretende resolver esse problema?' : 'Quem é o cliente ideal que precisa dessa solução?'}
            </p>
          </div>
          <TypewriterTooltip text={
            step === 1 ? "Dica: Tente ser específico sobre o que as pessoas reclamam." : 
            step === 2 ? "Dica: Pense em algo que você possa começar hoje mesmo." : 
            "Dica: Imagine pessoas reais do seu bairro ou vizinhança."
          }>
            <textarea 
              value={step === 1 ? idea.problem : step === 2 ? idea.solution : idea.customer} 
              onChange={e => {
                const val = e.target.value;
                if (step === 1) setIdea({...idea, problem: val});
                else if (step === 2) setIdea({...idea, solution: val});
                else setIdea({...idea, customer: val});
              }} 
              className="w-full h-40 sm:h-56 p-5 sm:p-10 bg-slate-50 dark:bg-slate-800 border-2 sm:border-4 border-slate-100 dark:border-slate-700 rounded-[24px] sm:rounded-[48px] outline-none focus:border-indigo-500 transition-all font-bold text-sm sm:text-xl md:text-2xl text-slate-900 dark:text-white"
              placeholder={step === 1 ? "Ex: Não tem onde comprar lanche saudável..." : step === 2 ? "Ex: Vou produzir e entregar marmitas fit..." : "Ex: Pessoal que trabalha nas lojas da avenida..."} 
            />
          </TypewriterTooltip>
          <TypewriterTooltip text="Clique para avançar para a próxima etapa do seu projeto.">
            <button 
              onClick={() => step < 3 ? setStep(step + 1) : handleSubmit()} 
              className={`w-full py-4 sm:py-7 text-white font-black rounded-[24px] sm:rounded-[32px] uppercase tracking-widest text-base sm:text-xl shadow-xl transition-all active:scale-95 ${step === 3 ? 'bg-green-600 hover:bg-green-700' : 'bg-indigo-600 hover:bg-slate-900'}`}
            >
              {step === 3 ? 'Validar Projeto ⚡' : 'Continuar →'}
            </button>
          </TypewriterTooltip>
        </div>
      );
      case 4: return (
        <div className="text-center space-y-6 sm:space-y-12 animate-in zoom-in no-print">
          {isSaved && (
            <div className="fixed top-8 left-1/2 -translate-x-1/2 bg-green-500 text-white px-6 py-2 rounded-full font-black shadow-2xl z-50 animate-in slide-in-from-top text-xs sm:text-base">
              ✨ Ideia Salva!
            </div>
          )}
          <div className="inline-block px-4 sm:px-10 py-1.5 sm:py-3 bg-yellow-400 text-indigo-900 rounded-full font-black uppercase text-[10px] sm:text-sm tracking-widest mb-1 sm:mb-2">Projeto Validado</div>
          <h3 className="text-2xl sm:text-6xl md:text-8xl font-black text-indigo-900 dark:text-indigo-400 italic leading-none tracking-tighter uppercase px-2 break-words">"{result?.slogan}"</h3>
          
          <div className="p-6 sm:p-12 bg-slate-50 dark:bg-slate-800 rounded-[32px] sm:rounded-[60px] border-2 sm:border-4 border-slate-100 dark:border-slate-700 text-left relative mx-2">
            <span className="absolute -top-5 left-6 sm:left-16 text-4xl sm:text-6xl">💬</span>
            <h4 className="font-black uppercase text-indigo-500 dark:text-indigo-400 mb-2 sm:mb-4 tracking-widest text-[10px] sm:text-sm">Feedback do Mentor IA</h4>
            <p className="text-slate-800 dark:text-slate-100 font-bold text-lg sm:text-2xl md:text-3xl leading-snug italic">"{result?.feedback}"</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-10 px-2">
            <div className="bg-indigo-600 p-6 sm:p-14 rounded-[32px] sm:rounded-[60px] text-white flex flex-col justify-center items-center shadow-2xl">
              <p className="uppercase text-[9px] sm:text-xs tracking-[0.2em] font-black opacity-80 mb-2 sm:mb-4">Meta de Lucro (Mês 1)</p>
              <p className="text-3xl sm:text-7xl font-black text-yellow-400 tracking-tighter italic">{result?.estimatedValue}</p>
            </div>
            <TypewriterTooltip text="A IA criará um roteiro passo a passo, precificação e rotina para você.">
              <button 
                onClick={handleElaborate}
                className="w-full bg-yellow-400 text-indigo-900 p-6 sm:p-14 rounded-[32px] sm:rounded-[60px] font-black uppercase tracking-tighter text-xl sm:text-4xl hover:scale-105 transition-all flex flex-col items-center justify-center gap-2 sm:gap-4 shadow-xl active:scale-95 group"
              >
                <span className="group-hover:animate-bounce">🚀 Elaborar Projeto</span>
                <span className="text-[10px] sm:text-sm tracking-widest font-black opacity-70 border-t border-indigo-900/10 pt-2 sm:pt-4">Roteiro Operacional Completo</span>
              </button>
            </TypewriterTooltip>
          </div>

          <button onClick={()=>setStep(1)} className="text-slate-400 dark:text-slate-500 font-black uppercase text-[10px] sm:text-sm tracking-[0.2em] hover:text-indigo-600 transition-colors">Testar outra ideia</button>
        </div>
      );
      case 5: return (
        <div className="space-y-8 sm:space-y-16 animate-in fade-in slide-in-from-right duration-700">
           <header className="flex flex-col md:flex-row items-center gap-6 sm:gap-10 border-b-2 sm:border-b-4 border-slate-100 dark:border-slate-800 pb-8 sm:pb-14 text-center md:text-left">
              <div className="w-16 h-16 sm:w-32 sm:h-32 bg-indigo-600 text-white rounded-[24px] sm:rounded-[40px] flex items-center justify-center text-3xl sm:text-7xl shadow-2xl rotate-3 shrink-0">🚀</div>
              <div className="overflow-hidden">
                <h3 className="text-2xl sm:text-5xl md:text-7xl font-black text-slate-900 dark:text-white italic leading-tight tracking-tighter uppercase px-2 break-words">{result?.slogan}</h3>
                <div className="flex flex-wrap gap-2 mt-3 sm:mt-6 justify-center md:justify-start px-2">
                   <span className="bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300 px-3 py-1 rounded-full text-[8px] sm:text-xs font-black uppercase tracking-widest">Operacional</span>
                   <span className="bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300 px-3 py-1 rounded-full text-[8px] sm:text-xs font-black uppercase tracking-widest">Estratégia</span>
                </div>
              </div>
           </header>

           <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-14">
              <div className="lg:col-span-7 space-y-6 sm:space-y-12">
                 <section className="space-y-4 sm:space-y-8">
                    <h4 className="text-lg sm:text-3xl font-black text-slate-900 dark:text-white uppercase italic flex items-center gap-3 sm:gap-5 px-2">
                      <span className="w-8 h-8 sm:w-14 sm:h-14 bg-slate-900 dark:bg-white dark:text-black text-white rounded-xl sm:rounded-2xl flex items-center justify-center text-base sm:text-2xl">🛠️</span> 
                      Guia de Execução
                    </h4>
                    <div className="space-y-3 sm:space-y-6 px-2">
                       {result?.detailedPlan?.execution.map((step, i) => (
                         <div key={i} className="flex gap-4 sm:gap-8 p-4 sm:p-10 bg-white dark:bg-slate-800/40 rounded-[24px] sm:rounded-[48px] border-2 sm:border-4 border-slate-50 dark:border-slate-800 hover:border-indigo-500 transition-colors group">
                            <span className="text-xl sm:text-5xl font-black text-indigo-200 dark:text-slate-700 group-hover:text-indigo-500 transition-colors leading-none">{i+1}</span>
                            <p className="text-sm sm:text-2xl font-bold text-slate-700 dark:text-slate-200 leading-snug">{step}</p>
                         </div>
                       ))}
                    </div>
                 </section>
              </div>

              <div className="lg:col-span-5 space-y-6 sm:space-y-14 px-2">
                 <section className="p-6 sm:p-14 bg-green-50 dark:bg-green-900/10 border-2 sm:border-4 border-green-100 dark:border-green-900/20 rounded-[32px] sm:rounded-[60px] shadow-sm relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-6 sm:p-10 opacity-5 group-hover:rotate-12 transition-transform">
                       <span className="text-6xl sm:text-9xl">💰</span>
                    </div>
                    <h4 className="text-[9px] sm:text-xs font-black text-green-700 dark:text-green-400 uppercase tracking-[0.3em] mb-3 sm:mb-6">Engenharia de Preço</h4>
                    <p className="text-2xl sm:text-6xl font-black text-slate-900 dark:text-white mb-2 tracking-tighter italic">{result?.detailedPlan?.pricing.suggestedValue}</p>
                    <p className="text-[8px] sm:text-xs font-black text-green-600 bg-green-200/30 dark:bg-green-900/50 inline-block px-3 py-1 rounded-full uppercase tracking-widest mb-4 sm:mb-8">{result?.detailedPlan?.pricing.method}</p>
                    <p className="text-xs sm:text-xl font-bold text-slate-600 dark:text-slate-300 leading-snug italic">"{result?.detailedPlan?.pricing.explanation}"</p>
                 </section>

                 <section className="p-6 sm:p-14 bg-indigo-50 dark:bg-indigo-900/10 border-2 sm:border-4 border-indigo-100 dark:border-indigo-900/20 rounded-[32px] sm:rounded-[60px] shadow-sm">
                    <h4 className="text-[9px] sm:text-xs font-black text-indigo-700 dark:text-indigo-400 uppercase tracking-[0.3em] mb-4 sm:mb-10 flex items-center gap-3">
                      <span className="text-lg sm:text-3xl">📅</span> Rotina do Negócio
                    </h4>
                    <ul className="space-y-3 sm:space-y-7">
                       {result?.detailedPlan?.routine.map((item, i) => (
                         <li key={i} className="flex items-start gap-3 sm:gap-6 text-xs sm:text-xl font-bold text-slate-700 dark:text-slate-300">
                           <span className="w-2 h-2 sm:w-3 sm:h-3 bg-indigo-500 rounded-full mt-1.5 sm:mt-2.5 shrink-0 shadow-sm"></span>
                           <span className="leading-tight">{item}</span>
                         </li>
                       ))}
                    </ul>
                 </section>
              </div>
           </div>

           <section className="mx-2 p-6 sm:p-16 bg-slate-900 dark:bg-black rounded-[32px] sm:rounded-[70px] text-white relative overflow-hidden border-2 sm:border-4 border-slate-800">
              <div className="absolute top-0 right-0 p-8 sm:p-16 opacity-10">
                <span className="text-7xl sm:text-[14rem] leading-none">📈</span>
              </div>
              <div className="relative z-10 max-w-4xl">
                <h4 className="text-lg sm:text-3xl font-black uppercase italic tracking-tighter mb-4 sm:mb-10 flex items-center gap-3 sm:gap-5">
                   Visão de Crescimento <span className="text-indigo-400">⚡</span>
                </h4>
                <p className="text-sm sm:text-2xl text-slate-300 dark:text-slate-200 font-bold leading-relaxed">{result?.detailedPlan?.growth}</p>
              </div>
           </section>

           <div className="flex flex-col sm:flex-row gap-4 pt-10 no-print px-2">
              <button 
                onClick={() => setStep(4)} 
                className="flex-1 py-4 sm:py-8 border-2 sm:border-4 border-slate-100 dark:border-slate-800 text-slate-400 dark:text-slate-500 font-black rounded-[24px] sm:rounded-[40px] uppercase tracking-widest text-[10px] sm:text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-all active:scale-95"
              >
                Voltar
              </button>
              <div className="flex-1 flex flex-col gap-3">
                <TypewriterTooltip text="Gere um documento profissional para imprimir ou salvar como guia.">
                  <button 
                    onClick={handlePrint} 
                    className="w-full py-4 sm:py-8 bg-slate-900 dark:bg-indigo-600 text-white font-black rounded-[24px] sm:rounded-[40px] uppercase tracking-widest text-xs sm:text-base hover:bg-black dark:hover:bg-indigo-700 transition-all shadow-2xl active:scale-95 flex items-center justify-center gap-2 sm:gap-3"
                  >
                    <span>🖨️</span> Salvar PDF
                  </button>
                </TypewriterTooltip>
                <div className="text-center space-y-1">
                   <p className="text-[8px] sm:text-xs text-slate-400 dark:text-slate-500 font-black uppercase tracking-[0.1em]">
                     💡 Escolha "Salvar como PDF" nas opções.
                   </p>
                </div>
              </div>
           </div>
        </div>
      );
      default: return null;
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 sm:space-y-16 pb-20">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-10 px-4 no-print">
        <div className="space-y-1">
          <h2 className="text-2xl sm:text-5xl font-black text-slate-900 dark:text-slate-100 uppercase italic leading-none tracking-tighter">Construtor de Negócios</h2>
          <p className="text-slate-500 dark:text-slate-400 font-bold text-sm sm:text-xl">Sua rota de lucro com IA.</p>
        </div>
        <div className="hidden md:flex gap-3">
          {[1,2,3,4,5].map(s => (
            <div key={s} className={`h-4 rounded-full transition-all duration-700 ${step >= s ? 'w-14 bg-indigo-600' : 'w-4 bg-slate-200 dark:bg-slate-800'}`} />
          ))}
        </div>
      </header>
      <div className="bg-white dark:bg-slate-900 rounded-[32px] sm:rounded-[70px] p-6 sm:p-20 shadow-2xl border-2 sm:border-4 border-slate-50 dark:border-slate-800 transition-all duration-700">
        {renderStep()}
      </div>
    </div>
  );
};

export default Builder;
