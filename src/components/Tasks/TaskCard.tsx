import React from 'react';
import { Calendar, AlertCircle, Leaf, Droplet, Scissors, Wrench, Eye, CheckSquare, Pencil, Trash } from 'lucide-react';
import { Task } from '../../types';

interface TaskCardProps {
  task: Task;
  onUpdate: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onEdit: (task: Task) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, onUpdate, onDelete, onEdit }) => {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'watering':
        return Droplet;
      case 'feeding':
        return Leaf;
      case 'training':
        return Scissors;
      case 'harvesting':
        return CheckSquare;
      case 'maintenance':
        return Wrench;
      case 'monitoring':
        return Eye;
      default:
        return CheckSquare;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'watering':
        return 'text-blue-400';
      case 'feeding':
        return 'text-green-400';
      case 'training':
        return 'text-yellow-400';
      case 'harvesting':
        return 'text-purple-400';
      case 'maintenance':
        return 'text-gray-400';
      case 'monitoring':
        return 'text-cyan-400';
      default:
        return 'text-gray-400';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'border-red-400 text-red-400';
      case 'medium':
        return 'border-yellow-400 text-yellow-400';
      default:
        return 'border-gray-400 text-gray-400';
    }
  };

  const isOverdue = (dueDate: string) => {
    return new Date(dueDate) < new Date() && task.status !== 'completed';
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

  const handleStatusChange = (newStatus: 'pending' | 'in-progress' | 'completed') => {
    onUpdate({
      ...task,
      status: newStatus,
      completedAt: newStatus === 'completed' ? new Date().toISOString() : undefined
    });
  };

  const handleEdit = () => {
    onEdit(task);
  };

  const handleDelete = () => {
    onDelete(task.id);
  };

  const TypeIcon = getTypeIcon(task.type);

  return (
    <div className="bg-gray-700 rounded-lg p-4 border border-gray-600 hover:border-gray-500 transition-colors">
      {/* Task Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2 flex-1">
          <TypeIcon className={getTypeColor(task.type)} size={16} />
          <h4 className="font-medium text-white text-sm truncate">{task.title}</h4>
        </div>
        
        <div className={`text-xs px-2 py-1 rounded border ${getPriorityColor(task.priority)}`}>
          {task.priority}
        </div>
      </div>

      {/* Task Description */}
      {task.description && (
        <p className="text-gray-300 text-sm mb-3 line-clamp-2">
          {task.description}
        </p>
      )}

      {/* Due Date */}
      <div className="flex items-center space-x-2 mb-3">
        {isOverdue(task.dueDate) && <AlertCircle className="text-red-400" size={12} />}
        <Calendar className="text-gray-400" size={12} />
        <span className={`text-xs ${isOverdue(task.dueDate) ? 'text-red-400' : 'text-gray-400'}`}>
          {formatDueDate(task.dueDate)}
        </span>
      </div>

      {/* Status Actions */}
      <div className="flex space-x-1">
        {task.status !== 'pending' && (
          <button
            onClick={() => handleStatusChange('pending')}
            className="text-xs bg-yellow-400/10 text-yellow-400 px-2 py-1 rounded hover:bg-yellow-400/20 transition-colors"
          >
            Pending
          </button>
        )}
        
        {task.status !== 'in-progress' && (
          <button
            onClick={() => handleStatusChange('in-progress')}
            className="text-xs bg-blue-400/10 text-blue-400 px-2 py-1 rounded hover:bg-blue-400/20 transition-colors"
          >
            Start
          </button>
        )}
        
        {task.status !== 'completed' && (
          <button
            onClick={() => handleStatusChange('completed')}
            className="text-xs bg-green-400/10 text-green-400 px-2 py-1 rounded hover:bg-green-400/20 transition-colors"
          >
            Complete
          </button>
        )}
        
        <button
          onClick={handleEdit}
          className="text-xs bg-gray-400/10 text-gray-400 px-2 py-1 rounded hover:bg-gray-400/20 transition-colors"
        >
          <Pencil size={12} />
        </button>
        
        <button
          onClick={handleDelete}
          className="text-xs bg-red-400/10 text-red-400 px-2 py-1 rounded hover:bg-red-400/20 transition-colors"
        >
          <Trash size={12} />
        </button>
      </div>
    </div>
  );
};
