import { Plant, Tent, Task, FeedSchedule, GrowEvent } from '../types';

export const mockTents: Tent[] = [
  {
    id: '1',
    name: 'Main Tent',
    type: 'indoor',
    size: '4x4',
    plants: [],
    temperature: 72,
    humidity: 55,
    lightSchedule: '18/6',
    lastUpdated: new Date().toISOString()
  },
  {
    id: '2',
    name: 'Flowering Room',
    type: 'indoor',
    size: '4x8',
    plants: [],
    temperature: 68,
    humidity: 45,
    lightSchedule: '12/12',
    lastUpdated: new Date().toISOString()
  },
  {
    id: '3',
    name: 'Outdoor Garden',
    type: 'outdoor',
    size: '10x10',
    plants: [],
    temperature: 75,
    humidity: 60,
    lightSchedule: 'Natural',
    lastUpdated: new Date().toISOString()
  }
];

export const mockPlants: Plant[] = [
  {
    id: '1',
    name: 'Purple Haze #1',
    strain: 'Purple Haze',
    stage: 'flowering',
    tentId: '2',
    plantedDate: '2024-10-01',
    expectedHarvestDate: '2024-12-15',
    photos: ['https://images.pexels.com/photos/7441761/pexels-photo-7441761.jpeg?auto=compress&cs=tinysrgb&w=400'],
    notes: 'Strong growth, excellent branching. Responded well to LST.',
    health: 'excellent',
    height: 85,
    lastWatered: '2024-11-12',
    lastFed: '2024-11-10',
    daysInStage: 35
  },
  {
    id: '2',
    name: 'Green Crack #2',
    strain: 'Green Crack',
    stage: 'vegetative',
    tentId: '1',
    plantedDate: '2024-11-01',
    photos: ['https://images.pexels.com/photos/4506832/pexels-photo-4506832.jpeg?auto=compress&cs=tinysrgb&w=400'],
    notes: 'Fast vegetative growth, very vigorous strain.',
    health: 'good',
    height: 45,
    lastWatered: '2024-11-11',
    lastFed: '2024-11-08',
    daysInStage: 20
  },
  {
    id: '3',
    name: 'White Widow #1',
    strain: 'White Widow',
    stage: 'seedling',
    tentId: '1',
    plantedDate: '2024-11-10',
    photos: ['https://images.pexels.com/photos/1363876/pexels-photo-1363876.jpeg?auto=compress&cs=tinysrgb&w=400'],
    notes: 'Just sprouted, looking healthy.',
    health: 'excellent',
    height: 8,
    lastWatered: '2024-11-12',
    lastFed: '',
    daysInStage: 5
  },
  {
    id: '4',
    name: 'Harvested Plant #1',
    strain: 'Harvested Strain',
    stage: 'harvested',
    tentId: '3',
    plantedDate: '2024-10-15',
    expectedHarvestDate: '2024-11-15',
    photos: ['https://images.pexels.com/photos/7441761/pexels-photo-7441761.jpeg?auto=compress&cs=tinysrgb&w=400'],
    notes: 'Harvested and processed.',
    health: 'excellent',
    height: 95,
    lastWatered: '2024-11-12',
    lastFed: '2024-11-10',
    daysInStage: 35
  }
];

export const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Water Purple Haze #1',
    description: 'Check soil moisture and water if needed',
    type: 'watering',
    priority: 'high',
    status: 'pending',
    dueDate: '2024-11-13',
    plantId: '1',
    tentId: '2',
    assignedTo: 'You',
    createdAt: '2024-11-12'
  },
  {
    id: '2',
    title: 'Feed Green Crack #2',
    description: 'Week 4 vegetative feeding with Gaia Green All Purpose',
    type: 'feeding',
    priority: 'medium',
    status: 'pending',
    dueDate: '2024-11-14',
    plantId: '2',
    tentId: '1',
    assignedTo: 'You',
    createdAt: '2024-11-11'
  },
  {
    id: '3',
    title: 'LST Purple Haze #1',
    description: 'Continue low stress training to improve canopy',
    type: 'training',
    priority: 'medium',
    status: 'in-progress',
    dueDate: '2024-11-13',
    plantId: '1',
    tentId: '2',
    assignedTo: 'You',
    createdAt: '2024-11-10'
  },
  {
    id: '4',
    title: 'Clean tent filters',
    description: 'Replace carbon filter and clean intake fans',
    type: 'maintenance',
    priority: 'low',
    status: 'pending',
    dueDate: '2024-11-15',
    tentId: '1',
    assignedTo: 'You',
    createdAt: '2024-11-12'
  }
];

export const mockFeedSchedule: FeedSchedule[] = [
  {
    id: '1',
    plantId: '1',
    week: 6,
    gaiaGreenMix: {
      allPurpose: 15,
      powerBloom: 30
    },
    supplements: ['CalMag', 'Molasses'],
    ph: 6.2,
    ec: 1.4,
    scheduledDate: '2024-11-14',
    completed: false
  },
  {
    id: '2',
    plantId: '2',
    week: 4,
    gaiaGreenMix: {
      allPurpose: 25,
      powerBloom: 0
    },
    supplements: ['CalMag'],
    ph: 6.5,
    ec: 1.2,
    scheduledDate: '2024-11-14',
    completed: false
  }
];

export const mockGrowEvents: GrowEvent[] = [
  {
    id: '1',
    plantId: '1',
    type: 'stage_change',
    description: 'Switched to flowering stage',
    date: '2024-10-15',
    data: { fromStage: 'vegetative', toStage: 'flowering' }
  },
  {
    id: '2',
    plantId: '1',
    type: 'training',
    description: 'Applied low stress training to main cola',
    date: '2024-11-10',
    photos: ['https://images.pexels.com/photos/7441761/pexels-photo-7441761.jpeg?auto=compress&cs=tinysrgb&w=400']
  },
  {
    id: '3',
    plantId: '2',
    type: 'watering',
    description: 'Watered with pH 6.5 water, 1L',
    date: '2024-11-11',
    data: { amount: '1L', ph: 6.5 }
  },
  {
    id: '4',
    plantId: '3',
    type: 'photo',
    description: 'Growth progress photo - Day 5',
    date: '2024-11-12',
    photos: ['https://images.pexels.com/photos/1363876/pexels-photo-1363876.jpeg?auto=compress&cs=tinysrgb&w=400']
  },
  {
    id: '5',
    plantId: '4',
    type: 'harvest',
    description: 'Harvested and processed',
    date: '2024-11-15',
    data: { harvestDate: '2024-11-15' }
  }
];
