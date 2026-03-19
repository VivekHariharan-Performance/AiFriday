// src/components/wellness/Streaks.jsx
// Track daily streaks for habits like login, water intake, and activity

import React, { useState } from 'react';

export default function Streaks() {
  const [streaks] = useState([
    { id: 'login', name: 'Daily Login', emoji: '📱', current: 28, record: 45, target: 30 },
    { id: 'water', name: 'Hydration', emoji: '💧', current: 12, record: 30, target: 30 },
    { id: 'steps', name: '10K Steps', emoji: '👟', current: 18, record: 60, target: 30 },
    { id: 'exercise', name: 'Exercise', emoji: '💪', current: 7, record: 35, target: 21 },
    { id: 'sleep', name: '8H Sleep', emoji: '😴', current: 14, record: 40, target: 30 },
    { id: 'meditation', name: 'Meditation', emoji: '🧘', current: 5, record: 21, target: 14 },
  ]);

  const [badges] = useState([
    { id: 1, name: 'Hydration Hero', emoji: '💧', unlocked: true, requirement: '30-day water streak' },
    { id: 2, name: 'Step Master', emoji: '👟', unlocked: true, requirement: '60-day step streak' },
    { id: 3, name: 'Fitness Fanatic', emoji: '💪', unlocked: false, requirement: '60-day exercise streak' },
    { id: 4, name: 'Sleep Sage', emoji: '😴', unlocked: false, requirement: '30-day sleep streak' },
    { id: 5, name: '7-Day Warrior', emoji: '🔥', unlocked: true, requirement: 'Any 7-day streak' },
    { id: 6, name: 'Consistency King', emoji: '👑', unlocked: false, requirement: 'All streaks active' },
  ]);

  const getStreakColor = (current, target) => {
    const percent = (current / target) * 100;
    if (percent >= 90) return 'from-purple-400 to-purple-600';
    if (percent >= 70) return 'from-blue-400 to-blue-600';
    if (percent >= 50) return 'from-green-400 to-green-600';
    if (percent >= 25) return 'from-yellow-400 to-yellow-600';
    return 'from-orange-400 to-orange-600';
  };

  const unlockedBadges = badges.filter(b => b.unlocked).length;

  return (
    <div className="space-y-6">
      {/* Badges Overview */}
      <div className="bg-gradient-to-r from-amber-400 via-pink-500 to-red-500 rounded-xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">🏅 Achievements</h2>
            <p className="text-amber-50">{unlockedBadges} of {badges.length} badges unlocked</p>
          </div>
          <div className="text-5xl">{unlockedBadges}</div>
        </div>
      </div>

      {/* Active Streaks */}
      <div>
        <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-4">🔥 Active Streaks</h3>
        <div className="space-y-4">
          {streaks.map(streak => {
            const percent = (streak.current / streak.target) * 100;
            return (
              <div
                key={streak.id}
                className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm hover:shadow-lg transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{streak.emoji}</span>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white">{streak.name}</h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Record: {streak.record} days</p>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-500">{streak.current}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">of {streak.target}</div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                  <div
                    className={`h-3 bg-gradient-to-r ${getStreakColor(streak.current, streak.target)} transition-all duration-300`}
                    style={{ width: `${Math.min(percent, 100)}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Badges Display */}
      <div>
        <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-4">🏆 Unlocked Badges</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {badges.map(badge => (
            <div
              key={badge.id}
              className={`
                p-4 rounded-lg text-center transition-all
                ${
                  badge.unlocked
                    ? 'bg-gradient-to-br from-yellow-100 to-yellow-50 dark:from-yellow-900/30 dark:to-yellow-900/10 border-2 border-yellow-400 shadow-lg scale-100'
                    : 'bg-gray-100 dark:bg-gray-700 border-2 border-gray-300 dark:border-gray-600 opacity-50 scale-95'
                }
              `}
            >
              <div className="text-4xl mb-2">{badge.emoji}</div>
              <h4 className="font-bold text-sm text-gray-900 dark:text-white mb-1">{badge.name}</h4>
              <p className="text-xs text-gray-600 dark:text-gray-400">{badge.requirement}</p>
              {badge.unlocked && (
                <div className="mt-2 text-green-600 dark:text-green-400 font-bold text-xs">✓ UNLOCKED</div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Streak Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-blue-100 dark:bg-blue-900/30 rounded-lg p-4">
          <p className="text-xs text-blue-600 dark:text-blue-300 font-semibold mb-1">Total Days Active</p>
          <p className="text-3xl font-bold text-blue-900 dark:text-blue-100">84</p>
        </div>
        <div className="bg-green-100 dark:bg-green-900/30 rounded-lg p-4">
          <p className="text-xs text-green-600 dark:text-green-300 font-semibold mb-1">Longest Streak</p>
          <p className="text-3xl font-bold text-green-900 dark:text-green-100">60</p>
        </div>
      </div>

      {/* Motivation Message */}
      <div className="bg-gradient-to-r from-purple-100 dark:from-purple-900/30 to-pink-100 dark:to-pink-900/30 border border-purple-300 dark:border-purple-700 rounded-lg p-4">
        <p className="text-purple-900 dark:text-purple-200 font-semibold">
          {streaks.some(s => s.current >= s.target)
            ? '🎉 Amazing! You\'ve hit several targets. Keep up the momentum!'
            : '💪 You\'re doing great! Just a few more days to reach your next milestone.'}
        </p>
      </div>
    </div>
  );
}
