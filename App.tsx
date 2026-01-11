
import React, { useState, useEffect } from 'react';
import { AppView, UserProgress, SavedIdea, Activity, Opportunity } from './types';
import Sidebar from './components/Sidebar';
import Home from './components/Home';
import Radar from './components/Radar';
import Academy from './components/Academy';
import Builder from './components/Builder';
import Auth from './components/Auth';
import Onboarding from './components/Onboarding';
import SectionIntro, { SectionType } from './components/SectionIntro';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [activeSectionIntro, setActiveSectionIntro] = useState<SectionType | null>(null);
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [builderContext, setBuilderContext] = useState<string | null>(null);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('impulso_theme');
    return savedTheme === 'dark';
  });
  
  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('impulso_progress');
    return saved ? JSON.parse(saved) : { 
      xp: 0, 
      level: 1, 
      name: 'Iniciante', 
      selectedRegion: '',
      selectedCity: '',
      selectedNeighborhood: '',
      savedOpportunities: [], 
      activities: [] 
    };
  });

  const [savedIdeas, setSavedIdeas] = useState<SavedIdea[]>(() => {
    const saved = localStorage.getItem('impulso_ideas');
    return saved ? JSON.parse(saved) : [];
  });

  const opportunitiesMock: Opportunity[] = [
    {
      id: '1',
      type: 'Serviço',
      title: 'Passeador de Cães',
      distance: 1.2,
      description: 'Alta demanda local detectada.',
      icon: '🐾',
      color: 'bg-orange-100 text-orange-600',
      marketInsight: 'Mercado em crescimento.',
      challengeDetails: 'O maior desafio é a CONFIANÇA.',
      tip: 'Comece com amigos.'
    }
  ];

  useEffect(() => {
    const authStatus = localStorage.getItem('impulso_logged_in');
    if (authStatus === 'true') {
      setIsLoggedIn(true);
      if (localStorage.getItem('impulso_hide_onboarding') !== 'true') setShowOnboarding(true);
    }
  }, []);

  useEffect(() => { localStorage.setItem('impulso_progress', JSON.stringify(progress)); }, [progress]);
  useEffect(() => { localStorage.setItem('impulso_ideas', JSON.stringify(savedIdeas)); }, [savedIdeas]);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
    }
    localStorage.setItem('impulso_theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(prev => !prev);

  const getTitleForLevel = (level: number) => {
    if (level <= 20) return 'Iniciante';
    if (level <= 40) return 'Desafiante';
    if (level <= 60) return 'Explorador';
    if (level <= 80) return 'Empreendedor';
    return 'Mestre Empreendedor';
  };

  const handleLogin = (name: string, email: string) => {
    setProgress(prev => ({ 
      ...prev, 
      displayName: name, 
      name: getTitleForLevel(prev.level), 
      email 
    }));
    setIsLoggedIn(true);
    localStorage.setItem('impulso_logged_in', 'true');
    if (localStorage.getItem('impulso_hide_onboarding') !== 'true') {
      setShowOnboarding(true);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('impulso_logged_in');
  };

  const handleViewChange = (view: AppView) => {
    const introKey = `impulso_hide_intro_${view}`;
    if (view !== 'home' && localStorage.getItem(introKey) !== 'true') {
      setActiveSectionIntro(view as SectionType);
    }
    setCurrentView(view);
    if (view !== 'builder') setBuilderContext(null);
  };

  const handleUpdateRegion = (region: string) => {
    setProgress(prev => ({ ...prev, selectedRegion: region, selectedCity: '', selectedNeighborhood: '' }));
  };

  const handleUpdateCity = (city: string) => {
    setProgress(prev => ({ ...prev, selectedCity: city, selectedNeighborhood: '' }));
  };

  const handleUpdateNeighborhood = (neighborhood: string) => {
    setProgress(prev => ({ ...prev, selectedNeighborhood: neighborhood }));
  };

  const handleRadarInsightClick = (context: string) => {
    setBuilderContext(context);
    setCurrentView('builder');
  };

  const addActivity = (title: string, details: string, type: Activity['type'], xp: number) => {
    const newActivity: Activity = {
      id: crypto.randomUUID(),
      type,
      title,
      details,
      date: new Date().toLocaleDateString('pt-BR'),
      xpEarned: xp
    };

    setProgress(prev => {
      let newXp = prev.xp + xp;
      let newLevel = prev.level;
      const threshold = 20;

      while (newXp >= threshold && newLevel < 100) {
        newXp -= threshold;
        newLevel += 1;
      }

      return { 
        ...prev, 
        xp: newXp, 
        level: newLevel, 
        name: getTitleForLevel(newLevel),
        activities: [...prev.activities, newActivity]
      };
    });
  };

  const saveNewIdea = (idea: SavedIdea, isFromRadar: boolean, internalScore: number = 50) => {
    setSavedIdeas(prev => [idea, ...prev]);
    let baseXP = internalScore <= 20 ? 4 : internalScore <= 60 ? 25 : 50;
    const finalXP = isFromRadar ? Math.round(baseXP * 1.5) : baseXP;
    addActivity(idea.slogan, 'Ideia validada pelo Mentor IA.', 'idea', finalXP);
    if (isFromRadar) setProgress(prev => ({ ...prev, pinnedOpportunityId: undefined }));
  };

  const renderView = () => {
    switch (currentView) {
      case 'home': return (
        <Home 
          onNavigate={handleViewChange} 
          savedIdeas={savedIdeas} 
          progress={progress} 
          onCompleteMission={(i) => addActivity('Missão Local', `Validou com ${i.length} pessoas no bairro.`, 'mission', 4)} 
          onUpdateRegion={handleUpdateRegion}
          onUpdateCity={handleUpdateCity}
          onUpdateNeighborhood={handleUpdateNeighborhood}
        />
      );
      case 'radar': return (
        <Radar 
          savedIds={progress.savedOpportunities} 
          selectedCity={progress.selectedCity}
          selectedNeighborhood={progress.selectedNeighborhood}
          selectedRegion={progress.selectedRegion}
          onToggleSave={(id) => setProgress(p => ({...p, savedOpportunities: p.savedOpportunities.includes(id) ? p.savedOpportunities.filter(i=>i!==id) : [...p.savedOpportunities, id]}))} 
          onPin={(id) => { setProgress(p => ({...p, pinnedOpportunityId: id})); setCurrentView('home'); }}
          onSelectForBuilder={handleRadarInsightClick}
          onUpdateRegion={handleUpdateRegion}
          onUpdateCity={handleUpdateCity}
          onUpdateNeighborhood={handleUpdateNeighborhood}
        />
      );
      case 'academy': return <Academy onComplete={(xp) => addActivity('Trilha Academy', 'Concluiu módulo de aprendizado.', 'lesson', xp)} />;
      case 'builder': return (
        <Builder 
          onSaveIdea={saveNewIdea} 
          preSelectedOpportunity={opportunitiesMock.find(o => o.id === progress.pinnedOpportunityId)} 
          preFilledContext={builderContext}
        />
      );
      default: return null;
    }
  };

  if (!isLoggedIn) return <Auth onLogin={handleLogin} />;

  return (
    <div className="flex min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-500 overflow-hidden relative font-['Plus_Jakarta_Sans']">
      {showOnboarding && <Onboarding onClose={(h) => { setShowOnboarding(false); if(h) localStorage.setItem('impulso_hide_onboarding', 'true'); }} />}
      {activeSectionIntro && <SectionIntro type={activeSectionIntro} onClose={(h) => { if(h) localStorage.setItem(`impulso_hide_intro_${activeSectionIntro}`, 'true'); setActiveSectionIntro(null); }} />}
      <Sidebar 
        activeView={currentView} 
        onViewChange={handleViewChange} 
        progress={progress} 
        onLogout={handleLogout} 
        isDarkMode={isDarkMode} 
        toggleTheme={toggleTheme}
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
      />
      <main className="flex-1 overflow-y-auto scrollbar-hide bg-[#f8fafc] dark:bg-slate-950">
        <div className="max-w-6xl mx-auto p-4 md:p-10">{renderView()}</div>
      </main>
    </div>
  );
};

export default App;
