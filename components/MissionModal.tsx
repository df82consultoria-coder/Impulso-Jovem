
import React, { useState } from 'react';

interface Interview {
  name: string;
  feedback: string;
}

interface MissionModalProps {
  onClose: () => void;
  onComplete: (interviews: Interview[]) => void;
}

const MissionModal: React.FC<MissionModalProps> = ({ onClose, onComplete }) => {
  const [interviews, setInterviews] = useState<Interview[]>([
    { name: '', feedback: '' },
    { name: '', feedback: '' },
    { name: '', feedback: '' },
  ]);

  const updateInterview = (index: number, field: keyof Interview, value: string) => {
    const newInterviews = [...interviews];
    newInterviews[index][field] = value;
    setInterviews(newInterviews);
  };

  const isFormValid = interviews.every(i => i.name.length > 2 && i.feedback.length > 5);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid) {
      onComplete(interviews);
    }
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative bg-white w-full max-w-2xl rounded-[40px] shadow-2xl overflow-hidden animate-in slide-in-from-bottom duration-300">
        <div className="p-8 md:p-12">
          <header className="mb-8 text-center">
            <span className="text-4xl mb-4 block">🎤</span>
            <h3 className="text-3xl font-bold text-slate-800 tracking-tight">Registro de Campo</h3>
            <p className="text-slate-500 mt-2">Para ganhar seus 4 XP, registre o papo com 3 vizinhos.</p>
          </header>

          <form onSubmit={handleSubmit} className="space-y-6 max-h-[60vh] overflow-y-auto px-2 scrollbar-hide">
            {interviews.map((interview, index) => (
              <div key={index} className="p-6 bg-slate-50 rounded-3xl border border-slate-100 space-y-4">
                <div className="flex items-center gap-3 mb-2">
                  <span className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </span>
                  <h4 className="font-bold text-slate-700 uppercase text-xs tracking-widest">Entrevista {index + 1}</h4>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1 ml-1">Nome do Vizinho/Cliente</label>
                    <input 
                      type="text"
                      required
                      placeholder="Ex: Dona Maria da Padaria"
                      value={interview.name}
                      onChange={(e) => updateInterview(index, 'name', e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-2xl text-slate-900 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1 ml-1">O que essa pessoa compraria?</label>
                    <textarea 
                      required
                      placeholder="Ex: Ela disse que sente falta de um lugar que entregue frutas cortadas pela manhã..."
                      value={interview.feedback}
                      onChange={(e) => updateInterview(index, 'feedback', e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-2xl text-slate-900 focus:ring-2 focus:ring-indigo-500 outline-none transition-all h-24 resize-none"
                    />
                  </div>
                </div>
              </div>
            ))}
          </form>

          <div className="mt-8 flex gap-4">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 py-4 bg-slate-100 text-slate-600 font-bold rounded-2xl hover:bg-slate-200 transition-all"
            >
              Cancelar
            </button>
            <button 
              type="submit"
              disabled={!isFormValid}
              onClick={handleSubmit}
              className={`flex-[2] py-4 font-bold rounded-2xl shadow-lg transition-all active:scale-95 ${
                isFormValid 
                  ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-200' 
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              Finalizar Missão (+4 XP)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MissionModal;
