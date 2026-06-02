// 能源站数据类型定义

export interface EnergyData {
  timestamp: string;
  coolingLoad: number;
  heatingLoad: number;
  powerConsumption: number;
  efficiency: number;
  temperature: number;
  humidity: number;
}

export interface EquipmentStatus {
  id: string;
  name: string;
  type: 'chiller' | 'boiler' | 'pump' | 'valve' | 'sensor';
  status: 'running' | 'standby' | 'maintenance' | 'fault';
  load: number;
  runtime: number;
  lastMaintenance: string;
  health: number;
}

export interface AlertItem {
  id: string;
  level: 'critical' | 'warning' | 'info';
  title: string;
  description: string;
  timestamp: string;
  category: 'equipment' | 'energy' | 'safety' | 'efficiency';
  status: 'unread' | 'read' | 'resolved';
  aiSuggestion?: string;
}

export interface AIInsight {
  id: string;
  type: 'optimization' | 'prediction' | 'anomaly' | 'recommendation';
  title: string;
  content: string;
  confidence: number;
  potentialSaving: number;
  timestamp: string;
}

export interface EnergyReport {
  period: string;
  totalConsumption: number;
  cost: number;
  efficiency: number;
  savings: number;
  comparison: {
    lastPeriod: number;
    lastYear: number;
  };
}

export interface DashboardStats {
  currentLoad: number;
  todayConsumption: number;
  efficiency: number;
  activeAlerts: number;
  costToday: number;
  co2Saved: number;
}

export type Theme = 'light' | 'dark';
