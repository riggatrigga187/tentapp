import React, { useState } from 'react';
import { Settings, Download, FileText, X, Loader2, Smartphone } from 'lucide-react';
import { Plant, GrowEvent, Tent } from '../../types';
import { exportPlantsToPDF } from '../../utils/pdfExport';
import { usePWA } from '../../hooks/usePWA';

interface SettingsMenuProps {
  plants: Plant[];
  events: GrowEvent[];
  tents: Tent[];
}

export const SettingsMenu: React.FC<SettingsMenuProps> = ({ plants, events, tents }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const { 
    isInstallable, 
    installApp, 
    isInstalled, 
    debugPWAStatus, 
    showInstallPrompt,
    installInstructions
  } = usePWA();

  const handleExportPDF = async (includeHarvested: boolean = true) => {
    try {
      setIsExporting(true);
      await exportPlantsToPDF({
        plants,
        events,
        tents,
        includeHarvested
      });
    } catch (error) {
      console.error('Error exporting PDF:', error);
      alert('Failed to export PDF. Please try again.');
    } finally {
      setIsExporting(false);
      setIsOpen(false);
    }
  };

  // Debug function for manual testing
  const handleDebug = () => {
    debugPWAStatus();
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-800 transition-colors"
      >
        <Settings size={20} />
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Menu */}
          <div className="absolute right-0 top-full mt-2 w-64 bg-gray-800 rounded-lg border border-gray-700 shadow-xl z-50">
            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white font-semibold">Settings</h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-400 hover:text-white"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-3">
                <div>
                  <h4 className="text-gray-300 text-sm font-medium mb-2 flex items-center space-x-2">
                    <FileText size={16} />
                    <span>Export Reports</span>
                  </h4>
                  
                  <div className="space-y-2">
                    <button
                      onClick={() => handleExportPDF(true)}
                      disabled={isExporting || plants.length === 0}
                      className="w-full flex items-center space-x-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white px-3 py-2 rounded-lg text-sm transition-colors"
                    >
                      {isExporting ? (
                        <Loader2 className="animate-spin" size={16} />
                      ) : (
                        <Download size={16} />
                      )}
                      <span>
                        {isExporting ? 'Generating...' : 'All Plants Report'}
                      </span>
                    </button>
                    
                    <button
                      onClick={() => handleExportPDF(false)}
                      disabled={isExporting || plants.filter(p => p.stage !== 'harvested').length === 0}
                      className="w-full flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white px-3 py-2 rounded-lg text-sm transition-colors"
                    >
                      {isExporting ? (
                        <Loader2 className="animate-spin" size={16} />
                      ) : (
                        <Download size={16} />
                      )}
                      <span>
                        {isExporting ? 'Generating...' : 'Active Plants Only'}
                      </span>
                    </button>
                  </div>
                  
                  <p className="text-gray-400 text-xs mt-2">
                    Export detailed plant information, growth events, and statistics to PDF
                  </p>
                </div>

                {/* PWA Install Section */}
                <div className="border-t border-gray-700 pt-3">
                  <h4 className="text-gray-300 text-sm font-medium mb-2 flex items-center space-x-2">
                    <Smartphone size={16} />
                    <span>Install App</span>
                  </h4>
                  
                  {installInstructions ? (
                    <div className="bg-blue-900/30 border border-blue-700/50 rounded-lg p-3 mb-2">
                      <p className="text-blue-300 text-xs whitespace-pre-line">
                        {installInstructions}
                      </p>
                    </div>
                  ) : null}
                  
                  {isInstallable ? (
                    <>
                      <button
                        onClick={installApp}
                        className="w-full flex items-center justify-center space-x-2 bg-purple-600 hover:bg-purple-700 text-white px-3 py-2 rounded-lg text-sm transition-colors"
                      >
                        <Download size={16} />
                        <span>Install as App</span>
                      </button>
                      
                      <p className="text-gray-400 text-xs mt-2">
                        Add this app to your home screen for a native experience
                      </p>
                    </>
                  ) : isInstalled ? (
                    <div className="text-green-400 text-sm flex items-center space-x-2">
                      <Smartphone size={16} />
                      <span>App Installed</span>
                    </div>
                  ) : (
                    <div className="text-gray-400 text-xs">
                      Install option not available in current browser
                    </div>
                  )}
                </div>

                {/* Debug Info */}
                <div className="border-t border-gray-700 pt-3">
                  <button 
                    onClick={handleDebug}
                    className="text-blue-400 hover:text-blue-300 text-xs"
                  >
                    Debug PWA Status
                  </button>
                  <p className="text-gray-500 text-xs mt-1">
                    Click to see console debug info
                  </p>
                </div>

                <div className="border-t border-gray-700 pt-3">
                  <div className="text-gray-400 text-xs space-y-1">
                    <p>• {plants.length} total plants</p>
                    <p>• {plants.filter(p => p.stage !== 'harvested').length} active plants</p>
                    <p>• {plants.filter(p => p.stage === 'harvested').length} harvested plants</p>
                    <p>• {events.length} recorded events</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
