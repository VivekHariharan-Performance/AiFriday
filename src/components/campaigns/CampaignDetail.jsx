// src/components/campaigns/CampaignDetail.jsx
// Detailed view of a single campaign with leaderboard and progress

import React, { useState, useEffect } from 'react';
import Leaderboard from './Leaderboard';
import { calculateProgress, getAchievementText, getNextMilestone, getLeaderboardPosition } from '../../services/gamificationService';
import { campaignLeaderboards } from '../../data/mockCampaigns';

const CampaignDetail = ({ campaign, onBack, leaderboardData }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const progress = calculateProgress(campaign.userProgress, campaign.userGoal);
  const achievementText = getAchievementText(progress);
  const nextMilestone = getNextMilestone(campaign, campaign.userProgress);
  const userLeaderboard = leaderboardData || campaignLeaderboards[campaign.id] || [];

  const userPosition = userLeaderboard.findIndex(entry => entry.rank === 3) + 1;
  const userStats = userLeaderboard[2]; // Assuming user is at rank 3

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 overflow-y-auto">
      <div className="min-h-screen flex items-center justify-center p-4 py-8">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-4xl w-full">
          {/* Header */}
          <div className="relative h-48 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500">
            {/* Close Button */}
            <button
              onClick={onBack}
              className="absolute top-4 right-4 z-10 bg-white/20 hover:bg-white/30 text-white rounded-lg p-2 transition-all"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Content */}
            <div className="absolute inset-0 flex items-end p-6">
              <div className="flex items-end gap-4 w-full">
                <div className="text-6xl">{campaign.icon}</div>
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-white mb-2">{campaign.title}</h1>
                  <p className="text-white/90">{campaign.description_long}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content with Tabs */}
          <div className="p-6">
            {/* Tabs */}
            <div className="flex gap-4 mb-6 border-b border-gray-200 dark:border-gray-700">
              {['overview', 'leaderboard', 'rewards'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 font-semibold transition-all border-b-2 ${
                    activeTab === tab
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                  }`}
                >
                  {tab === 'overview' && '📊 Overview'}
                  {tab === 'leaderboard' && '🏆 Leaderboard'}
                  {tab === 'rewards' && '🎁 Rewards'}
                </button>
              ))}
            </div>

            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Progress Section */}
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Your Progress</h3>

                  <div className="space-y-4">
                    {/* Progress Bar */}
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Goal Progress
                        </span>
                        <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
                          {campaign.userProgress} / {campaign.userGoal}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                        <div
                          className="h-3 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 transition-all duration-500"
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                        {Math.round(progress)}% complete
                      </p>
                    </div>

                    {/* Achievement */}
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-4 flex items-center gap-3">
                      <span className="text-3xl">{achievementText.includes('🎉') ? '🎉' : achievementText.includes('💪') ? '💪' : '⚡'}</span>
                      <div>
                        <div className="font-bold text-gray-900 dark:text-white">{achievementText}</div>
                        {nextMilestone && (
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            {nextMilestone.remaining} more to reach {nextMilestone.label}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Campaign Details Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4">
                    <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Difficulty</div>
                    <div className="text-lg font-bold text-gray-900 dark:text-white">
                      {campaign.difficulty}
                    </div>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4">
                    <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Total Participants</div>
                    <div className="text-lg font-bold text-gray-900 dark:text-white">
                      {campaign.totalParticipants}
                    </div>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4">
                    <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Duration</div>
                    <div className="text-sm font-bold text-gray-900 dark:text-white">
                      {new Date(campaign.startDate).toLocaleDateString()} - {new Date(campaign.endDate).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4">
                    <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Status</div>
                    <div className="text-lg font-bold">
                      <span className="text-emerald-600 dark:text-emerald-400">● Active</span>
                    </div>
                  </div>
                </div>

                {/* Tips Section */}
                <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                  <div className="flex gap-3">
                    <span className="text-xl">💡</span>
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-white mb-1">Pro Tip</div>
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        Stay consistent! Users who complete their daily goals for 7+ consecutive days earn bonus points and exclusive badges.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Leaderboard Tab */}
            {activeTab === 'leaderboard' && (
              <Leaderboard
                leaderboardData={userLeaderboard}
                campaignTitle={campaign.title}
                userPosition={userStats}
              />
            )}

            {/* Rewards Tab */}
            {activeTab === 'rewards' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {campaign.rewards.map((reward, idx) => (
                  <div
                    key={idx}
                    className="bg-gradient-to-br from-yellow-100 to-orange-100 dark:from-yellow-900/30 dark:to-orange-900/30 rounded-xl p-6 text-center hover:shadow-lg transition-all"
                  >
                    <div className="text-4xl mb-3">{reward.icon}</div>
                    <h4 className="font-bold text-gray-900 dark:text-white mb-2">{reward.name}</h4>
                    <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                      +{reward.points}
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400 mt-2">Points</div>
                  </div>
                ))}
              </div>
            )}

            {/* Close Button */}
            <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
              <button
                onClick={onBack}
                className="w-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-semibold py-2 px-4 rounded-lg transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampaignDetail;
