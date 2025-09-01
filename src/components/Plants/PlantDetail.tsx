import React, { useState } from 'react';
import { X, Calendar, Droplet, Camera, Edit3, Trash2, ArrowLeft } from 'lucide-react';
import { Plant, GrowEvent } from '../../types';

interface PlantDetailProps {
  plant: Plant;
  events: GrowEvent[];
  onBack: () => void;
  onRemove: (plantId: string) => void;
  onEdit: (plant: Plant) => void;
}

export const PlantDetail: React.FC<PlantDetailProps> = ({ 
  plant, 
  events, 
  onBack,
  onRemove,
  onEdit
}) => {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const formatDate = (dateString: string) => {
    if (!dateString) return 'Never';
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  const getDaysSinceWatered = () => {
    if (!plant.lastWatered) return '—';
    const lastWatered = new Date(plant.lastWatered);
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - lastWatered.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return `${diffDays} day${diffDays === 1 ? '' : 's'} ago`;
  };

  const getStageColor = (stage: string) => {
    switch (stage) {
      case 'seed':
        return 'bg-gray-500';
      case 'seedling':
        return 'bg-yellow-500';
      case 'vegetative':
        return 'bg-green-500';
      case 'flowering':
        return 'bg-purple-500';
      case 'harvested':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getHealthColor = (health: string) => {
    switch (health) {
      case 'excellent':
        return 'text-green-400';
      case 'good':
        return 'text-yellow-400';
      case 'fair':
        return 'text-orange-400';
      case 'poor':
        return 'text-red-400';
      default:
        return 'text-gray-400';
    }
  };

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'watering':
        return <Droplet size={16} />;
      case 'feeding':
        return <Calendar size={16} />;
      case 'training':
        return <Edit3 size={16} />;
      case 'stage_change':
        return <Calendar size={16} />;
      default:
        return <Calendar size={16} />;
    }
  };

  const getEventColor = (type: string) => {
    switch (type) {
      case 'watering':
        return 'bg-blue-500/20 text-blue-400';
      case 'feeding':
        return 'bg-green-500/20 text-green-400';
      case 'training':
        return 'bg-purple-500/20 text-purple-400';
      case 'stage_change':
        return 'bg-yellow-500/20 text-yellow-400';
      default:
        return 'bg-gray-500/20 text-gray-400';
    }
  };

  const handleDelete = () => {
    onRemove(plant.id);
    setShowDeleteConfirm(false);
    onBack();
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700 p-4">
        <div className="flex items-center justify-between mb-4">
          <button 
            onClick={onBack}
            className="flex items-center space-x-2 text-green-400 hover:text-green-300"
          >
            <ArrowLeft size={20} />
            <span>Back to Plants</span>
          </button>
          
          <div className="flex space-x-2">
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="p-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
            >
              <Trash2 size={20} />
            </button>
          </div>
        </div>

        <h1 className="text-2xl font-bold">{plant.name}</h1>
        <p className="text-gray-400">{plant.strain}</p>
      </div>

      {/* Plant Image */}
      <div className="p-4">
        {plant.photos.length > 0 ? (
          <img
            src={plant.photos[0]}
            alt={plant.name}
            className="w-full h-64 object-cover rounded-lg"
          />
        ) : (
          <div className="w-full h-64 bg-gray-700 rounded-lg flex items-center justify-center">
            <Camera className="text-gray-500" size={48} />
          </div>
        )}
      </div>

      {/* Plant Info */}
      <div className="p-4 space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-800 rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-2">Plant Details</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Stage:</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium text-white ${getStageColor(plant.stage)}`}>
                  {plant.stage}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Health:</span>
                <span className={`font-medium ${getHealthColor(plant.health)}`}>
                  {plant.health}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Height:</span>
                <span>{plant.height} cm</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Days in Stage:</span>
                <span>{plant.daysInStage}</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-800 rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-2">Timeline</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Planted:</span>
                <span>{formatDate(plant.plantedDate)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Last Watered:</span>
                <span>{getDaysSinceWatered()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Last Fed:</span>
                <span>{plant.lastFed ? formatDate(plant.lastFed) : 'Never'}</span>
              </div>
              {plant.expectedHarvestDate && (
                <div className="flex justify-between">
                  <span className="text-gray-400">Expected Harvest:</span>
                  <span>{formatDate(plant.expectedHarvestDate)}</span>
                </div>
              )}
              {plant.harvestDate && (
                <div className="flex justify-between">
                  <span className="text-gray-400">Actual Harvest:</span>
                  <span>{formatDate(plant.harvestDate)}</span>
                </div>
              )}
              {plant.finalYield && plant.finalYield > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-400">Final Yield:</span>
                  <span className="text-green-400 font-medium">
                    {plant.finalYield} {plant.yieldUnit || 'grams'}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {plant.notes && (
          <div className="bg-gray-800 rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-2">Notes</h3>
            <p className="text-gray-300">{plant.notes}</p>
          </div>
        )}

        {/* Events */}
        <div className="bg-gray-800 rounded-lg p-4">
          <h3 className="text-lg font-semibold mb-4">Grow Events</h3>
          {events.length === 0 ? (
            <p className="text-gray-400 text-center py-4">No events recorded</p>
          ) : (
            <div className="space-y-3">
              {events
                .filter(event => event.plantId === plant.id)
                .map(event => (
                  <div key={event.id} className="flex items-start space-x-3 p-3 bg-gray-700/50 rounded-lg">
                    <div className={`p-2 rounded-full ${getEventColor(event.type)}`}>
                      {getEventIcon(event.type)}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">{event.description}</h4>
                      <p className="text-sm text-gray-400">{formatDate(event.date)}</p>
                      {event.photos && event.photos.length > 0 && (
                        <div className="mt-2 flex space-x-2">
                          {event.photos.slice(0, 3).map((photo, index) => (
                            <img 
                              key={index} 
                              src={photo} 
                              alt={`Event ${index + 1}`} 
                              className="w-16 h-16 object-cover rounded"
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md border border-gray-700">
            <h3 className="text-xl font-bold mb-4">Delete Plant</h3>
            <p className="text-gray-300 mb-6">
              Are you sure you want to delete {plant.name}? This action cannot be undone.
            </p>
            <div className="flex space-x-4">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
