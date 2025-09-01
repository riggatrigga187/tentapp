import React, { useState } from 'react';
import { Plus, Clock, CheckCircle, PlayCircle } from 'lucide-react';
import { Task } from '../../types';
import { TaskCard } from './TaskCard';

interface TaskBoardProps {
  tasks: Task[];
  onTaskUpdate: (task: Task) => void;
  onTaskDelete: (taskId: string) => void;
  onTaskCreate: () => void;
}

export const TaskBoard: React.FC<TaskBoardProps> = ({ tasks, onTaskUpdate, onTaskDelete, onTaskCreate }) => {
  const tasksByStatus = {
    pending: tasks.filter(task => task.status === 'pending'),
    'in-progress': tasks.filter(task => task.status === 'in-progress'),
    completed: tasks.filter(task => task.status === 'completed')
  };

  const columns = [
    {
      id: 'pending',
      title: 'Pending',
      icon: Clock,
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-400/10',
      tasks: tasksByStatus.pending
    },
    {
      id: 'in-progress',
      title: 'In Progress',
      icon: PlayCircle,
      color: 'text-blue-400',
      bgColor: 'bg-blue-400/10',
      tasks: tasksByStatus['in-progress']
    },
    {
      id: 'completed',
      title: 'Completed',
      icon: CheckCircle,
      color: 'text-green-400',
      bgColor: 'bg-green-400/10',
      tasks: tasksByStatus.completed
    }
  ];

  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const handleNewTask = () => {
    onTaskCreate();
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
  };

  const handleUpdateTask = (task: Task) => {
    onTaskUpdate(task);
    setEditingTask(null);
  };

  return (
    <div className="p-4 pb-20">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">Task Board</h2>
        <button
          onClick={handleNewTask}
          className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
        >
          <Plus size={16} />
          <span>New Task</span>
        </button>
      </div>

      {/* Task Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {columns.map((column) => (
          <div key={column.id} className="bg-gray-800 rounded-lg border border-gray-700">
            {/* Column Header */}
            <div className={`p-4 border-b border-gray-700 ${column.bgColor}`}>
              <div className="flex items-center space-x-2">
                <column.icon className={column.color} size={20} />
                <h3 className="font-semibold text-white">{column.title}</h3>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${column.color} ${column.bgColor}`}>
                  {column.tasks.length}
                </span>
              </div>
            </div>

            {/* Tasks */}
            <div className="p-4 space-y-3 min-h-[400px]">
              {column.tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onUpdate={onTaskUpdate}
                  onDelete={onTaskDelete}
                  onEdit={handleEditTask}
                />
              ))}
              
              {column.tasks.length === 0 && (
                <div className="flex items-center justify-center h-32 text-gray-500">
                  <p>No {column.title.toLowerCase()} tasks</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Edit Task Modal */}
      {editingTask && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center">
          <div className="bg-gray-800 rounded-lg p-4 w-full max-w-md">
            <h2 className="text-xl font-bold text-white">Edit Task</h2>
            <form onSubmit={(e) => {
              e.preventDefault();
              handleUpdateTask(editingTask);
            }}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-white">Title</label>
                <input
                  type="text"
                  value={editingTask.title}
                  onChange={(e) => setEditingTask({ ...editingTask, title: e.target.value })}
                  className="block w-full p-2 text-sm text-white bg-gray-700 rounded-lg"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-white">Description</label>
                <textarea
                  value={editingTask.description}
                  onChange={(e) => setEditingTask({ ...editingTask, description: e.target.value })}
                  className="block w-full p-2 text-sm text-white bg-gray-700 rounded-lg"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-white">Due Date</label>
                <input
                  type="date"
                  value={editingTask.dueDate}
                  onChange={(e) => setEditingTask({ ...editingTask, dueDate: e.target.value })}
                  className="block w-full p-2 text-sm text-white bg-gray-700 rounded-lg"
                />
              </div>
              <button
                type="submit"
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                Save Changes
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
