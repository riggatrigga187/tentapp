import React, { useState } from 'react';
import { Calendar, Droplet, Camera, MoreVertical } from 'lucide-react';
import { Plant } from '../../types';
import { EditPlantModal } from './EditPlantModal'; // Import the EditPlantModal

interface PlantCardProps {
  plant: Plant;
  onSelect: (plant: Plant) => void;
  onUpdate: (plant: Plant) => void; // Add onUpdate prop
  tents: Array<{ id: string; name: string }>; // Add tents prop
}

export const PlantCard: React.FC<PlantCardProps> = ({ plant, onSelect, onUpdate, tents }) => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false); // Local state for modal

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

  return (
    <div
      className="bg-gray-800 rounded-lg p-4 border border-gray-700 hover:border-green-400/50 cursor-pointer transition-all hover:shadow-lg"
      onClick={() => onSelect(plant)}
    >
      {/* Plant Image */}
      <div className="relative mb-4">
        {plant.photos.length > 0 ? (
          <img
            src={plant.photos[0]}
            alt={plant.name}
            className="w-full h-48 object-cover rounded-lg"
          />
        ) : (
          <div className="w-full h-48 bg-gray-700 rounded-lg flex items-center justify-center">
            <Camera className="text-gray-500" size={32} />
          </div>
        )}
        
        <div className="absolute top-2 left-2 flex space-x-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium text-white ${getStageColor(plant.stage)}`}>
            {plant.stage}
          </span>
        </div>
        
        {/* Only show edit button for non-harvested plants */}
        {!plant.stage.includes('harvested') && (
          <div className="absolute top-2 right-2">
            <button 
              onClick={(e) => {
                e.stopPropagation(); // Prevent card click from triggering
                setIsEditModalOpen(true); // Open modal directly
              }}
              className="p-1 bg-black/50 rounded-full text-white hover:bg-black/70"
            >
              <MoreVertical size={16} />
            </button>
          </div>
        )}
      </div>

      {/* Plant Info */}
      <div className="space-y-3">
        <div>
          <h3 className="text-lg font-semibold text-white">{plant.name}</h3>
          <p className="text-gray-400 text-sm">{plant.strain}</p>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            <span className="text-gray-400 text-sm">Health:</span>
            <span className={`text-sm font-medium ${getHealthColor(plant.health)}`}>
              {plant.health}
            </span>
          </div>
          
          <div className="text-right">
            <p className="text-white text-sm font-medium">{plant.height} cm</p>
            <p className="text-gray-400 text-xs">Height</p>
          </div>
        </div>

        <div className="flex items-center space-x-4 text-xs text-gray-400">
          <div className="flex items-center space-x-1">
            <Calendar size={12} />
            <span>Day {plant.daysInStage}</span>
          </div>
          
          <div className="flex items-center space-x-1">
            <Droplet size={12} />
            <span>{getDaysSinceWatered()}</span>
          </div>
        </div>

        {plant.notes && (
          <p className="text-gray-300 text-sm line-clamp-2">{plant.notes}</p>
        )}

        {/* Show yield for harvested plants */}
        {plant.stage === 'harvested' && plant.finalYield && plant.finalYield > 0 && (
          <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-2 mt-2">
            <div className="flex items-center justify-between">
              <span className="text-green-400 text-sm font-medium">Final Yield:</span>
              <span className="text-green-400 text-sm font-bold">
                {plant.finalYield} {plant.yieldUnit || 'grams'}
              </span>
            </div>
            {plant.harvestDate && (
              <div className="text-gray-400 text-xs mt-1">
                Harvested: {formatDate(plant.harvestDate)}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Edit Plant Modal */}
      <EditPlantModal
        isOpen={isEditModalOpen}
        plant={plant}
        tents={tents}
        onClose={() => setIsEditModalOpen(false)}
        onUpdate={(updatedPlant) => {
          onUpdate(updatedPlant);
          setIsEditModalOpen(false);
        }}
      />
    </div>
  );
};
