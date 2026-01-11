
export type AppView = 'home' | 'radar' | 'academy' | 'builder';

export type AuthMode = 'login' | 'signup' | 'forgot_password';

export type OpportunityType = 'Serviço' | 'Venda' | 'Oportunidade';

export interface Opportunity {
  id: string;
  type: OpportunityType;
  title: string;
  distance: number;
  description: string;
  icon: string;
  color: string;
  challengeDetails: string;
  marketInsight: string;
  tip: string;
  difficulty?: 'Iniciante' | 'Intermediário' | 'Avançado';
  tags?: string[];
}

export type LessonCategory = 'Finanças' | 'Marketing' | 'Vendas' | 'Gestão';

export interface Lesson {
  id: string;
  title: string;
  description: string;
  content: string[]; // Passos ou tópicos detalhados do mini-curso
  progress: number;
  icon: string;
  color: string;
  category: LessonCategory;
  status: 'not_started' | 'in_progress' | 'completed';
}

export interface BusinessIdea {
  problem: string;
  solution: string;
  customer: string;
}

export interface DetailedPlan {
  execution: string[];
  pricing: {
    method: string;
    suggestedValue: string;
    explanation: string;
  };
  routine: string[];
  growth: string;
}

export interface SavedIdea extends BusinessIdea {
  id: string;
  slogan: string;
  feedback: string;
  steps: string[];
  estimatedValue: string;
  date: string;
  detailedPlan?: DetailedPlan;
}

export interface Activity {
  id: string;
  type: 'mission' | 'lesson' | 'idea';
  title: string;
  details: string;
  date: string;
  xpEarned: number;
}

export interface UserProgress {
  xp: number;
  level: number;
  name: string;
  displayName?: string;
  email?: string;
  selectedRegion?: string;
  selectedCity?: string;
  selectedNeighborhood?: string;
  savedOpportunities: string[];
  pinnedOpportunityId?: string;
  activities: Activity[];
}
