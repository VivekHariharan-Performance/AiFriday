// src/components/wellness/SleepTracker.jsx
// Track sleep quality and duration for better health

import React, { useState } from 'react';

export default function SleepTracker() {
  const [sleepData] = useState([
    { day: 'Mon', hours: 7.5, quality: 'good', emoji: '😴' },
    { day: 'Tue', hours: 6.0, quality: 'poor', emoji: '😫' },
    { day: 'Wed', hours: 8.0, quality: 'excellent', emoji: '😌' },
    { day: 'Thu', hours: 7.0, quality: 'good', emoji: '😴' },
    { day: 'Fri', hours: 6.5, quality: 'fair', emoji: '😐' },
    { day: 'Sat', hours: 9.0, quality: 'excellent', emoji: '😌' },
    { day: 'Sun', hours: 7.5, quality: 'good', emoji: '😴' },
  ]);

  const [lastNightHours, setLastNightHours] = useState('7.5');
  const [lastNightQuality, setLastNightQuality] = useState('good');

  const qualities = [
    { id: 'poor', label: 'Poor', emoji: '😫', color: 'from-red-400 to-red-600' },
    { id: 'fair', label: 'Fair', emoji: '😐', color: 'from-orange-400 to-orange-600' },
    { id: 'good', label: 'Good', emoji: '😴', color: 'from-green-400 to-green-600' },
    { id: 'excellent', label: 'Excellent', emoji: '😌', color: 'from-purple-400 to-purple-600' },
  ];

  const getSleepColor = (hours) => {
    if (hours >= 8) return 'from-purple-400 to-purple-600';
    if (hours >= 7) return 'from-green-400 to-green-600';
    if (hours >= 6) return 'from-yellow-400 to-yellow-600';
    return 'from-orange-400 to-orange-600';
  };

  const sleepStats = {
    average: (sleepData.reduce((sum, s) => sum + s.hours, 0) / sleepData.length).toFixed(1),
    total: sleepData.reduce((sum, s) => sum + s.hours, 0),
    best: Math.max(...sleepData.map(s => s.hours)),
    worst: Math.min(...sleepData.map(s => s.hours)),
    excellentDays: sleepData.filter(s => s.quality === 'excellent').length,
  };

  const qualityEmoji = {
    poor: '😫',
    fair: '😐',
    good: '😴',
    excellent: '😌',
  };

  const getSleepAdvice = (hours, quality) => {
    if (hours >= 8 && quality === 'excellent')
      return 'Perfect! You\'re getting optimal sleep for recovery';
    if (hours < 6) return 'Try to get more sleep - aim for at least 7-8 hours';
    if (quality === 'poor') return 'Your sleep quality needs improvement. Try relaxation techniques before bed';
    return 'Good balance! Maintain this sleep schedule.';
  };

  return (
    <div className="space-y-6">
      {/* Last Night's Sleep */}
      <div className="bg-gradient-to-br from-indigo-500 via-purple-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
        <h2 className="text-2xl font-bold mb-4">😴 Last Night's Sleep</h2>

        <div className="grid grid-cols-2 gap-6 mb-6">
          {/* Hours */}
          <div>
            <p className="text-indigo-100 text-sm font-semibold mb-2">Hours Slept</p>
            <div className="flex items-end gap-2">
              <input
                type="number"
                step="0.5"
                min="0"
                max="12"
                value={lastNightHours}
                onChange={e => setLastNightHours(e.target.value)}
                className="w-20 bg-white/20 border-2 border-white/30 rounded-lg p-2 text-white font-bold text-2xl text-center focus:outline-none focus:border-white"
              />
              <span className="text-3xl font-bold text-blue-100">hrs</span>
            </div>
          </div>

          {/* Quality */}
          <div>
            <p className="text-indigo-100 text-sm font-semibold mb-2">Sleep Quality</p>
            <select
              value={lastNightQuality}
              onChange={e => setLastNightQuality(e.target.value)}
              className="w-full bg-white/20 border-2 border-white/30 rounded-lg p-2 text-white font-semibold focus:outline-none focus:border-white"
            >
              {qualities.map(q => (
                <option key={q.id} value={q.id} className="text-gray-900">
                  {q.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* AI Advice */}
        <div className="bg-white/10 rounded-lg p-3">
          <p className="text-blue-100">{getSleepAdvice(parseFloat(lastNightHours), lastNightQuality)}</p>
        </div>
      </div>

      {/* Sleep Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-blue-100 dark:bg-blue-900/30 rounded-lg p-4">
          <p className="text-xs text-blue-600 dark:text-blue-300 font-semibold mb-1">Average Sleep</p>
          <p className="text-3xl font-bold text-blue-900 dark:text-blue-100">{sleepStats.average}h</p>
          <p className="text-xs text-blue-600 dark:text-blue-300 mt-1">This week</p>
        </div>

        <div className="bg-purple-100 dark:bg-purple-900/30 rounded-lg p-4">
          <p className="text-xs text-purple-600 dark:text-purple-300 font-semibold mb-1">Excellent Nights</p>
          <p className="text-3xl font-bold text-purple-900 dark:text-purple-100">{sleepStats.excellentDays}</p>
          <p className="text-xs text-purple-600 dark:text-purple-300 mt-1">out of 7</p>
        </div>

        <div className="bg-green-100 dark:bg-green-900/30 rounded-lg p-4">
          <p className="text-xs text-green-600 dark:text-green-300 font-semibold mb-1">Best Night</p>
          <p className="text-3xl font-bold text-green-900 dark:text-green-100">{sleepStats.best}h</p>
          <p className="text-xs text-green-600 dark:text-green-300 mt-1">Longest rest</p>
        </div>

        <div className="bg-orange-100 dark:bg-orange-900/30 rounded-lg p-4">
          <p className="text-xs text-orange-600 dark:text-orange-300 font-semibold mb-1">Worst Night</p>
          <p className="text-3xl font-bold text-orange-900 dark:text-orange-100">{sleepStats.worst}h</p>
          <p className="text-xs text-orange-600 dark:text-orange-300 mt-1">Shortest rest</p>
        </div>
      </div>

      {/* Weekly Sleep Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
        <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-4">📊 Weekly Sleep Duration</h3>

        <div className="flex items-end gap-3 h-48">
          {sleepData.map((entry, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center">
              <div className="text-2xl mb-2">{entry.emoji}</div>
              <div
                className={`w-full bg-gradient-to-t ${getSleepColor(entry.hours)} rounded-t-lg transition-all hover:shadow-lg cursor-pointer`}
                style={{ height: `${(entry.hours / 10) * 100}%` }}
                title={`${entry.day}: ${entry.hours}h (${entry.quality})`}
              ></div>
              <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 mt-2">{entry.day}</p>
              <p className="text-xs text-gray-500 dark:text-gray-500">{entry.hours}h</p>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex gap-4 mt-4 justify-center text-xs">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gradient-to-r from-purple-400 to-purple-600 rounded"></div>
            <span className="text-gray-600 dark:text-gray-400">8+ hours</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gradient-to-r from-green-400 to-green-600 rounded"></div>
            <span className="text-gray-600 dark:text-gray-400">7-8 hours</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded"></div>
            <span className="text-gray-600 dark:text-gray-400">6-7 hours</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gradient-to-r from-orange-400 to-orange-600 rounded"></div>
            <span className="text-gray-600 dark:text-gray-400">&lt;6 hours</span>
          </div>
        </div>
      </div>

      {/* Sleep Tips */}
      <div className="bg-gradient-to-r from-indigo-100 dark:from-indigo-900/30 to-blue-100 dark:to-blue-900/30 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4">
        <h3 className="font-bold text-indigo-900 dark:text-indigo-200 mb-3">💡 Sleep Improvement Tips</h3>
        <ul className="space-y-2 text-sm text-indigo-800 dark:text-indigo-300">
          <li>✓ Maintain consistent sleep schedule (same time every day)</li>
          <li>✓ Aim for 7-8 hours of quality sleep</li>
          <li>✓ Avoid screens 1 hour before bed</li>
          <li>✓ Keep bedroom cool, dark, and quiet</li>
          <li>✓ Exercise regularly but not close to bedtime</li>
        </ul>
      </div>

      {/* Sleep Quality Breakdown */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
        <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-4">🌙 Sleep Quality Breakdown</h3>

        <div className="space-y-3">
          {qualities.map(quality => {
            const count = sleepData.filter(s => s.quality === quality.id).length;
            const percent = Math.round((count / sleepData.length) * 100);
            return (
              <div key={quality.id}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{quality.emoji}</span>
                    <span className="font-semibold text-gray-900 dark:text-white">{quality.label}</span>
                  </div>
                  <span className="text-sm font-bold text-gray-600 dark:text-gray-400">{count}d ({percent}%)</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full bg-gradient-to-r ${quality.color} transition-all`}
                    style={{ width: `${percent}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
