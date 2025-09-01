import React from 'react';
import { Calendar, Clock, Droplet, Leaf, AlertCircle } from 'lucide-react';
import { Task, FeedSchedule } from '../../types';

interface CalendarBannerProps {
  tasks: Task[];
  feedSchedule: FeedSchedule[];
}

export const CalendarBanner: React.FC<CalendarBannerProps> = ({ tasks, feedSchedule }) => {
  const today = new Date();
  const todayString = today.toISOString().split('T')[0];
  
  // Get today's tasks
  const todaysTasks = tasks.filter(task => 
    task.dueDate === todayString && task.status !== 'completed'
  );
  
  // Get today's feeds
  const todaysFeeds = feedSchedule.filter(feed => 
    feed.scheduledDate === todayString && !feed.completed
  );
  
  // Get overdue items
  const overdueTasks = tasks.filter(task => 
    new Date(task.dueDate) < today && task.status !== 'completed'
  );
  
  // Get tasks for the next 7 days
  const next7DaysTasks = tasks.filter(task => {
    const taskDate = new Date(task.dueDate);
    const next7Days = new Date(today);
    next7Days.setDate(next7Days.getDate() + 7);
    return taskDate >= today && taskDate < next7Days;
  });

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getTaskIcon = (type: string) => {
    switch (type) {
      case 'watering':
        return Droplet;
      case 'feeding':
        return Leaf;
      default:
        return Clock;
    }
  };

  return (
    <div className="bg-gradient-to-r from-green-900/80 via-emerald-800/60 to-teal-900/80 rounded-xl p-6 border border-green-700/50 mb-6 backdrop-blur-sm relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-2 right-2 text-6xl">🌿</div>
        <div className="absolute bottom-2 left-2 text-4xl">🍃</div>
      </div>
      
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-3">
          <div className="bg-green-500/20 p-3 rounded-xl border border-green-400/30 cannabis-glow">
            <Calendar className="text-green-300" size={20} />
          </div>
          <div>
            <h2 className="text-lg font-bold cannabis-gradient-text">Upcoming Schedule</h2>
            <p className="text-green-200/80 text-sm">Next 7 days</p>
          </div>
        </div>
        
        {overdueTasks.length > 0 && (
          <div className="flex items-center space-x-1 bg-red-500/20 px-3 py-2 rounded-xl border border-red-400/30">
            <AlertCircle className="text-red-400" size={12} />
            <span className="text-red-300 text-xs font-medium">
              {overdueTasks.length} overdue
            </span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-7 gap-2">
        {/* Task days */}
        {Array.from({ length: 7 }, (_, i) => {
          const date = new Date(today);
          date.setDate(date.getDate() + i);
          const dateString = date.toISOString().split('T')[0];
          const tasksForDate = next7DaysTasks.filter(task => task.dueDate === dateString);
          const dayOfWeek = date.toLocaleDateString('en-US', { weekday: 'short' });
          const dayOfMonth = date.getDate();
          const isToday = dateString === todayString;
          
          return (
            <div key={dateString} className="flex flex-col items-center space-y-1">
              {/* Day Icon */}
              <div className={`w-14 h-14 rounded-xl flex flex-col items-center justify-center border-2 transition-all duration-300 ${
                isToday 
                  ? 'bg-gradient-to-br from-green-400 to-emerald-500 border-green-300 text-white shadow-lg shadow-green-500/30' 
                  : tasksForDate.length > 0 
                    ? 'bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border-blue-400/50 text-blue-300 hover:border-blue-300' 
                    : 'bg-gradient-to-br from-gray-700 to-gray-800 border-gray-600 text-gray-400 hover:border-gray-500'
              }`}>
                <span className="text-xs font-semibold leading-none">{dayOfWeek}</span>
                <span className="text-lg font-bold leading-none">{dayOfMonth}</span>
              </div>
              
              {/* Task Indicators */}
              <div className="flex flex-wrap justify-center gap-1 min-h-[24px] max-w-[56px]">
                {tasksForDate.length > 0 ? (
                  <>
                    {tasksForDate.slice(0, 3).map((task) => {
                      const TaskIcon = getTaskIcon(task.type);
                      return (
                        <div key={task.id} className="w-4 h-4 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center shadow-sm">
                          <TaskIcon className="text-white" size={8} />
                        </div>
                      );
                    })}
                    {tasksForDate.length > 3 && (
                      <div className="w-4 h-4 bg-gradient-to-br from-gray-400 to-gray-500 rounded-full flex items-center justify-center shadow-sm">
                        <span className="text-white text-xs font-bold leading-none">+</span>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="w-4 h-4"></div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
