import React from 'react';
import { Clock, AlertCircle, CheckSquare } from 'lucide-react';
import { Task } from '../../types';

interface UpcomingTasksProps {
  tasks: Task[];
  onTaskComplete: (task: Task) => void;
}

export const UpcomingTasks: React.FC<UpcomingTasksProps> = ({ tasks, onTaskComplete }) => {
  const upcomingTasks = tasks
    .filter(task => task.status !== 'completed')
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
    .slice(0, 5);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'text-red-400 bg-red-400/10';
      case 'medium':
        return 'text-yellow-400 bg-yellow-400/10';
      default:
        return 'text-gray-400 bg-gray-400/10';
    }
  };

  const isOverdue = (dueDate: string) => {
    return new Date(dueDate) < new Date();
  };

  const formatDueDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) return 'Today';
    if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow';
    return date.toLocaleDateString();
  };

  return (
    <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-blue-500/10 to-transparent rounded-full translate-y-8 -translate-x-8"></div>
      
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <div className="bg-blue-500/20 p-2 rounded-lg">
            <CheckSquare className="text-blue-400" size={16} />
          </div>
          <h3 className="text-lg font-semibold cannabis-gradient-text">Upcoming Tasks</h3>
        </div>
      </div>
      
      <div className="space-y-3">
        {upcomingTasks.map((task) => (
          <div
            key={task.id}
            className="flex items-center space-x-3 p-4 bg-gradient-to-r from-gray-700/80 to-gray-700/60 rounded-xl border border-gray-600/50 hover:border-gray-500/70 transition-all duration-200"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2">
                <p className="text-white text-sm font-semibold truncate">
                  {task.title}
                </p>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${getPriorityColor(task.priority)} border`}>
                  {task.priority}
                </span>
              </div>
              
              <div className="flex items-center space-x-4 mt-2">
                <span className={`text-xs flex items-center space-x-1 ${
                  isOverdue(task.dueDate) ? 'text-red-300 font-semibold' : 'text-green-300/70'
                }`}>
                  {isOverdue(task.dueDate) && <AlertCircle size={12} />}
                  <Clock size={12} />
                  <span>{formatDueDate(task.dueDate)}</span>
                </span>
                
                {task.status === 'in-progress' && (
                  <span className="text-xs text-blue-300 bg-blue-400/20 px-3 py-1 rounded-full border border-blue-400/30 font-medium">
                    In Progress
                  </span>
                )}
              </div>
            </div>
            
            <button
              onClick={() => onTaskComplete({
                ...task,
                status: 'completed',
                completedAt: new Date().toISOString()
              })}
              className="p-3 text-gray-400 hover:text-green-300 hover:bg-green-400/20 rounded-xl transition-all duration-200 hover:scale-110 transform border border-transparent hover:border-green-400/30"
              title="Mark as complete"
            >
              <CheckSquare size={18} />
            </button>
          </div>
        ))}
        
        {upcomingTasks.length === 0 && (
          <div className="text-center py-8">
            <div className="bg-gray-700/30 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <CheckSquare className="text-gray-500" size={32} />
            </div>
            <p className="text-gray-400 font-medium">No upcoming tasks</p>
            <p className="text-gray-500 text-sm mt-1">All caught up! 🌿</p>
          </div>
        )}
      </div>
    </div>
  );
};
