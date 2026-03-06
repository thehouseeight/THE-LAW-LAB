export enum ViewState {
  LANDING = 'LANDING',
  DASHBOARD = 'DASHBOARD',
  NINJA_CHAT = 'NINJA_CHAT',
  LAWSUIT_GENERATOR = 'LAWSUIT_GENERATOR',
  FINANCIAL_INTEL = 'FINANCIAL_INTEL'
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isStreaming?: boolean;
}

export interface CaseStat {
  id: string;
  category: string;
  count: number;
  trend: number; // percentage
}

export interface LawsuitDraft {
  plaintiff: string;
  defendant: string;
  jurisdiction: string;
  claimType: string;
  damages: number;
  summary: string;
}

export interface FinancialNode {
  id: string;
  name: string;
  type: 'Bank' | 'Offshore' | 'Crypto' | 'Casino' | 'Regulatory';
  riskScore: number; // 0-100
  connections: number;
}