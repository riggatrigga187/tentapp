import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Plant, Task, FeedSchedule, GrowEvent, Tent } from '../types';
import { useAuth } from './useAuth';

export const useSupabaseData = () => {
  const { user } = useAuth();
  const [plants, setPlantsData] = useState<Plant[]>([]);
  const [tasks, setTasksData] = useState<Task[]>([]);
  const [feedSchedule, setFeedScheduleData] = useState<FeedSchedule[]>([]);
  const [growEvents, setGrowEventsData] = useState<GrowEvent[]>([]);
  const [tents, setTentsData] = useState<Tent[]>([]);
  const [loading, setLoading] = useState(true);

  // Load user data from Supabase
  useEffect(() => {
    if (!user) {
      // Clear data when user logs out
      setPlantsData([]);
      setTasksData([]);
      setFeedScheduleData([]);
      setGrowEventsData([]);
      setTentsData([]);
      setLoading(false);
      return;
    }

    const loadUserData = async () => {
      try {
        setLoading(true);

        // Load all user data in parallel
        const [plantsRes, tasksRes, feedRes, eventsRes, tentsRes] = await Promise.all([
          supabase.from('plants').select('*').eq('user_id', user.id),
          supabase.from('tasks').select('*').eq('user_id', user.id),
          supabase.from('feed_schedules').select('*').eq('user_id', user.id),
          supabase.from('grow_events').select('*').eq('user_id', user.id),
          supabase.from('tents').select('*').eq('user_id', user.id)
        ]);

        if (plantsRes.error) throw plantsRes.error;
        if (tasksRes.error) throw tasksRes.error;
        if (feedRes.error) throw feedRes.error;
        if (eventsRes.error) throw eventsRes.error;
        if (tentsRes.error) throw tentsRes.error;

        setPlantsData(plantsRes.data || []);
        setTasksData(tasksRes.data || []);
        setFeedScheduleData(feedRes.data || []);
        setGrowEventsData(eventsRes.data || []);
        setTentsData(tentsRes.data || []);

        // If no tents exist, create default ones
        if (!tentsRes.data || tentsRes.data.length === 0) {
          await createDefaultTents();
        }
      } catch (error) {
        console.error('Error loading user data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadUserData();
  }, [user]);

  const createDefaultTents = async () => {
    if (!user) return;

    const defaultTents = [
      {
        user_id: user.id,
        name: 'Main Tent',
        type: 'indoor',
        size: '4x4',
        temperature: 72,
        humidity: 55,
        light_schedule: '18/6'
      },
      {
        user_id: user.id,
        name: 'Flowering Room',
        type: 'indoor',
        size: '4x8',
        temperature: 68,
        humidity: 45,
        light_schedule: '12/12'
      }
    ];

    const { data, error } = await supabase
      .from('tents')
      .insert(defaultTents)
      .select();

    if (!error && data) {
      setTentsData(data);
    }
  };

  // CRUD operations for plants
  const addPlant = async (plantData: Omit<Plant, 'id'>) => {
    if (!user) return;

    const { data, error } = await supabase
      .from('plants')
      .insert({
        ...plantData,
        user_id: user.id,
        tent_id: plantData.tentId,
        planted_date: plantData.plantedDate,
        expected_harvest_date: plantData.expectedHarvestDate,
        final_yield: plantData.finalYield,
        yield_unit: plantData.yieldUnit,
        harvest_date: plantData.harvestDate,
        last_watered: plantData.lastWatered,
        last_fed: plantData.lastFed,
        days_in_stage: plantData.daysInStage
      })
      .select()
      .single();

    if (!error && data) {
      setPlantsData(prev => [...prev, data]);
    }
    return { data, error };
  };

  const updatePlant = async (plant: Plant) => {
    if (!user) return;

    const { data, error } = await supabase
      .from('plants')
      .update({
        name: plant.name,
        strain: plant.strain,
        stage: plant.stage,
        tent_id: plant.tentId,
        planted_date: plant.plantedDate,
        expected_harvest_date: plant.expectedHarvestDate,
        photos: plant.photos,
        notes: plant.notes,
        final_yield: plant.finalYield,
        yield_unit: plant.yieldUnit,
        harvest_date: plant.harvestDate,
        health: plant.health,
        height: plant.height,
        last_watered: plant.lastWatered,
        last_fed: plant.lastFed,
        days_in_stage: plant.daysInStage
      })
      .eq('id', plant.id)
      .eq('user_id', user.id)
      .select()
      .single();

    if (!error && data) {
      setPlantsData(prev => prev.map(p => p.id === plant.id ? data : p));
    }
    return { data, error };
  };

  const removePlant = async (plantId: string) => {
    if (!user) return;

    const { error } = await supabase
      .from('plants')
      .delete()
      .eq('id', plantId)
      .eq('user_id', user.id);

    if (!error) {
      setPlantsData(prev => prev.filter(p => p.id !== plantId));
      // Also remove related events and tasks
      setGrowEventsData(prev => prev.filter(e => e.plantId !== plantId));
      setTasksData(prev => prev.filter(t => t.plantId !== plantId));
    }
    return { error };
  };

  // CRUD operations for tasks
  const addTask = async (taskData: Omit<Task, 'id'>) => {
    if (!user) return;

    const { data, error } = await supabase
      .from('tasks')
      .insert({
        ...taskData,
        user_id: user.id,
        plant_id: taskData.plantId,
        tent_id: taskData.tentId,
        due_date: taskData.dueDate,
        assigned_to: taskData.assignedTo,
        created_at: taskData.createdAt,
        completed_at: taskData.completedAt
      })
      .select()
      .single();

    if (!error && data) {
      setTasksData(prev => [...prev, data]);
    }
    return { data, error };
  };

  const updateTask = async (task: Task) => {
    if (!user) return;

    const { data, error } = await supabase
      .from('tasks')
      .update({
        title: task.title,
        description: task.description,
        type: task.type,
        priority: task.priority,
        status: task.status,
        due_date: task.dueDate,
        plant_id: task.plantId,
        tent_id: task.tentId,
        assigned_to: task.assignedTo,
        completed_at: task.completedAt
      })
      .eq('id', task.id)
      .eq('user_id', user.id)
      .select()
      .single();

    if (!error && data) {
      setTasksData(prev => prev.map(t => t.id === task.id ? data : t));
    }
    return { data, error };
  };

  // CRUD operations for feed schedules
  const addFeedSchedule = async (scheduleData: FeedSchedule) => {
    if (!user) return;

    const { data, error } = await supabase
      .from('feed_schedules')
      .insert({
        ...scheduleData,
        user_id: user.id,
        plant_id: scheduleData.plantId,
        gaia_green_mix: scheduleData.gaiaGreenMix,
        scheduled_date: scheduleData.scheduledDate
      })
      .select()
      .single();

    if (!error && data) {
      setFeedScheduleData(prev => [...prev, data]);
    }
    return { data, error };
  };

  // CRUD operations for grow events
  const addGrowEvent = async (eventData: Omit<GrowEvent, 'id'>) => {
    if (!user) return;

    const { data, error } = await supabase
      .from('grow_events')
      .insert({
        ...eventData,
        user_id: user.id,
        plant_id: eventData.plantId
      })
      .select()
      .single();

    if (!error && data) {
      setGrowEventsData(prev => [...prev, data]);
    }
    return { data, error };
  };

  return {
    plants,
    tasks,
    feedSchedule,
    growEvents,
    tents,
    loading,
    addPlant,
    updatePlant,
    removePlant,
    addTask,
    updateTask,
    addFeedSchedule,
    addGrowEvent
  };
};
