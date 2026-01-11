
import React, { useState, useMemo, useEffect } from 'react';
import { OpportunityType, UserProgress } from '../types';
import { searchLocalDemands, getCitiesByRegion, getCityNeighborhoods } from '../services/geminiService';
import TypewriterTooltip from './TypewriterTooltip';

interface RadarProps {
  savedIds: string[];
  selectedCity?: string;
  selectedNeighborhood?: string;
  selectedRegion?: string;
  onToggleSave: (id: string) => void;
  onPin: (id: string) => void;
  onSelectForBuilder: (context: string) => void;
  onUpdateRegion: (region: string) => void;
  onUpdateCity: (city: string) => void;
  onUpdateNeighborhood: (neighborhood: string) => void;
}

interface ParsedInsight {
  title: string;
  description: string;
  icon: string;
}

const PE_REGIONS = [
  "Região Metropolitana do Recife", "Mata Norte", "Mata Sul", "Agreste Setentrional", "Agreste Central", "Agreste Meridional", "Sertão do Pajeú", "Sertão de Itaparica", "Sertão Central", "Sertão do Araripe", "Sertão do São Francisco"
];

const getIconForOpportunity = (title: string, desc: string): string => {
  const text = (title + ' ' + desc).toLowerCase();
  if (text.includes('comida') || text.includes('lanche') || text.includes('alimento') || text.includes('doce')) return '🍕';
  if (text.includes('limpeza') || text.includes('faxina') || text.includes('lavar')) return '🧹';
  if (text.includes('conserto') || text.includes('reparo') || text.includes('técnico')) return '🛠️';
  if (text.includes('aula') || text.includes('ensino') || text.includes('curso')) return '📚';
  if (text.includes('pet') || text.includes('animal')) return '🐾';
  if (text.includes('beleza') || text.includes('cabelo') || text.includes('estética')) return '💅';
  if (text.includes('entrega') || text.includes('delivery')) return '🛵';
  if (text.includes('digital') || text.includes('internet') || text.includes('social')) return '🌐';
  if (text.includes('venda') || text.includes('loja') || text.includes('comércio')) return '🛍️';
  return '💡';
};

