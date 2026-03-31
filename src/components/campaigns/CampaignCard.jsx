// src/components/campaigns/CampaignCard.jsx
// Individual campaign card for campaigns grid

import React, { useState } from 'react';
import { calculateProgress, getAchievementText } from '../../services/gamificationService';

const CampaignCard = ({ campaign, isJoined, onJoin, onClick }) => {
  const [hoveredReward, setHoveredReward] = useState(null);
  const progress = calculateProgress(campaign.userProgress, campaign.userGoal);
  const achievementText = getAchievementText(progress);

  const getDifficultyColor = (difficulty) => {
    const colors = {
      Easy: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
      Medium: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400',
      Hard: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
    };
    return colors[difficulty] || colors.Medium;
  };

  const getStatusColor = (status) => {
    return status === 'active'
      ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400'
      : 'bg-gray-100 dark:bg-gray-900/30 text-gray-700 dark:text-gray-400';
  };

  return (
    <div
      onClick={onClick}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer group hover:-translate-y-1"
    >
      {/* Header with Icon */}
      <div className="relative h-32 bg-gradient-to-br from-blue-500 via-blue-400 to-cyan-400 dark:from-blue-700 dark:via-blue-600 dark:to-cyan-600 p-6 flex items-end justify-between group-hover:shadow-lg">
        <div className="text-5xl">{campaign.icon}</div>
        <div className="flex gap-2">
          <span className={`text-xs font-semibold px-3 py-1 rounded-full ${getDifficultyColor(campaign.difficulty)}`}>
            {campaign.difficulty}
          </span>
          <span className={`text-xs font-semibold px-3 py-1 rounded-full ${getStatusColor(campaign.status)}`}>
            {campaign.status === 'active' ? '🔴 Active' : 'Completed'}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Title and Description */}
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
          {campaign.title}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
          {campaign.description}
        </p>

        {/* Duration Badge */}
        <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mb-4">
          <span>📅</span>
          <span>
            {new Date(campaign.startDate).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
            })}{' '}
            -
            {new Date(campaign.endDate).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
            })}
          </span>
        </div>

        {/* Progress Section - Only show if joined */}
        {isJoined && (
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {campaign.userProgress} / {campaign.userGoal}
              </span>
              <span className="text-xs font-bold text-blue-600 dark:text-blue-400">
                {Math.round(progress)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <div className="mt-2 text-xs text-center font-semibold text-blue-600 dark:text-blue-400">
              {achievementText}
            </div>
          </div>
        )}

        {/* Participation Info */}
        <div className="flex items-center gap-4 mb-4 p-3 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
          <div className="text-center flex-1">
            <div className="text-lg font-bold text-gray-900 dark:text-white">
              {campaign.userParticipants}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Joined</div>
          </div>
          <div className="w-px h-8 bg-gray-200 dark:bg-gray-700"></div>
          <div className="text-center flex-1">
            <div className="text-lg font-bold text-gray-900 dark:text-white">
              {campaign.totalParticipants}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Total</div>
          </div>
        </div>

        {/* Rewards Preview */}
        <div className="mb-4">
          <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-2">🎁 Rewards:</p>
          <div className="flex gap-2">
            {campaign.rewards.map((reward, idx) => (
              <div
                key={idx}
                className="relative"
                onMouseEnter={() => setHoveredReward(idx)}
                onMouseLeave={() => setHoveredReward(null)}
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-yellow-300 to-yellow-500 flex items-center justify-center text-sm cursor-help hover:scale-110 transition-transform">
                  {reward.icon}
                </div>
                {hoveredReward === idx && (
                  <div className="absolute bottom-10 left-0 bg-gray-900 dark:bg-gray-700 text-white text-xs rounded p-2 whitespace-nowrap z-10">
                    <div className="font-bold">{reward.name}</div>
                    <div>+{reward.points} pts</div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onJoin(campaign.id);
          }}
          className={`w-full py-2 px-4 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
            isJoined
              ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:from-green-600 hover:to-emerald-600'
              : 'bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 hover:shadow-lg'
          }`}
        >
          {isJoined ? (
            <>
              <span>✓</span>
              <span>Joined</span>
            </>
          ) : (
            <>
              <span>+</span>
              <span>Join Campaign</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default CampaignCard;
