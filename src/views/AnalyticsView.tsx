import React from 'react';
import { TrendingUp, Calendar, Leaf, BarChart3, PieChart, Activity } from 'lucide-react';
import { Plant, GrowEvent } from '../types';

interface AnalyticsViewProps {
  plants: Plant[];
  events: GrowEvent[];
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ plants, events }) => {
  // Calculate analytics data
  const stageDistribution = {
    flowering: plants.filter(p => p.stage === 'flowering').length,
    vegetative: plants.filter(p => p.stage === 'vegetative').length,
    seedling: plants.filter(p => p.stage === 'seedling').length,
    harvest: plants.filter(p => p.stage === 'harvest').length,
  };

  const healthDistribution = {
    excellent: plants.filter(p => p.health === 'excellent').length,
    good: plants.filter(p => p.health === 'good').length,
    fair: plants.filter(p => p.health === 'fair').length,
    poor: plants.filter(p => p.health === 'poor').length,
  };

  const averageHeight = plants.length > 0 
    ? Math.round(plants.reduce((sum, plant) => sum + plant.height, 0) / plants.length)
    : 0;

  const totalEvents = events.length;
  const recentEvents = events.filter(event => {
    const eventDate = new Date(event.date);
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    return eventDate >= weekAgo;
  }).length;

  const strainCount = new Set(plants.map(p => p.strain)).size;

  // Calculate yield analytics
  const harvestedPlants = plants.filter(p => p.stage === 'harvested' && p.finalYield && p.finalYield > 0);
  const totalYield = harvestedPlants.reduce((sum, plant) => {
    // Convert to grams for consistent calculation
    const yieldInGrams = plant.yieldUnit === 'ounces' ? (plant.finalYield || 0) * 28.35 : (plant.finalYield || 0);
    return sum + yieldInGrams;
  }, 0);
  const averageYield = harvestedPlants.length > 0 ? totalYield / harvestedPlants.length : 0;

  // Calculate yield by strain
  const yieldByStrain = new Map<string, { totalYield: number; plantCount: number; avgYield: number }>();
  harvestedPlants.forEach(plant => {
    const yieldInGrams = plant.yieldUnit === 'ounces' ? (plant.finalYield || 0) * 28.35 : (plant.finalYield || 0);
    if (!yieldByStrain.has(plant.strain)) {
      yieldByStrain.set(plant.strain, { totalYield: 0, plantCount: 0, avgYield: 0 });
    }
    const strainData = yieldByStrain.get(plant.strain)!;
    strainData.totalYield += yieldInGrams;
    strainData.plantCount += 1;
    strainData.avgYield = strainData.totalYield / strainData.plantCount;
  });

  return (
    <div className="p-4 pb-20 space-y-6">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white">Analytics & History</h2>
        <p className="text-gray-400">Track your cultivation performance and growth trends</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center space-x-2 mb-2">
            <TrendingUp className="text-green-400" size={20} />
            <span className="text-gray-400 text-sm">Avg. Height</span>
          </div>
          <p className="text-2xl font-bold text-white">{averageHeight} cm</p>
          <p className="text-green-400 text-xs">+12% this month</p>
        </div>

        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center space-x-2 mb-2">
            <Activity className="text-blue-400" size={20} />
            <span className="text-gray-400 text-sm">Activity</span>
          </div>
          <p className="text-2xl font-bold text-white">{recentEvents}</p>
          <p className="text-gray-400 text-xs">events this week</p>
        </div>

        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center space-x-2 mb-2">
            <Leaf className="text-purple-400" size={20} />
            <span className="text-gray-400 text-sm">Strains</span>
          </div>
          <p className="text-2xl font-bold text-white">{strainCount}</p>
          <p className="text-gray-400 text-xs">varieties grown</p>
        </div>

        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex items-center space-x-2 mb-2">
            <Leaf className="text-yellow-400" size={20} />
            <span className="text-gray-400 text-sm">Total Yield</span>
          </div>
          <p className="text-2xl font-bold text-white">{Math.round(totalYield)}g</p>
          <p className="text-gray-400 text-xs">{harvestedPlants.length} harvested plants</p>
        </div>
      </div>

      {/* Growth Stage Distribution */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <div className="flex items-center space-x-2 mb-4">
          <PieChart className="text-green-400" size={20} />
          <h3 className="text-lg font-semibold text-white">Growth Stage Distribution</h3>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Object.entries(stageDistribution).map(([stage, count]) => {
            const percentage = plants.length > 0 ? Math.round((count / plants.length) * 100) : 0;
            const colors = {
              flowering: 'bg-purple-500',
              vegetative: 'bg-green-500',
              seedling: 'bg-yellow-500',
              harvest: 'bg-orange-500'
            };
            
            return (
              <div key={stage} className="text-center">
                <div className="mb-2">
                  <div className="w-16 h-16 rounded-full bg-gray-700 mx-auto flex items-center justify-center">
                    <div className={`w-12 h-12 rounded-full ${colors[stage as keyof typeof colors]} flex items-center justify-center text-white font-bold`}>
                      {count}
                    </div>
                  </div>
                </div>
                <p className="text-white font-medium capitalize">{stage}</p>
                <p className="text-gray-400 text-sm">{percentage}%</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Health Overview */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <div className="flex items-center space-x-2 mb-4">
          <Activity className="text-blue-400" size={20} />
          <h3 className="text-lg font-semibold text-white">Plant Health Overview</h3>
        </div>
        
        <div className="space-y-3">
          {Object.entries(healthDistribution).map(([health, count]) => {
            const percentage = plants.length > 0 ? (count / plants.length) * 100 : 0;
            const colors = {
              excellent: 'bg-green-500',
              good: 'bg-yellow-500',
              fair: 'bg-orange-500',
              poor: 'bg-red-500'
            };
            
            return (
              <div key={health} className="flex items-center space-x-3">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-white font-medium capitalize">{health}</span>
                    <span className="text-gray-400 text-sm">{count} plants</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${colors[health as keyof typeof colors]}`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
                <span className="text-gray-400 text-sm w-12 text-right">
                  {Math.round(percentage)}%
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Yield Analytics */}
      {harvestedPlants.length > 0 && (
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="flex items-center space-x-2 mb-4">
            <BarChart3 className="text-yellow-400" size={20} />
            <h3 className="text-lg font-semibold text-white">Yield Analytics</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-gray-700 rounded-lg p-4 text-center">
              <p className="text-2xl font-bold text-green-400">{Math.round(totalYield)}g</p>
              <p className="text-gray-400 text-sm">Total Yield</p>
            </div>
            
            <div className="bg-gray-700 rounded-lg p-4 text-center">
              <p className="text-2xl font-bold text-yellow-400">{Math.round(averageYield)}g</p>
              <p className="text-gray-400 text-sm">Average per Plant</p>
            </div>
            
            <div className="bg-gray-700 rounded-lg p-4 text-center">
              <p className="text-2xl font-bold text-purple-400">{harvestedPlants.length}</p>
              <p className="text-gray-400 text-sm">Harvested Plants</p>
            </div>
          </div>

          {/* Yield by Strain */}
          {yieldByStrain.size > 0 && (
            <div>
              <h4 className="text-white font-medium mb-3">Yield by Strain</h4>
              <div className="space-y-3">
                {Array.from(yieldByStrain.entries())
                  .sort(([,a], [,b]) => b.avgYield - a.avgYield)
                  .map(([strain, data]) => (
                    <div key={strain} className="bg-gray-700 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-white font-medium">{strain}</span>
                        <span className="text-green-400 font-bold">{Math.round(data.avgYield)}g avg</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-400">{data.plantCount} plants harvested</span>
                        <span className="text-gray-400">{Math.round(data.totalYield)}g total</span>
                      </div>
                      
                      {/* Yield bar */}
                      <div className="mt-2">
                        <div className="w-full bg-gray-600 rounded-full h-2">
                          <div
                            className="bg-green-500 h-2 rounded-full transition-all duration-300"
                            style={{ 
                              width: `${Math.min((data.avgYield / Math.max(...Array.from(yieldByStrain.values()).map(v => v.avgYield))) * 100, 100)}%` 
                            }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Recent Activity Timeline */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <div className="flex items-center space-x-2 mb-4">
          <Calendar className="text-purple-400" size={20} />
          <h3 className="text-lg font-semibold text-white">Recent Growth Events</h3>
        </div>
        
        <div className="space-y-4">
          {events
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
            .slice(0, 10)
            .map((event, index) => (
              <div key={event.id} className="flex space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-3 h-3 bg-green-400 rounded-full mt-2"></div>
                  {index < 9 && (
                    <div className="w-0.5 h-8 bg-gray-600 ml-1 mt-1"></div>
                  )}
                </div>
                
                <div className="flex-1 pb-4">
                  <p className="text-white font-medium">{event.description}</p>
                  <p className="text-gray-400 text-sm">
                    {new Date(event.date).toLocaleDateString()} • {event.type}
                  </p>
                </div>
              </div>
            ))}
            
          {events.length === 0 && (
            <div className="text-center py-8">
              <Calendar className="text-gray-600 mx-auto mb-2" size={32} />
              <p className="text-gray-400">No events recorded yet</p>
            </div>
          )}
        </div>
      </div>

      {/* Performance Insights */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <div className="flex items-center space-x-2 mb-4">
          <BarChart3 className="text-yellow-400" size={20} />
          <h3 className="text-lg font-semibold text-white">Performance Insights</h3>
        </div>
        
        <div className="space-y-4">
          <div className="bg-gray-700 rounded-lg p-4">
            <h4 className="text-white font-medium mb-2">Growth Rate Analysis</h4>
            <p className="text-gray-300 text-sm mb-2">
              Your plants are showing excellent growth with an average height increase of 12% this month.
            </p>
            <div className="flex items-center space-x-2">
              <TrendingUp className="text-green-400" size={16} />
              <span className="text-green-400 text-sm">Above average performance</span>
            </div>
          </div>
          
          <div className="bg-gray-700 rounded-lg p-4">
            <h4 className="text-white font-medium mb-2">Health Recommendations</h4>
            <p className="text-gray-300 text-sm mb-2">
              {healthDistribution.excellent + healthDistribution.good} of {plants.length} plants are in good health. 
              {healthDistribution.fair + healthDistribution.poor > 0 && 
                " Consider reviewing care routines for plants showing fair or poor health."
              }
            </p>
            <div className="flex items-center space-x-2">
              <Activity className="text-blue-400" size={16} />
              <span className="text-blue-400 text-sm">Monitor regularly</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
