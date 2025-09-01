import React, { useState } from 'react';
import { Calendar, CheckCircle, Clock } from 'lucide-react';
import { FeedSchedule, Plant } from '../types';
import { FeedCalculator } from '../components/FeedSchedule/FeedCalculator';

interface ScheduleViewProps {
  schedule: FeedSchedule[];
  plants: Plant[];
  onScheduleCreate: (schedule: FeedSchedule) => void;
}

export const ScheduleView: React.FC<ScheduleViewProps> = ({ schedule, plants, onScheduleCreate }) => {
  const [activeTab, setActiveTab] = useState<'calculator' | 'schedule'>('calculator');

  const upcomingFeeds = schedule
    .filter(feed => !feed.completed)
    .sort((a, b) => new Date(a.scheduledDate).getTime() - new Date(b.scheduledDate).getTime());

  const completedFeeds = schedule.filter(feed => feed.completed);

  return (
    <div className="p-4 pb-20">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white">Feed Schedule</h2>
        <p className="text-gray-400">Gaia Green nutrient calculator and scheduling</p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-4 mb-6">
        <button
          onClick={() => setActiveTab('calculator')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'calculator'
              ? 'bg-green-600 text-white'
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          }`}
        >
          Feed Calculator
        </button>
        
        <button
          onClick={() => setActiveTab('schedule')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'schedule'
              ? 'bg-green-600 text-white'
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          }`}
        >
          Schedule Overview
        </button>
      </div>

      {/* Content */}
      {activeTab === 'calculator' ? (
        <FeedCalculator onScheduleCreated={onScheduleCreate} />
      ) : (
        <div className="space-y-6">
          {/* Upcoming Feeds */}
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center space-x-2 mb-4">
              <Clock className="text-yellow-400" size={20} />
              <h3 className="text-lg font-semibold text-white">Upcoming Feeds</h3>
            </div>
            
            <div className="space-y-3">
              {upcomingFeeds.length > 0 ? (
                upcomingFeeds.map((feed) => (
                  <div key={feed.id} className="bg-gray-700 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white font-medium">
                        Week {feed.week} Feed
                      </span>
                      <span className="text-gray-400 text-sm">
                        {new Date(feed.scheduledDate).toLocaleDateString()}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-400">All Purpose: </span>
                        <span className="text-green-400 font-medium">{feed.gaiaGreenMix.allPurpose}g</span>
                      </div>
                      <div>
                        <span className="text-gray-400">Power Bloom: </span>
                        <span className="text-purple-400 font-medium">{feed.gaiaGreenMix.powerBloom}g</span>
                      </div>
                      <div>
                        <span className="text-gray-400">pH: </span>
                        <span className="text-blue-400 font-medium">{feed.ph}</span>
                      </div>
                      <div>
                        <span className="text-gray-400">EC: </span>
                        <span className="text-cyan-400 font-medium">{feed.ec}</span>
                      </div>
                    </div>
                    
                    <button className="mt-3 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm transition-colors">
                      Mark as Complete
                    </button>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <Calendar className="text-gray-600 mx-auto mb-2" size={32} />
                  <p className="text-gray-400">No upcoming feeds scheduled</p>
                </div>
              )}
            </div>
          </div>

          {/* Completed Feeds */}
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center space-x-2 mb-4">
              <CheckCircle className="text-green-400" size={20} />
              <h3 className="text-lg font-semibold text-white">Feed History</h3>
            </div>
            
            <div className="space-y-3">
              {completedFeeds.length > 0 ? (
                completedFeeds.slice(0, 5).map((feed) => (
                  <div key={feed.id} className="bg-gray-700 rounded-lg p-4 opacity-75">
                    <div className="flex items-center justify-between">
                      <span className="text-white font-medium">Week {feed.week} Feed</span>
                      <span className="text-green-400 text-sm">Completed</span>
                    </div>
                    <p className="text-gray-400 text-sm mt-1">
                      {new Date(feed.scheduledDate).toLocaleDateString()}
                    </p>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <CheckCircle className="text-gray-600 mx-auto mb-2" size={32} />
                  <p className="text-gray-400">No completed feeds yet</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
