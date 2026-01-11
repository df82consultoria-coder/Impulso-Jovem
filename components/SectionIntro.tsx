
import React, { useState } from 'react';

export type SectionType = 'radar' | 'academy' | 'builder';

interface SectionIntroProps {
  type: SectionType;
  onClose: (hideForever: boolean) => void;
}

const SectionIntro: React.FC<SectionIntroProps> = ({ type, onClose }) => {
  const [hideForever, setHideForever] = useState(false);

  const content = {
    radar: {
      title: "Radar Local",
      description: "O Radar funciona como um sensor do seu bairro. Ele identifica onde as pessoas estão pedindo por serviços e produtos que ainda não existem por perto. Use-o para encontrar seu primeiro cliente!",
      bgClass: "bg-slate-900",
      overlay: (
        <div className="absolute inset-0 opacity-30 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 border-[40px] border-green-500/20 rounded-full animate-ping"></div>
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1000')] bg-cover bg-center grayscale contrast-125"></div>
          <div className="absolute inset-0 bg-green-900/40 mix-blend-overlay"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-green-500/30 rounded-full">
            <div className="w-full h-1 bg-green-500/40 absolute top-1/2 origin-left animate-[spin_4s_linear_infinite]"></div>
          </div>
        </div>
      )
    },
    academy: {
      title: "Academia de Negócios",
      description: "Aqui você aprende o 'pulo do gato'. Nossas aulas são curtas e focadas em como fazer dinheiro rápido, gerir seu lucro e crescer sem precisar de um alto investimento inicial.",
      bgClass: "bg-amber-900",
      overlay: (
        <div className="absolute inset-0 opacity-40 pointer-events-none">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544531585-9847b68c8c86?auto=format&fit=crop&q=80&w=1000')] bg-cover bg-center"></div>
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
        </div>
      )
    },
    builder: {
      title: "Construtor IA",
      description: "Transforme sua ideia em um plano real. Nossa inteligência artificial analisa seu bairro e te dá o caminho das pedras: slogan, primeiros passos e quanto você pode ganhar no primeiro mês.",
      bgClass: "bg-indigo-900",
      overlay: (
        <div className="absolute inset-0 opacity-50 pointer-events-none flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-purple-900"></div>
          <div className="relative w-64 h-64">
             <div className="absolute inset-0 bg-white rounded-full blur-[100px] opacity-60 animate-pulse"></div>
             <div className="text-[120px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">👐</div>
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-white rounded-full shadow-[0_0_100px_white]"></div>
          </div>
        </div>
      )
    }
  };

  const current = content[type];

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => onClose(hideForever)}></div>
      
      <div className={`relative w-full max-w-2xl rounded-[40px] overflow-hidden shadow-2xl animate-in zoom-in duration-300 ${current.bgClass}`}>
        {current.overlay}
        
        <div className="relative z-10 p-8 md:p-16 text-center text-white">
          <h3 className="text-3xl font-black mb-6 drop-shadow-lg uppercase tracking-tighter italic">
            {current.title}
          </h3>
          <p className="text-base md:text-lg text-white/90 leading-relaxed mb-12 font-medium">
            {current.description}
          </p>

          <div className="space-y-6">
            <button 
              onClick={() => onClose(hideForever)}
              className="w-full py-5 bg-white text-slate-900 text-lg font-black rounded-3xl shadow-xl hover:scale-[1.02] active:scale-95 transition-all uppercase tracking-tight"
            >
              Começar Agora!
            </button>

            <div className="flex items-center justify-center gap-3">
              <input 
                type="checkbox" 
                id={`hide-${type}`}
                checked={hideForever}
                onChange={(e) => setHideForever(e.target.checked)}
                className="w-5 h-5 rounded border-white/30 bg-white/10 text-indigo-500 focus:ring-offset-0 focus:ring-0 cursor-pointer"
              />
              <label htmlFor={`hide-${type}`} className="text-[10px] font-bold text-white/70 cursor-pointer select-none uppercase tracking-widest">
                Não exibir na próxima vez
              </label>
            </div>
          </div>
        </div>

        <button 
          onClick={() => onClose(hideForever)}
          className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center rounded-full bg-black/20 hover:bg-black/40 text-white transition-colors z-20 font-bold"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default SectionIntro;
