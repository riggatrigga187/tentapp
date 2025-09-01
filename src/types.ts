import { Tent } from './types';

export interface Plant {
  id: string;
  name: string;
  strain: string;
  stage: 'seed' | 'seedling' | 'vegetative' | 'flowering' | 'harvested';
  tentId: string;
  plantedDate: string;
  expectedHarvestDate?: string;
  photos: string[];
  notes?: string;
  health: 'excellent' | 'good' | 'fair' | 'poor';
  height: number;
  lastWatered?: string;
  lastFed?: string;
  daysInStage: number;
}

export interface GrowEvent {
  id: string;
  plantId: string;
  type: 'stage_change' | 'training' | 'watering' | 'photo';
  description: string;
  date: string;
  data?: any;
  photos?: string[];
}

export interface Task {
  id: string;
  title: string;
  description: string;
  type: 'watering' | 'feeding' | 'training' | 'maintenance';
  priority: 'high' | 'medium' | 'low';
  status: 'pending' | 'in-progress' | 'completed';
  dueDate: string;
  plantId?: string;
  tentId?: string;
  assignedTo: string;
  createdAt: string;
}

export interface FeedSchedule {
  id: string;
  plantId: string;
  week: number;
  gaiaGreenMix: {
    allPurpose: number;
    powerBloom: number;
  };
  supplements: string[];
  ph: number;
  ec: number;
  scheduledDate: string;
  completed: boolean;
}

export interface Tent {
  id: string;
  name: string;
  type: 'indoor' | 'outdoor';
  size: string;
  plants: string[];
  temperature: number;
  humidity: number;
  lightSchedule: string;
  lastUpdated: string;
}
