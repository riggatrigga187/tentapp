import React from 'react';
import { Home, Leaf, CheckSquare, Calendar, Search, BarChart3 } from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'dashboard', icon: Home, label: 'Dashboard' },
    { id: 'plants', icon: Leaf, label: 'MyGrow' },
    { id: 'tasks', icon: CheckSquare, label: 'Tasks' },
    { id: 'schedule', icon: Calendar, label: 'Schedule' },
    { id: 'search', icon: Search, label: 'Search' },
    { id: 'analytics', icon: BarChart3, label: 'Analytics' },
    { id: 'harvested', icon: Leaf, label: 'Harvested' }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-700 px-2 py-1">
      <div className="flex justify-around max-w-md mx-auto">
        {tabs.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => onTabChange(id)}
            className={`flex flex-col items-center py-2 px-3 rounded-lg min-w-0 ${
              activeTab === id
                ? 'text-green-400 bg-gray-800'
                : 'text-gray-400 hover:text-gray-300'
            }`}
          >
            <Icon size={20} />
            <span className="text-xs mt-1 truncate">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};
