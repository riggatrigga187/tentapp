export interface Plant {
  id: string;
  name: string;
  strain: string;
  stage: 'seed' | 'seedling' | 'vegetative' | 'flowering' | 'harvest';
  tentId: string;
  plantedDate: string;
  expectedHarvestDate?: string;
  photos: string[];
  notes: string;
  health: 'excellent' | 'good' | 'fair' | 'poor';
  height: number;
  lastWatered: string;
  lastFed: string;
  daysInStage: number;
  finalYield?: number;
  yieldUnit?: 'grams' | 'ounces';
  harvestDate?: string;
}

export interface Tent {
  id: string;
  name: string;
  type: 'indoor' | 'outdoor' | 'greenhouse';
  size: string;
  plants: Plant[];
  temperature: number;
  humidity: number;
  lightSchedule: string;
  lastUpdated: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  type: 'watering' | 'feeding' | 'training' | 'harvesting' | 'maintenance' | 'monitoring';
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'in-progress' | 'completed';
  dueDate: string;
  plantId?: string;
  tentId?: string;
  assignedTo: string;
  createdAt: string;
  completedAt?: string;
}

export interface FeedSchedule {
  id: string;
  plantId: string;
  week: number;
  gaiaGreenMix: {
    allPurpose: number; // grams per gallon
    powerBloom: number; // grams per gallon
  };
  supplements: string[];
  ph: number;
  ec: number;
  scheduledDate: string;
  completed: boolean;
}

export interface GrowEvent {
  id: string;
  plantId: string;
  type: 'stage_change' | 'watering' | 'feeding' | 'training' | 'photo' | 'note';
  description: string;
  date: string;
  photos?: string[];
  data?: any;
}
