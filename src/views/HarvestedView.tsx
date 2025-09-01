import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { Plant, GrowEvent, Tent } from '../types';
import { PlantCard } from '../components/Plants/PlantCard';
import { PlantDetail } from '../components/Plants/PlantDetail';
import { EditPlantModal } from '../components/Plants/EditPlantModal';

interface HarvestedViewProps {
  plants: Plant[];
  events: GrowEvent[];
  tents: Tent[];
  onRemovePlant: (plantId: string) => void;
  onUpdatePlant: (plant: Plant) => void;
}

export const HarvestedView: React.FC<HarvestedViewProps> = ({
  plants,
  events,
  tents,
  onRemovePlant,
  onUpdatePlant,
}) => {
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Filter plants by harvested stage
  const filteredPlants = plants.filter(plant => {
    const matchesSearch = plant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         plant.strain.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch && plant.stage === 'harvested';
  });

  const handleEditPlant = (plant: Plant) => {
    setSelectedPlant(plant);
  };

  if (selectedPlant) {
    return (
      <div className="min-h-screen bg-gray-900 text-white">
        <PlantDetail
          plant={selectedPlant}
          events={events}
          onBack={() => setSelectedPlant(null)}
          onRemove={onRemovePlant}
          onEdit={(plant) => {
            setSelectedPlant(plant);
          }}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700 p-4">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold">Harvested Plants</h1>
        </div>

        {/* Search */}
        <div className="flex space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search harvested plants..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-green-500"
            />
          </div>
        </div>
      </div>

      {/* Plants Grid */}
      <div className="p-4">
        {filteredPlants.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <div className="text-6xl mb-4">🌱</div>
              <h3 className="text-xl font-semibold mb-2">No harvested plants</h3>
              <p className="mb-6">Plants will appear here after they've been marked as harvested</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPlants.map((plant) => (
              <PlantCard
                key={plant.id}
                plant={plant}
                onSelect={setSelectedPlant}
                onEdit={handleEditPlant}
              />
            ))}
          </div>
        )}
      </div>

      {/* Edit Plant Modal */}
      <EditPlantModal
        isOpen={!!selectedPlant && selectedPlant.stage === 'harvested'}
        plant={selectedPlant}
        tents={tents}
        onClose={() => setSelectedPlant(null)}
        onUpdate={onUpdatePlant}
      />
    </div>
  );
};
