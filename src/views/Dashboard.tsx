import React from 'react';
import { Leaf, CheckSquare, Calendar, TrendingUp } from 'lucide-react';
import { Plant, Task, GrowEvent } from '../types';
import { StatsCard } from '../components/Dashboard/StatsCard';
import { RecentActivity } from '../components/Dashboard/RecentActivity';
import { UpcomingTasks } from '../components/Dashboard/UpcomingTasks';
import { CalendarBanner } from '../components/Dashboard/CalendarBanner';

interface DashboardProps {
  plants: Plant[];
  tasks: Task[];
  events: GrowEvent[];
  feedSchedule?: any[];
  onTaskComplete: (task: Task) => void;
  onTabChange: (tab: string) => void; // New prop for tab navigation
}

export const Dashboard: React.FC<DashboardProps> = ({ plants, tasks, events, feedSchedule = [], onTaskComplete, onTabChange }) => {
  const activeStagesCount = {
    flowering: plants.filter(p => p.stage === 'flowering').length,
    vegetative: plants.filter(p => p.stage === 'vegetative').length,
    seedling: plants.filter(p => p.stage === 'seedling').length,
  };

  const pendingTasks = tasks.filter(task => task.status === 'pending').length;
  const completedTasks = tasks.filter(task => task.status === 'completed').length;
  const healthyPlants = plants.filter(p => p.health === 'excellent' || p.health === 'good').length;

  return (
    <div className="p-4 pb-20 space-y-6">
      {/* Quick Actions */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button 
            onClick={() => onTabChange('plants')} // Navigate to PlantsView
            className="bg-gradient-to-br from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white p-4 rounded-xl transition-all duration-300 flex flex-col items-center space-y-2 shadow-lg hover:shadow-green-500/25 hover:scale-105 transform"
          >
            <Leaf size={24} />
            <span className="text-sm font-medium">MyGrow</span>
          </button>
          
          <button 
            onClick={() => onTabChange('tasks')} // Navigate to TasksView
            className="bg-gradient-to-br from-blue-500 to-cyan-600 hover:from-blue-400 hover:to-cyan-500 text-white p-4 rounded-xl transition-all duration-300 flex flex-col items-center space-y-2 shadow-lg hover:shadow-blue-500/25 hover:scale-105 transform"
          >
            <CheckSquare size={24} />
            <span className="text-sm font-medium">New Task</span>
          </button>
          
          <button 
            onClick={() => onTabChange('schedule')} // Navigate to ScheduleView
            className="bg-gradient-to-br from-purple-500 to-pink-600 hover:from-purple-400 hover:to-pink-500 text-white p-4 rounded-xl transition-all duration-300 flex flex-col items-center space-y-2 shadow-lg hover:shadow-purple-500/25 hover:scale-105 transform"
          >
            <Calendar size={24} />
            <span className="text-sm font-medium">Schedule Feed</span>
          </button>
          
          <button 
            onClick={() => onTabChange('analytics')} // Navigate to AnalyticsView
            className="bg-gradient-to-br from-orange-500 to-red-600 hover:from-orange-400 hover:to-red-500 text-white p-4 rounded-xl transition-all duration-300 flex flex-col items-center space-y-2 shadow-lg hover:shadow-orange-500/25 hover:scale-105 transform"
          >
            <TrendingUp size={24} />
            <span className="text-sm font-medium">View Analytics</span>
          </button>
        </div>
      </div>

      {/* Calendar Banner */}
      <CalendarBanner tasks={tasks} feedSchedule={feedSchedule} />

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Plants"
          value={plants.length}
          icon={Leaf}
          change={`${healthyPlants}/${plants.length} healthy`}
          changeType="increase"
        />
        
        <StatsCard
          title="Flowering"
          value={activeStagesCount.flowering}
          icon={Leaf}
          change={`${Math.round((activeStagesCount.flowering / Math.max(plants.length, 1)) * 100)}% of total`}
          changeType="neutral"
        />
        
        <StatsCard
          title="Pending Tasks"
          value={pendingTasks}
          icon={CheckSquare}
          change={`${completedTasks} completed this week`}
          changeType="decrease"
        />
        
        <StatsCard
          title="Growth Score"
          value="87%"
          icon={TrendingUp}
          change="+5% from last week"
          changeType="increase"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <RecentActivity events={events} />
        
        {/* Upcoming Tasks */}
        <UpcomingTasks tasks={tasks} onTaskComplete={onTaskComplete} />
      </div>
    </div>
  );
};
