import React from 'react';
import { Clock, Droplet, Leaf, Camera, Scissors } from 'lucide-react';
import { GrowEvent } from '../../types';

interface RecentActivityProps {
  events: GrowEvent[];
}

export const RecentActivity: React.FC<RecentActivityProps> = ({ events }) => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'watering':
        return Droplet;
      case 'stage_change':
        return Leaf;
      case 'photo':
        return Camera;
      case 'training':
        return Scissors;
      default:
        return Clock;
    }
  };

  const getIconColor = (type: string) => {
    switch (type) {
      case 'watering':
        return 'text-blue-400';
      case 'stage_change':
        return 'text-green-400';
      case 'photo':
        return 'text-purple-400';
      case 'training':
        return 'text-yellow-400';
      default:
        return 'text-gray-400';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-green-500/10 to-transparent rounded-full -translate-y-10 translate-x-10"></div>
      
      <div className="flex items-center space-x-2 mb-4">
        <div className="bg-green-500/20 p-2 rounded-lg">
          <Clock className="text-green-400" size={16} />
        </div>
        <h3 className="text-lg font-semibold cannabis-gradient-text">Recent Activity</h3>
      </div>
      
      <div className="space-y-4">
        {events.slice(0, 5).map((event) => {
          const Icon = getIcon(event.type);
          const iconColor = getIconColor(event.type);
          
          return (
            <div key={event.id} className="flex items-start space-x-3 p-3 bg-gray-700/50 rounded-lg hover:bg-gray-700/70 transition-colors">
              <div className={`p-2 rounded-xl bg-gray-600/50 ${iconColor} border border-gray-600`}>
                <Icon size={16} />
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-medium leading-relaxed">
                  {event.description}
                </p>
                <p className="text-green-300/60 text-xs mt-1 font-medium">
                  {formatDate(event.date)}
                </p>
              </div>
            </div>
          );
        })}
        
        {events.length === 0 && (
          <div className="text-center py-8">
            <div className="bg-gray-700/30 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Clock className="text-gray-500" size={32} />
            </div>
            <p className="text-gray-400 font-medium">No recent activity</p>
            <p className="text-gray-500 text-sm mt-1">Start tracking your grow events</p>
          </div>
        )}
      </div>
    </div>
  );
};
