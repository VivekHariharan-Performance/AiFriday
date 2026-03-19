// src/components/campaigns/Leaderboard.jsx
// Leaderboard component to display top performers

import React from 'react';

const Leaderboard = ({ leaderboardData, campaignTitle, userPosition }) => {
  const getMedalColor = (rank) => {
    const colors = {
      1: 'from-yellow-400 to-yellow-600 shadow-lg shadow-yellow-400/50',
      2: 'from-gray-300 to-gray-500 shadow-lg shadow-gray-400/50',
      3: 'from-orange-400 to-orange-600 shadow-lg shadow-orange-400/50',
    };
    return colors[rank] || 'from-gray-100 to-gray-200';
  };

  const getMedalIcon = (rank) => {
    const icons = {
      1: '🥇',
      2: '🥈',
      3: '🥉',
    };
    return icons[rank] || '📍';
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-6">
        <h3 className="text-2xl font-bold text-white mb-1">🏆 Leaderboard</h3>
        {campaignTitle && (
          <p className="text-purple-100">{campaignTitle}</p>
        )}
      </div>

      {/* Leaderboard Content */}
      <div className="divide-y divide-gray-200 dark:divide-gray-700">
        {leaderboardData.map((entry, index) => {
          const isUserPosition = userPosition && userPosition.rank === entry.rank;
          const isTopThree = entry.rank <= 3;

          return (
            <div
              key={entry.rank}
              className={`p-4 transition-all ${
                isUserPosition
                  ? 'bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500'
                  : 'hover:bg-gray-50 dark:hover:bg-gray-700/50'
              }`}
            >
              <div className="flex items-center gap-4">
                {/* Rank/Medal */}
                <div className="flex-shrink-0">
                  {isTopThree ? (
                    <div
                      className={`w-12 h-12 rounded-lg bg-gradient-to-br ${getMedalColor(
                        entry.rank
                      )} flex items-center justify-center text-2xl font-bold text-white`}
                    >
                      {getMedalIcon(entry.rank)}
                    </div>
                  ) : (
                    <div className="w-12 h-12 rounded-lg bg-gray-200 dark:bg-gray-700 flex items-center justify-center font-bold text-gray-600 dark:text-gray-400">
                      {entry.rank}
                    </div>
                  )}
                </div>

                {/* User Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{entry.avatar || '👤'}</span>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-gray-900 dark:text-white truncate">
                        {entry.name}
                        {isUserPosition && (
                          <span className="ml-2 text-xs bg-blue-500 text-white px-2 py-0.5 rounded-full">
                            You
                          </span>
                        )}
                      </p>
                      {entry.activity && (
                        <p className="text-xs text-gray-500 dark:text-gray-400">{entry.activity}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="text-right flex-shrink-0">
                  <div className="flex items-center gap-2 justify-end mb-1">
                    <span className="text-2xl font-bold text-gray-900 dark:text-white">
                      {entry.progress !== undefined ? entry.progress : entry.points}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {entry.progress !== undefined ? 'steps' : 'pts'}
                    </span>
                  </div>
                  {entry.percentage !== undefined && (
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {entry.percentage}%
                    </div>
                  )}
                  {entry.badges !== undefined && entry.badges > 0 && (
                    <div className="flex gap-1 justify-end mt-1">
                      {Array.from({ length: Math.min(entry.badges, 3) }).map((_, i) => (
                        <span key={i} className="text-sm">⭐</span>
                      ))}
                      {entry.badges > 3 && <span className="text-xs text-gray-400">+{entry.badges - 3}</span>}
                    </div>
                  )}
                </div>
              </div>

              {/* Progress Bar for campaigns */}
              {entry.percentage !== undefined && (
                <div className="mt-3 ml-16">
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
                    <div
                      className="h-1.5 rounded-full bg-gradient-to-r from-green-400 to-emerald-500"
                      style={{ width: `${entry.percentage}%` }}
                    ></div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer with user rank (if not in top 5) */}
      {userPosition && userPosition.rank > 5 && (
        <div className="bg-gray-50 dark:bg-gray-900/50 p-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center font-bold text-blue-600 dark:text-blue-400">
                {userPosition.rank}
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Your Rank</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {userPosition.pointsToTop > 0
                    ? `${userPosition.pointsToTop} points to top 3`
                    : 'Congrats! Top 3 achiever'}
                </p>
              </div>
            </div>
            <span className="text-2xl">📈</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Leaderboard;
