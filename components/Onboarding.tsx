
import React, { useState } from 'react';

interface OnboardingProps {
  onClose: (hideForever: boolean) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onClose }) => {
  const [step, setStep] = useState(0);
  const [hideForever, setHideForever] = useState(false);

  const steps = [
    {
      title: "Identifique Oportunidades",
      description: "Mapeamos demandas reais do seu bairro que ninguém está atendendo.",
      icon: "📍"
    },
    {
      title: "Aprenda na Prática",
      description: "Aulas curtas sobre finanças e marketing para você começar sem dinheiro.",
      icon: "📖"
    },
    {
      title: "Crie com Inteligência Artificial",
      description: "Nossa IA ajuda a criar seu slogan, plano de ação e meta de lucro.",
      icon: "💡"
    }
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => onClose(hideForever)}></div>
      
      <div className="bg-white w-full max-w-lg rounded-[40px] overflow-hidden shadow-2xl relative animate-in zoom-in duration-300">
        <div className="p-8 md:p-12 text-center">
          <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center text-5xl mx-auto mb-8 animate-bounce">
            {steps[step].icon}
          </div>
          
          <h3 className="text-3xl font-bold text-slate-800 mb-4">{steps[step].title}</h3>
          <p className="text-slate-500 text-lg leading-relaxed mb-10">
            {steps[step].description}
          </p>

          <div className="flex justify-center gap-2 mb-10">
            {steps.map((_, i) => (
              <div key={i} className={`h-2 rounded-full transition-all ${i === step ? 'w-8 bg-indigo-600' : 'w-2 bg-slate-200'}`}></div>
            ))}
          </div>

          <div className="space-y-4">
            {step < steps.length - 1 ? (
              <button 
                onClick={() => setStep(step + 1)}
                className="w-full py-4 bg-indigo-600 text-white font-bold rounded-2xl shadow-lg active:scale-95 transition-all"
              >
                Próximo
              </button>
            ) : (
              <button 
                onClick={() => onClose(hideForever)}
                className="w-full py-4 bg-indigo-600 text-white font-bold rounded-2xl shadow-lg active:scale-95 transition-all"
              >
                Entendido!
              </button>
            )}

            <div className="flex items-center justify-center gap-2 pt-2">
              <input 
                type="checkbox" 
                id="hide" 
                checked={hideForever}
                onChange={(e) => setHideForever(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              <label htmlFor="hide" className="text-sm font-semibold text-slate-500 cursor-pointer">
                Não exibir novamente
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
