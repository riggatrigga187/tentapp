import React, { useState } from 'react';
import { Plus, Search, Filter } from 'lucide-react';
import { Plant, GrowEvent, Tent } from '../types';
import { PlantCard } from '../components/Plants/PlantCard';
import { PlantDetail } from '../components/Plants/PlantDetail';
import { AddPlantModal } from '../components/Plants/AddPlantModal';
// import { EditPlantModal } from '../components/Plants/EditPlantModal'; // No longer needed here

interface PlantsViewProps {
  plants: Plant[];
  events: GrowEvent[];
  tents: Tent[];
  onAddPlant: (plant: Omit<Plant, 'id'>) => void;
  onRemovePlant: (plantId: string) => void;
  onUpdatePlant: (plant: Plant) => void;
}

export const PlantsView: React.FC<PlantsViewProps> = ({
  plants,
  events,
  tents,
  onAddPlant,
  onRemovePlant,
  onUpdatePlant,
}) => {
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStage, setFilterStage] = useState<string>('all');
  // const [editingPlant, setEditingPlant] = useState<Plant | null>(null); // No longer needed
  const [showHarvestedLocally, setShowHarvestedLocally] = useState(false);

  const filteredPlants = plants.filter(plant => {
    const matchesSearch = plant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         plant.strain.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStage = filterStage === 'all' || plant.stage === filterStage;
    const showPlant = showHarvestedLocally || plant.stage !== 'harvested';
    return matchesSearch && matchesStage && showPlant;
  });

  const handleAddPlant = (plantData: Omit<Plant, 'id'>) => {
    onAddPlant(plantData);
    setShowAddModal(false);
  };

  // const handleEditPlant = (plant: Plant) => { // No longer needed
  //   setEditingPlant(plant);
  // };

  const handleUpdatePlant = (updatedPlant: Plant) => {
    onUpdatePlant(updatedPlant);
    // setEditingPlant(null); // No longer needed
  };

  if (selectedPlant) {
    return (
      <div className="min-h-screen bg-gray-900 text-white">
        <PlantDetail
          plant={selectedPlant}
          events={events}
          onBack={() => setSelectedPlant(null)}
          onRemove={onRemovePlant}
          onEdit={handleUpdatePlant}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700 p-4">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold">My Plants</h1>
          <div className="flex space-x-2">
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
            >
              <Plus size={20} />
              <span>Add Plant</span>
            </button>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="flex space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search plants..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-green-500"
            />
          </div>
          
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <select
              value={filterStage}
              onChange={(e) => setFilterStage(e.target.value)}
              className="pl-10 pr-8 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-green-500 appearance-none"
            >
              <option value="all">All Stages</option>
              <option value="seed">Seed</option>
              <option value="seedling">Seedling</option>
              <option value="vegetative">Vegetative</option>
              <option value="flowering">Flowering</option>
            </select>
          </div>
        </div>
      </div>

      {/* Plants Grid */}
      <div className="p-4">
        {filteredPlants.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              {plants.length === 0 ? (
                <>
                  <div className="text-6xl mb-4">🌱</div>
                  <h3 className="text-xl font-semibold mb-2">No plants yet</h3>
                  <p className="mb-6">Start your growing journey by adding your first plant</p>
                  <button
                    onClick={() => setShowAddModal(true)}
                    className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg flex items-center space-x-2 mx-auto transition-colors"
                  >
                    <Plus size={20} />
                    <span>Add Your First Plant</span>
                  </button>
                </>
              ) : (
                <>
                  <div className="text-4xl mb-4">🔍</div>
                  <h3 className="text-xl font-semibold mb-2">No plants found</h3>
                  <p>Try adjusting your search or filter criteria</p>
                </>
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPlants.map((plant) => (
              <PlantCard
                key={plant.id}
                plant={plant}
                onSelect={setSelectedPlant}
                onUpdate={onUpdatePlant} // Pass onUpdatePlant directly
                tents={tents} // Pass tents prop
              />
            ))}
          </div>
        )}
      </div>

      {/* Add Plant Modal */}
      <AddPlantModal
        isOpen={showAddModal}
        tents={tents}
        onClose={() => setShowAddModal(false)}
        onAdd={handleAddPlant}
      />

      {/* Edit Plant Modal */}
      {/* <EditPlantModal // No longer needed here
        isOpen={!!editingPlant}
        plant={editingPlant}
        tents={tents}
        onClose={() => setEditingPlant(null)}
        onUpdate={handleUpdatePlant}
      /> */}
    </div>
  );
};
