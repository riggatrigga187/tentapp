import React from 'react';
import { Smartphone, Wifi, WifiOff } from 'lucide-react';
import { usePWA } from '../../hooks/usePWA';

export const PWAStatus: React.FC = () => {
  const { isInstalled } = usePWA();
  const [isOnline, setIsOnline] = React.useState(navigator.onLine);

  React.useEffect(() => {
    const handleOnline = () => {
      console.log('App came online');
      setIsOnline(true);
    };
    const handleOffline = () => {
      console.log('App went offline');
      setIsOnline(false);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <div className="relative w-full max-w-[120px]"> {/* Added relative positioning and max-width */}
      {/* Online/Offline Status */}
      <div className={`flex items-center space-x-2 backdrop-blur-sm rounded-lg px-3 py-2 border ${
        isOnline 
          ? 'bg-green-800/90 border-green-700 online-indicator' 
          : 'bg-red-800/90 border-red-700 offline-indicator'
      }`}>
        {isInstalled && <Smartphone className="text-white" size={14} />}
        {isOnline ? (
          <Wifi className="text-white" size={14} />
        ) : (
          <WifiOff className="text-white" size={14} />
        )}
        <span className="text-white text-xs font-medium">
          {isOnline ? 'Online' : 'Offline'}
        </span>
      </div>
    </div>
  );
};
