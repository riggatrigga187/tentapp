import React, { useState } from 'react';
import { Task } from '../types';
import { TaskBoard } from '../components/Tasks/TaskBoard';

interface TasksViewProps {
  tasks: Task[];
  onTaskUpdate: (task: Task) => void;
  onTaskCreate: () => void;
}

export const TasksView: React.FC<TasksViewProps> = ({ tasks, onTaskUpdate, onTaskCreate }) => {
  const handleTaskDelete = (taskId: string) => {
    // For now, we'll just mark as completed instead of deleting
    const taskToDelete = tasks.find(t => t.id === taskId);
    if (taskToDelete) {
      onTaskUpdate({
        ...taskToDelete,
        status: 'completed',
        completedAt: new Date().toISOString()
      });
    }
  };

  return (
    <TaskBoard
      tasks={tasks}
      onTaskUpdate={onTaskUpdate}
      onTaskDelete={handleTaskDelete}
      onTaskCreate={onTaskCreate}
    />
  );
};
