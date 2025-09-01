import React, { useState, useEffect } from 'react';
import { X, Camera, Plus, Upload } from 'lucide-react';
import { Plant } from '../../types';

interface EditPlantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (plant: Plant) => void;
  plant: Plant | null;
  tents: Array<{ id: string; name: string }>;
}

export const EditPlantModal: React.FC<EditPlantModalProps> = ({ 
  isOpen, 
  onClose, 
  onUpdate, 
  plant, 
  tents 
}) => {
  const [formData, setFormData] = useState({
    name: '',
    strain: '',
    stage: 'seedling' as Plant['stage'],
    tentId: tents[0]?.id || '',
    plantedDate: '',
    expectedHarvestDate: '',
    notes: '',
    health: 'excellent' as Plant['health'],
    height: 0,
    photos: [] as string[],
    finalYield: 0,
    yieldUnit: 'grams' as Plant['yieldUnit'],
    harvestDate: ''
  });

  const [photoUrl, setPhotoUrl] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  // Update form data when plant changes
  useEffect(() => {
    if (plant) {
      setFormData({
        name: plant.name,
        strain: plant.strain,
        stage: plant.stage,
        tentId: plant.tentId,
        plantedDate: plant.plantedDate,
        expectedHarvestDate: plant.expectedHarvestDate || '',
        notes: plant.notes,
        health: plant.health,
        height: plant.height,
        photos: [...plant.photos],
        finalYield: plant.finalYield || 0,
        yieldUnit: plant.yieldUnit || 'grams',
        harvestDate: plant.harvestDate || ''
      });
    }
  }, [plant]);

  if (!isOpen || !plant) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Convert uploaded files to data URLs
    const processFiles = async () => {
      const fileUrls: string[] = [];
      
      for (const file of uploadedFiles) {
        const reader = new FileReader();
        const dataUrl = await new Promise<string>((resolve) => {
          reader.onload = () => resolve(reader.result as string);
          reader.readAsDataURL(file);
        });
        fileUrls.push(dataUrl);
      }
      
      const allPhotos = [...formData.photos, ...fileUrls];
      
      const updatedPlant: Plant = {
        ...plant,
        ...formData,
        photos: allPhotos
      };

      onUpdate(updatedPlant);
      onClose();
    };
    
    processFiles();
  };

  const addPhoto = () => {
    if (photoUrl.trim()) {
      setFormData(prev => ({
        ...prev,
        photos: [...prev.photos, photoUrl.trim()]
      }));
      setPhotoUrl('');
    }
  };

  const removePhoto = (index: number) => {
    setFormData(prev => ({
      ...prev,
      photos: prev.photos.filter((_, i) => i !== index)
    }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const imageFiles = files.filter(file => file.type.startsWith('image/'));
    setUploadedFiles(prev => [...prev, ...imageFiles]);
  };

  const removeUploadedFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-gray-800 rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-gray-700">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">Edit Plant</h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-700"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Plant Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-green-400 focus:outline-none"
                placeholder="e.g., Purple Haze #1"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Strain *
              </label>
              <input
                type="text"
                required
                value={formData.strain}
                onChange={(e) => setFormData(prev => ({ ...prev, strain: e.target.value }))}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-green-400 focus:outline-none"
                placeholder="e.g., Purple Haze"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Growth Stage
              </label>
              <select
                value={formData.stage}
                onChange={(e) => setFormData(prev => ({ ...prev, stage: e.target.value as Plant['stage'] }))}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-green-400 focus:outline-none"
              >
                <option value="seed">Seed</option>
                <option value="seedling">Seedling</option>
                <option value="vegetative">Vegetative</option>
                <option value="flowering">Flowering</option>
                <option value="harvested">Harvested</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Tent/Room
              </label>
              <select
                value={formData.tentId}
                onChange={(e) => setFormData(prev => ({ ...prev, tentId: e.target.value }))}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-green-400 focus:outline-none"
              >
                {tents.map(tent => (
                  <option key={tent.id} value={tent.id}>{tent.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Planted Date
              </label>
              <input
                type="date"
                value={formData.plantedDate}
                onChange={(e) => setFormData(prev => ({ ...prev, plantedDate: e.target.value }))}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-green-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Expected Harvest Date
              </label>
              <input
                type="date"
                value={formData.expectedHarvestDate}
                onChange={(e) => setFormData(prev => ({ ...prev, expectedHarvestDate: e.target.value }))}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-green-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Health Status
              </label>
              <select
                value={formData.health}
                onChange={(e) => setFormData(prev => ({ ...prev, health: e.target.value as Plant['health'] }))}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-green-400 focus:outline-none"
              >
                <option value="excellent">Excellent</option>
                <option value="good">Good</option>
                <option value="fair">Fair</option>
                <option value="poor">Poor</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Height (cm)
              </label>
              <input
                type="number"
                min="0"
                value={formData.height}
                onChange={(e) => setFormData(prev => ({ ...prev, height: parseInt(e.target.value) || 0 }))}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-green-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Yield Information (only for harvested plants) */}
          {formData.stage === 'harvested' && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Final Yield
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.1"
                    value={formData.finalYield}
                    onChange={(e) => setFormData(prev => ({ ...prev, finalYield: parseFloat(e.target.value) || 0 }))}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-green-400 focus:outline-none"
                    placeholder="0.0"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Yield Unit
                  </label>
                  <select
                    value={formData.yieldUnit}
                    onChange={(e) => setFormData(prev => ({ ...prev, yieldUnit: e.target.value as Plant['yieldUnit'] }))}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-green-400 focus:outline-none"
                  >
                    <option value="grams">Grams</option>
                    <option value="ounces">Ounces</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Actual Harvest Date
                </label>
                <input
                  type="date"
                  value={formData.harvestDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, harvestDate: e.target.value }))}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-green-400 focus:outline-none"
                />
              </div>
            </>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Notes
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
              rows={3}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-green-400 focus:outline-none"
              placeholder="Add any notes about this plant..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Photos
            </label>
            
            {/* URL Input */}
            <div className="flex space-x-2 mb-3">
              <input
                type="url"
                value={photoUrl}
                onChange={(e) => setPhotoUrl(e.target.value)}
                placeholder="Enter photo URL..."
                className="flex-1 bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-green-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={addPhoto}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                <Plus size={16} />
              </button>
            </div>
            
            {/* File Upload */}
            <div className="mb-3">
              <label className="flex items-center justify-center w-full h-12 border-2 border-dashed border-gray-600 rounded-lg cursor-pointer hover:border-green-400 transition-colors">
                <div className="flex items-center space-x-2 text-gray-400">
                  <Upload size={16} />
                  <span className="text-sm">Upload local photos</span>
                </div>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>
            
            {/* Display uploaded files */}
            {uploadedFiles.length > 0 && (
              <div className="mb-3">
                <h4 className="text-sm font-medium text-gray-300 mb-2">Uploaded Files:</h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {uploadedFiles.map((file, index) => (
                    <div key={index} className="relative">
                      <img
                        src={URL.createObjectURL(file)}
                        alt={`Upload ${index + 1}`}
                        className="w-full h-20 object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => removeUploadedFile(index)}
                        className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                      >
                        <X size={12} />
                      </button>
                      <div className="absolute bottom-1 left-1 bg-black/50 text-white text-xs px-1 rounded">
                        {file.name.length > 10 ? file.name.substring(0, 10) + '...' : file.name}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {/* Display URL photos */}
            {formData.photos.length > 0 && (
              <div className="mb-3">
                <h4 className="text-sm font-medium text-gray-300 mb-2">URL Photos:</h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {formData.photos.map((photo, index) => (
                  <div key={index} className="relative">
                    <img
                      src={photo}
                      alt={`Plant photo ${index + 1}`}
                      className="w-full h-20 object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => removePhoto(index)}
                      className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex space-x-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg transition-colors"
            >
              Update Plant
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
