// src/components/campaigns/Campaigns.jsx
// Main campaigns page with filters and campaign grid

import React, { useState } from 'react';
import CampaignCard from './CampaignCard';
import CampaignDetail from './CampaignDetail';
import Leaderboard from './Leaderboard';
import GamificationProfile from './GamificationProfile';
import CampaignGenerator from './CampaignGenerator';
import { campaigns, leaderboardData, currentUserProfile, campaignLeaderboards } from '../../data/mockCampaigns';

const Campaigns = () => {
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [joinedCampaigns, setJoinedCampaigns] = useState(new Set(currentUserProfile.joinedCampaigns));
  const [activeFilter, setActiveFilter] = useState('all');
  const [showProfile, setShowProfile] = useState(false);
  const [showGenerator, setShowGenerator] = useState(false);
  const [displayedCampaigns, setDisplayedCampaigns] = useState(campaigns);

  // Handle adding generated campaigns
  const handleCampaignsGenerated = (newCampaigns) => {
    // Create new campaigns with unique IDs and mock data
    const addedCampaigns = newCampaigns.map((campaign, idx) => ({
      id: `generated-${Date.now()}-${idx}`,
      ...campaign,
      status: 'active',
      participants: Math.floor(Math.random() * 50) + 10,
      totalParticipants: 100,
      progress: Math.floor(Math.random() * 60) + 10,
      rewards: [
        { name: 'Participant', points: Math.round(campaign.points * 0.5) },
        { name: 'Finisher', points: campaign.points },
      ],
    }));

    // Add to displayed campaigns
    setDisplayedCampaigns([...displayedCampaigns, ...addedCampaigns]);
    setShowGenerator(false);
  };

  // Filter campaigns based on active filter
  const filteredCampaigns = displayedCampaigns.filter(campaign => {
    if (activeFilter === 'joined') return joinedCampaigns.has(campaign.id);
    if (activeFilter === 'available') return !joinedCampaigns.has(campaign.id);
    return true;
  });

  // Handle campaign join
  const handleJoinCampaign = (campaignId) => {
    const newJoined = new Set(joinedCampaigns);
    if (newJoined.has(campaignId)) {
      newJoined.delete(campaignId);
    } else {
      newJoined.add(campaignId);
    }
    setJoinedCampaigns(newJoined);
  };

  const campaignTypeEmojis = {
    running: '🏃',
    hydration: '💧',
    'healthy-eating': '🥗',
    'fitness-games': '🎮',
    wellness: '🧘',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 backdrop-blur-sm bg-opacity-90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <span>🏆</span>
              Wellness Campaigns
            </h1>
            <div className="flex gap-2">
              <button
                onClick={() => setShowGenerator(true)}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all font-semibold"
              >
                <span>🤖</span>
                <span className="hidden sm:inline">Generate</span>
              </button>
              <button
                onClick={() => setShowProfile(!showProfile)}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg hover:from-indigo-600 hover:to-purple-700 transition-all"
              >
                <span className="text-xl">{currentUserProfile.avatar}</span>
                <span className="hidden sm:inline font-semibold">My Stats</span>
              </button>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="flex gap-2 flex-wrap">
            {[
              { id: 'all', label: '📋 All Campaigns', count: displayedCampaigns.length },
              { id: 'active', label: '🔴 Active', count: displayedCampaigns.filter(c => c.status === 'active').length },
              { id: 'joined', label: '✅ Joined', count: joinedCampaigns.size },
              { id: 'available', label: '🆕 Available', count: displayedCampaigns.length - joinedCampaigns.size },
            ].map(filter => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  activeFilter === filter.id
                    ? 'bg-blue-500 text-white shadow-lg'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {filter.label} ({filter.count})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Campaigns Grid - Main Content */}
          <div className="lg:col-span-3">
            {/* Campaign Type Filters */}
            <div className="mb-6">
              <h2 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-3 uppercase">
                Campaign Types
              </h2>
              <div className="flex flex-wrap gap-2">
                {['all', 'running', 'hydration', 'healthy-eating', 'fitness-games', 'wellness'].map(type => (
                  <button
                    key={type}
                    className="px-3 py-1.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all"
                  >
                    {type === 'all' ? '🎯 All Types' : campaignTypeEmojis[type] || '📌'}{' '}
                    {type !== 'all' ? type.charAt(0).toUpperCase() + type.slice(1).replace('-', ' ') : ''}
                  </button>
                ))}
              </div>
            </div>

            {/* Campaigns Grid */}
            {filteredCampaigns.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredCampaigns.map(campaign => (
                  <CampaignCard
                    key={campaign.id}
                    campaign={campaign}
                    isJoined={joinedCampaigns.has(campaign.id)}
                    onJoin={handleJoinCampaign}
                    onClick={() => setSelectedCampaign(campaign)}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 bg-white dark:bg-gray-800 rounded-xl">
                <div className="text-5xl mb-4">🎯</div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No campaigns found</h3>
                <p className="text-gray-600 dark:text-gray-400 text-center">
                  {activeFilter === 'joined'
                    ? 'Join campaigns to get started!'
                    : 'Adjust your filters or join more campaigns'}
                </p>
              </div>
            )}
          </div>

          {/* Sidebar - Leaderboard & Stats */}
          <div className="lg:col-span-1 space-y-6">
            {/* Global Leaderboard */}
            <div className="sticky top-20">
              <Leaderboard leaderboardData={leaderboardData} />

              {/* Quick Stats */}
              <div className="mt-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">📊 Your Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Total Points</span>
                    <span className="font-bold text-blue-600 dark:text-blue-400">
                      {currentUserProfile.totalPoints}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Campaigns Joined</span>
                    <span className="font-bold text-green-600 dark:text-green-400">
                      {joinedCampaigns.size}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Day Streak</span>
                    <span className="font-bold text-red-600 dark:text-red-400">
                      {currentUserProfile.streak}🔥
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Badges Earned</span>
                    <span className="font-bold text-yellow-600 dark:text-yellow-400">
                      {currentUserProfile.earnedBadges.length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Campaign Detail Modal */}
      {selectedCampaign && (
        <CampaignDetail
          campaign={selectedCampaign}
          onBack={() => setSelectedCampaign(null)}
          leaderboardData={campaignLeaderboards[selectedCampaign.id]}
        />
      )}

      {/* Profile Sidebar */}
      {showProfile && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 overflow-y-auto">
          <div className="min-h-screen flex items-center justify-center p-4 py-8">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full max-h-screen overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">My Profile</h2>
                  <button
                    onClick={() => setShowProfile(false)}
                    className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <GamificationProfile userStats={currentUserProfile} />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Campaign Generator Modal */}
      <CampaignGenerator
        isOpen={showGenerator}
        onClose={() => setShowGenerator(false)}
        onCampaignsGenerated={handleCampaignsGenerated}
      />
    </div>
  );
};

export default Campaigns;
