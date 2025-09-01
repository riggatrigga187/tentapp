import React, { useState, useMemo } from 'react';
import { Search, Filter, Leaf, CheckSquare, Calendar, Tag } from 'lucide-react';
import { Plant, Task, GrowEvent } from '../types';

interface SearchViewProps {
  plants: Plant[];
  tasks: Task[];
  events: GrowEvent[];
}

export const SearchView: React.FC<SearchViewProps> = ({ plants, tasks, events }) => {
  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'plants' | 'tasks' | 'events'>('all');

  const searchResults = useMemo(() => {
    if (!query.trim()) return [];

    const searchTerm = query.toLowerCase();
    const results: Array<{
      id: string;
      type: 'plant' | 'task' | 'event';
      title: string;
      subtitle?: string;
      description?: string;
      data: any;
    }> = [];

    // Search plants
    if (filterType === 'all' || filterType === 'plants') {
      plants.forEach(plant => {
        if (
          plant.name.toLowerCase().includes(searchTerm) ||
          plant.strain.toLowerCase().includes(searchTerm) ||
          plant.notes.toLowerCase().includes(searchTerm) ||
          plant.stage.toLowerCase().includes(searchTerm)
        ) {
          results.push({
            id: plant.id,
            type: 'plant',
            title: plant.name,
            subtitle: plant.strain,
            description: `${plant.stage} • ${plant.health} health`,
            data: plant
          });
        }
      });
    }

    // Search tasks
    if (filterType === 'all' || filterType === 'tasks') {
      tasks.forEach(task => {
        if (
          task.title.toLowerCase().includes(searchTerm) ||
          task.description.toLowerCase().includes(searchTerm) ||
          task.type.toLowerCase().includes(searchTerm)
        ) {
          results.push({
            id: task.id,
            type: 'task',
            title: task.title,
            subtitle: task.type,
            description: `${task.status} • ${task.priority} priority`,
            data: task
          });
        }
      });
    }

    // Search events
    if (filterType === 'all' || filterType === 'events') {
      events.forEach(event => {
        if (
          event.description.toLowerCase().includes(searchTerm) ||
          event.type.toLowerCase().includes(searchTerm)
        ) {
          results.push({
            id: event.id,
            type: 'event',
            title: event.description,
            subtitle: event.type,
            description: new Date(event.date).toLocaleDateString(),
            data: event
          });
        }
      });
    }

    return results;
  }, [query, filterType, plants, tasks, events]);

  const getIcon = (type: string) => {
    switch (type) {
      case 'plant': return Leaf;
      case 'task': return CheckSquare;
      case 'event': return Calendar;
      default: return Tag;
    }
  };

  const getIconColor = (type: string) => {
    switch (type) {
      case 'plant': return 'text-green-400';
      case 'task': return 'text-blue-400';
      case 'event': return 'text-purple-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="p-4 pb-20">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white">Search & Discovery</h2>
        <p className="text-gray-400">Find plants, tasks, and grow events</p>
      </div>

      {/* Search Bar */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Search plants, tasks, notes..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:border-green-400 focus:outline-none"
        />
      </div>

      {/* Filter Tabs */}
      <div className="flex space-x-4 mb-6 overflow-x-auto">
        {(['all', 'plants', 'tasks', 'events'] as const).map((type) => (
          <button
            key={type}
            onClick={() => setFilterType(type)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
              filterType === type
                ? 'bg-green-600 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>

      {/* Search Results */}
      {query.trim() ? (
        <div className="space-y-4">
          {searchResults.length > 0 ? (
            <>
              <div className="text-sm text-gray-400 mb-4">
                Found {searchResults.length} result{searchResults.length !== 1 ? 's' : ''}
              </div>
              
              {searchResults.map((result) => {
                const Icon = getIcon(result.type);
                const iconColor = getIconColor(result.type);
                
                return (
                  <div
                    key={`${result.type}-${result.id}`}
                    className="bg-gray-800 rounded-lg p-4 border border-gray-700 hover:border-gray-600 transition-colors cursor-pointer"
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`p-2 rounded-lg bg-gray-700 ${iconColor}`}>
                        <Icon size={16} />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="text-white font-medium truncate">{result.title}</h3>
                        {result.subtitle && (
                          <p className="text-gray-400 text-sm">{result.subtitle}</p>
                        )}
                        {result.description && (
                          <p className="text-gray-500 text-xs mt-1">{result.description}</p>
                        )}
                      </div>
                      
                      <div className={`text-xs px-2 py-1 rounded ${
                        result.type === 'plant' ? 'bg-green-400/10 text-green-400' :
                        result.type === 'task' ? 'bg-blue-400/10 text-blue-400' :
                        'bg-purple-400/10 text-purple-400'
                      }`}>
                        {result.type}
                      </div>
                    </div>
                  </div>
                );
              })}
            </>
          ) : (
            <div className="text-center py-12">
              <div className="bg-gray-800 rounded-lg p-8 border border-gray-700">
                <Search className="text-gray-600 mx-auto mb-4" size={48} />
                <h3 className="text-xl font-semibold text-white mb-2">No Results Found</h3>
                <p className="text-gray-400">
                  Try adjusting your search terms or filters
                </p>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700 text-center">
              <Leaf className="text-green-400 mx-auto mb-2" size={24} />
              <p className="text-2xl font-bold text-white">{plants.length}</p>
              <p className="text-gray-400 text-sm">Plants</p>
            </div>
            
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700 text-center">
              <CheckSquare className="text-blue-400 mx-auto mb-2" size={24} />
              <p className="text-2xl font-bold text-white">{tasks.length}</p>
              <p className="text-gray-400 text-sm">Tasks</p>
            </div>
            
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700 text-center">
              <Calendar className="text-purple-400 mx-auto mb-2" size={24} />
              <p className="text-2xl font-bold text-white">{events.length}</p>
              <p className="text-gray-400 text-sm">Events</p>
            </div>
            
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700 text-center">
              <Tag className="text-yellow-400 mx-auto mb-2" size={24} />
              <p className="text-2xl font-bold text-white">
                {new Set(plants.map(p => p.strain)).size}
              </p>
              <p className="text-gray-400 text-sm">Strains</p>
            </div>
          </div>

          {/* Recent Items */}
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
            
            <div className="space-y-3">
              {events.slice(0, 5).map((event) => {
                const Icon = getIcon('event');
                
                return (
                  <div key={event.id} className="flex items-center space-x-3 p-3 bg-gray-700 rounded-lg">
                    <div className="text-purple-400">
                      <Icon size={16} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium truncate">
                        {event.description}
                      </p>
                      <p className="text-gray-400 text-xs">
                        {new Date(event.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Search Tips */}
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-4">Search Tips</h3>
            <div className="space-y-2 text-gray-300 text-sm">
              <p>• Search by plant name, strain, or growth stage</p>
              <p>• Find tasks by title, type, or description</p>
              <p>• Look up events by activity or date</p>
              <p>• Use filters to narrow down your search</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
