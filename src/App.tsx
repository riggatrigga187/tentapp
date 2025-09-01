import React, { useState } from 'react';
import { useAuth } from './hooks/useAuth';
import { useSupabaseData } from './hooks/useSupabaseData';
import { Header } from './components/Layout/Header';
import { BottomNav } from './components/Layout/BottomNav';
import { InstallPrompt } from './components/PWA/InstallPrompt';
import { PWAStatus } from './components/PWA/PWAStatus';
import { AuthForm } from './components/Auth/AuthForm';
import { Dashboard } from './views/Dashboard';
import { PlantsView } from './views/PlantsView';
import { TasksView } from './views/TasksView';
import { ScheduleView } from './views/ScheduleView';
import { SearchView } from './views/SearchView';
import { AnalyticsView } from './views/AnalyticsView';
import { HarvestedView } from './views/HarvestedView';
import { Task } from './types';

function App() {
  const { user, loading: authLoading } = useAuth();
  const {
    plants,
    tasks,
    feedSchedule,
    growEvents,
    tents,
    loading: dataLoading,
    addPlant,
    updatePlant,
    removePlant,
    addTask,
    updateTask,
    addFeedSchedule
  } = useSupabaseData();

  const [activeTab, setActiveTab] = useState('dashboard');

  // Show loading screen while checking auth
  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-400 mx-auto mb-4"></div>
          <p className="text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  // Show auth form if not logged in
  if (!user) {
    return <AuthForm />;
  }

  const handleTaskUpdate = (updatedTask: Task) => {
    updateTask(updatedTask);
  };

  const handleTaskCreate = () => {
    const newTask: Task = {
      id: Date.now().toString(),
      title: 'New Task',
      description: '',
      type: 'monitoring',
      priority: 'medium',
      status: 'pending',
      dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      assignedTo: 'You',
      createdAt: new Date().toISOString()
    };
    addTask(newTask);
  };

  const handleFeedScheduleCreate = (schedule: any) => {
    addFeedSchedule(schedule);
  };

  const handlePlantAdd = (plantData: any) => {
    addPlant(plantData);
  };

  const handlePlantRemove = (plantId: string) => {
    removePlant(plantId);
  };

  const handlePlantUpdate = (updatedPlant: any) => {
    updatePlant(updatedPlant);
  };

  const getTabTitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'Dashboard';
      case 'plants': return 'Plant Management';
      case 'tasks': return 'Task Board';
      case 'schedule': return 'Feed Schedule';
      case 'search': return 'Search & Discovery';
      case 'analytics': return 'Analytics & History';
      case 'harvested': return 'Harvested Plants';
      default: return 'Dashboard';
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard
            plants={plants}
            tasks={tasks}
            events={growEvents}
            feedSchedule={feedSchedule}
            onTaskComplete={handleTaskUpdate}
            onTabChange={setActiveTab}
          />
        );
      case 'plants':
        return (
          <PlantsView 
            plants={plants} 
            events={growEvents}
            onAddPlant={handlePlantAdd}
            onRemovePlant={handlePlantRemove}
            onUpdatePlant={handlePlantUpdate}
            tents={tents}
          />
        );
      case 'tasks':
        return (
          <TasksView
            tasks={tasks}
            onTaskUpdate={handleTaskUpdate}
            onTaskCreate={handleTaskCreate}
          />
        );
      case 'schedule':
        return (
          <ScheduleView
            schedule={feedSchedule}
            plants={plants}
            onScheduleCreate={handleFeedScheduleCreate}
          />
        );
      case 'search':
        return <SearchView plants={plants} tasks={tasks} events={growEvents} />;
      case 'analytics':
        return <AnalyticsView plants={plants} events={growEvents} />;
      case 'harvested':
        return (
          <HarvestedView
            plants={plants}
            events={growEvents}
            tents={tents}
            onAddPlant={handlePlantAdd}
            onRemovePlant={handlePlantRemove}
            onUpdatePlant={handlePlantUpdate}
          />
        );
      default:
        return <Dashboard plants={plants} tasks={tasks} events={growEvents} onTaskComplete={handleTaskUpdate} onTabChange={setActiveTab} />;
    }
  };

  const pendingTasksCount = tasks.filter(task => task.status === 'pending').length;

  // Show loading screen while data is loading
  if (dataLoading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-400 mx-auto mb-4"></div>
          <p className="text-gray-400">Loading your cultivation data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header 
        title={getTabTitle()}
        notificationCount={pendingTasksCount}
        plants={plants}
        events={growEvents}
        tents={tents}
      />
      
      <main className="pt-16">
        {renderContent()}
      </main>
      
      <div className="fixed bottom-20 right-4 z-40 flex flex-col space-y-2 items-end">
        <PWAStatus />
        <InstallPrompt />
      </div>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}

export default App;
