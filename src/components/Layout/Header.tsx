import React from 'react';
import { Download } from 'lucide-react';
import { usePWA } from '../../hooks/usePWA';
import { SettingsMenu } from './SettingsMenu';
import { UserMenu } from './UserMenu';
import { Plant, GrowEvent, Tent as TentType } from '../../types';

interface HeaderProps {
  title: string;
  showNotifications?: boolean;
  notificationCount?: number;
  plants?: Plant[];
  events?: GrowEvent[];
  tents?: TentType[];
}

export const Header: React.FC<HeaderProps> = ({ 
  title, 
  showNotifications = true, 
  notificationCount = 0,
  plants = [],
  events = [],
  tents = []
}) => {
  const { isInstallable, installApp } = usePWA();

  return (
    <header className="bg-gray-900 border-b border-gray-700 px-4 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <img 
              src="/icon.jpeg" 
              alt="Inside My Tent" 
              className="w-8 h-8 rounded-lg object-cover"
            />
            <h1 className="text-xl font-bold text-white">Inside My Tent</h1>
          </div>
        </div>
        
        {/* Removed notification bell */}
        <div className="flex items-center space-x-3">
          {isInstallable && (
            <button 
              onClick={installApp}
              className="p-2 text-green-400 hover:text-green-300 rounded-lg hover:bg-gray-800 flex items-center space-x-1"
              title="Install App"
            >
              <Download size={16} />
              <span className="text-xs hidden sm:inline">Install</span>
            </button>
          )}
          <SettingsMenu plants={plants} events={events} tents={tents} />
          <UserMenu />
        </div>
      </div>
      
      {title !== 'Dashboard' && (
        <div className="mt-2">
          <h2 className="text-lg font-semibold text-white">{title}</h2>
        </div>
      )}
    </header>
  );
};
