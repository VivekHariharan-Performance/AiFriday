// src/components/campaigns/GamificationProfile.jsx
// User profile with points, badges, and rank

import React from 'react';
import { getUserRank, checkBadges } from '../../services/gamificationService';
import { badges, currentUserProfile } from '../../data/mockCampaigns';

const GamificationProfile = ({ userStats = currentUserProfile }) => {
  const userRank = getUserRank(userStats.totalPoints);
  const earnedBadges = badges.filter(b => userStats.earnedBadges.includes(b.id));

  const getNextRankProgress = () => {
    const currentRankIdx = Object.keys(userRank).length;
    const nextRank = userRank;
    const currentPoints = userStats.totalPoints;
    const pointsToNextRank = Math.max(0, (nextRank.maxPoints - currentPoints));
    const totalRankPoints = nextRank.maxPoints - nextRank.minPoints;
    const progress = ((currentPoints - userRank.minPoints) / totalRankPoints) * 100;

    return {
      progress: Math.min(progress, 100),
      pointsNeeded: pointsToNextRank,
      nextRankName: 'Platinum Champion', // In a real app, calculate this
    };
  };

  const rankProgress = getNextRankProgress();

  return (
    <div className="space-y-6">
      {/* Profile Card */}
      <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-xl shadow-xl p-6 text-white overflow-hidden relative">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full -ml-16 -mb-16"></div>

        <div className="relative z-10">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="text-5xl mb-2">{userStats.avatar}</div>
              <h2 className="text-2xl font-bold">{userStats.name}</h2>
              <p className="text-indigo-100 text-sm">{userStats.currentRank}</p>
            </div>
            <div className="text-right">
              <div className="text-4xl">{userRank.icon}</div>
              <div className="text-sm text-indigo-100 mt-1">Rank {userRank.name}</div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/20">
            <div className="text-center">
              <div className="text-2xl font-bold">{userStats.totalPoints}</div>
              <div className="text-xs text-indigo-100">Total Points</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{userStats.totalChallengesCompleted}</div>
              <div className="text-xs text-indigo-100">Challenges</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{userStats.streak}</div>
              <div className="text-xs text-indigo-100">Day Streak 🔥</div>
            </div>
          </div>
        </div>
      </div>

      {/* Rank Progress */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <span>📈</span>
          Rank Progress
        </h3>

        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {userRank.name} → Next Rank
            </span>
            <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
              {rankProgress.progress.toFixed(0)}%
            </span>
          </div>

          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
            <div
              className="h-3 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500"
              style={{ width: `${rankProgress.progress}%` }}
            ></div>
          </div>

          <p className="text-xs text-gray-600 dark:text-gray-400 text-center">
            {rankProgress.pointsNeeded > 0
              ? `${rankProgress.pointsNeeded} points to next rank`
              : '🎉 Rank up available!'}
          </p>
        </div>
      </div>

      {/* Badges Section */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <span>🎖️</span>
          Earned Badges ({earnedBadges.length})
        </h3>

        {earnedBadges.length > 0 ? (
          <div className="grid grid-cols-2 gap-3">
            {earnedBadges.map(badge => (
              <div
                key={badge.id}
                className={`p-4 rounded-lg bg-gradient-to-br ${badge.color} text-white hover:shadow-lg transition-all cursor-pointer group`}
              >
                <div className="text-3xl mb-2">{badge.icon}</div>
                <div className="font-semibold text-sm group-hover:scale-105 transition-transform origin-left">
                  {badge.name}
                </div>
                <div className="text-xs opacity-90 mt-1">{badge.description}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            <div className="text-4xl mb-2">🎯</div>
            <p>No badges earned yet. Keep completing campaigns!</p>
          </div>
        )}
      </div>

      {/* Achievements Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 text-center">
          <div className="text-3xl mb-2">🎯</div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {userStats.joinedCampaigns.length}
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400">Campaigns Joined</div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 text-center">
          <div className="text-3xl mb-2">⭐</div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {earnedBadges.length}
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400">Total Badges</div>
        </div>
      </div>
    </div>
  );
};

export default GamificationProfile;