const Radar: React.FC<RadarProps> = ({ 
  selectedCity, 
  selectedNeighborhood, 
  selectedRegion,
  onSelectForBuilder,
  onUpdateRegion,
  onUpdateCity,
  onUpdateNeighborhood
}) => {
  const [aiInsights, setAiInsights] = useState<{ text: string, links: any[] } | null>(null);
  const [loadingInsights, setLoadingInsights] = useState(false);
  const [cities, setCities] = useState<string[]>([]);
  const [neighborhoods, setNeighborhoods] = useState<string[]>([]);
  const [loadingCities, setLoadingCities] = useState(false);
  const [loadingNeighborhoods, setLoadingNeighborhoods] = useState(false);

  useEffect(() => {
    if (selectedRegion) {
      setLoadingCities(true);
      getCitiesByRegion(selectedRegion).then(list => {
        setCities(list);
        setLoadingCities(false);
      });
    } else {
      setCities([]);
    }
  }, [selectedRegion]);

  useEffect(() => {
    if (selectedCity) {
      setLoadingNeighborhoods(true);
      getCityNeighborhoods(selectedCity).then(list => {
        setNeighborhoods(list);
        setLoadingNeighborhoods(false);
      });
    } else {
      setNeighborhoods([]);
    }
  }, [selectedCity]);

  const handleStartScan = async () => {
    if (selectedCity && selectedNeighborhood) {
      setLoadingInsights(true);
      const insights = await searchLocalDemands(selectedCity, selectedNeighborhood);
      if (insights) setAiInsights(insights);
      setLoadingInsights(false);
    }
  };

  const parsedInsights = useMemo(() => {
    if (!aiInsights?.text) return [];
    const regex = /\*\*(.*?)\*\*(.*?)(?=\*\*|$)/gs;
    const matches: ParsedInsight[] = [];
    let match;
    while ((match = regex.exec(aiInsights.text)) !== null) {
      const title = match[1].trim();
      const description = match[2].trim();
      matches.push({ 
        title, 
        description,
        icon: getIconForOpportunity(title, description)
      });
    }
    return matches.slice(0, 10);
  }, [aiInsights]);

  return (
    <div className="relative min-h-screen pb-20 space-y-12 animate-in slide-in-from-right duration-500">
      <style>{`
        @keyframes sonar {
          0% { transform: scale(0.1); opacity: 0.8; }
          100% { transform: scale(2); opacity: 0; }
        }
        .sonar-circle {
          animation: sonar 3s infinite cubic-bezier(0, 0.5, 0.5, 1);
        }
        .sonar-circle:nth-child(2) { animation-delay: 1s; }
        .sonar-circle:nth-child(3) { animation-delay: 2s; }
      `}</style>

      <header className="space-y-8">
        <div className="border-b border-slate-200 dark:border-slate-800 pb-10">
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tighter leading-none mb-4">
            Comece a sua busca:
          </h2>
          <p className="text-slate-500 font-bold text-lg">
            Vamos pesquisar seu bairro por varredura.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="premium-card p-6 rounded-[32px]">
            <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">1. Região</label>
            <select 
              value={selectedRegion || ""}
              onChange={(e) => onUpdateRegion(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800 p-3 rounded-xl border border-slate-200 dark:border-slate-700 font-bold text-sm outline-none appearance-none cursor-pointer"
            >
              <option value="" disabled>Escolher Região</option>
              {PE_REGIONS.map(reg => <option key={reg} value={reg}>{reg}</option>)}
            </select>
          </div>

          <div className={`premium-card p-6 rounded-[32px] transition-opacity ${!selectedRegion ? 'opacity-40 grayscale' : 'opacity-100'}`}>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">2. Cidade</label>
            <select 
              disabled={!selectedRegion || loadingCities}
              value={selectedCity || ""}
              onChange={(e) => onUpdateCity(e.target.value)}
              className={`w-full p-3 rounded-xl border font-bold text-sm outline-none appearance-none cursor-pointer ${!selectedRegion ? 'bg-slate-200 border-slate-300' : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'}`}
            >
              <option value="" disabled>{loadingCities ? 'Carregando...' : 'Escolher Cidade'}</option>
              {cities.map(city => <option key={city} value={city}>{city}</option>)}
            </select>
          </div>

          <div className={`premium-card p-6 rounded-[32px] transition-opacity ${!selectedCity ? 'opacity-40 grayscale' : 'opacity-100'}`}>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">3. Bairro</label>
            <select 
              disabled={!selectedCity || loadingNeighborhoods}
              value={selectedNeighborhood || ""}
              onChange={(e) => onUpdateNeighborhood(e.target.value)}
              className={`w-full p-3 rounded-xl border font-bold text-sm outline-none appearance-none cursor-pointer ${!selectedCity ? 'bg-slate-200 border-slate-300' : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'}`}
            >
              <option value="" disabled>{loadingNeighborhoods ? 'Carregando...' : 'Escolher Bairro'}</option>
              {neighborhoods.map(nb => <option key={nb} value={nb}>{nb}</option>)}
            </select>
          </div>

          <div className="flex items-end">
            <button 
              onClick={handleStartScan}
              disabled={!selectedNeighborhood || loadingInsights}
              className={`w-full py-4 rounded-[32px] font-black uppercase tracking-widest text-sm transition-all shadow-xl active:scale-95 ${!selectedNeighborhood ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-indigo-600 text-white hover:bg-slate-900 shadow-indigo-500/20'}`}
            >
              {loadingInsights ? 'Varrendo...' : 'Explorar 📡'}
            </button>
          </div>
        </div>
      </header>

      {loadingInsights ? (
        <div className="flex flex-col items-center justify-center py-24 space-y-12">
          <div className="relative w-48 h-48 flex items-center justify-center">
            <div className="absolute inset-0 border-4 border-indigo-500 rounded-full sonar-circle"></div>
            <div className="absolute inset-0 border-4 border-indigo-500 rounded-full sonar-circle"></div>
            <div className="absolute inset-0 border-4 border-indigo-500 rounded-full sonar-circle"></div>
            <div className="w-4 h-4 bg-indigo-500 rounded-full z-10 shadow-[0_0_20px_#6366f1]"></div>
            <div className="absolute top-1/2 left-1/2 w-24 h-1 bg-gradient-to-r from-indigo-500/0 to-indigo-500 origin-left animate-[spin_2s_linear_infinite]"></div>
          </div>
          <div className="text-center">
            <h3 className="text-2xl font-black uppercase tracking-widest text-indigo-500 mb-2">Varredura em Curso</h3>
            <p className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.3em]">IA Conectada ao Google Maps</p>
          </div>
        </div>
      ) : parsedInsights.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {parsedInsights.map((insight, idx) => (
            <div 
              key={idx}
              onClick={() => onSelectForBuilder(`${insight.title}: ${insight.description}`)}
              className="premium-card p-8 rounded-[40px] group cursor-pointer relative overflow-hidden"
            >
               <div className="absolute -right-8 -top-8 w-32 h-32 bg-indigo-500/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
               <div className="w-16 h-16 bg-indigo-500/10 text-3xl flex items-center justify-center rounded-2xl mb-8 group-hover:scale-110 transition-transform shadow-sm">
                  {insight.icon}
               </div>
               <h4 className="font-extrabold text-xl text-slate-900 dark:text-white mb-4 group-hover:text-indigo-500 transition-colors leading-tight">
                 {insight.title}
               </h4>
               <p className="text-slate-500 text-sm font-medium leading-relaxed line-clamp-4">
                 {insight.description}
               </p>
               <div className="mt-8 pt-8 border-t border-slate-50 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">IA Recomendada</span>
                  <span className="text-indigo-600 font-bold text-xs uppercase tracking-widest group-hover:translate-x-2 transition-transform">Ver Detalhes →</span>
               </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-32 flex flex-col items-center justify-center opacity-40">
           <div className="text-8xl mb-8 grayscale">📡</div>
           <p className="text-slate-500 font-black uppercase tracking-widest text-center">
             Aguardando seleção de território<br/>
             <span className="text-[10px] font-bold tracking-[0.3em] text-slate-400">Varredura inativa</span>
           </p>
        </div>
      )}
    </div>
  );
};

export default Radar;
