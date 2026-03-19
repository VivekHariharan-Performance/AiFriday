// src/components/wellness/MoodTracker.jsx
// Mental wellness tracking - mood and emotional well-being

import React, { useState } from 'react';

export default function MoodTracker() {
  const [weeklyMood] = useState([
    { day: 'Mon', mood: 'happy', level: 8 },
    { day: 'Tue', mood: 'good', level: 7 },
    { day: 'Wed', mood: 'stressed', level: 4 },
    { day: 'Thu', mood: 'good', level: 6 },
    { day: 'Fri', mood: 'happy', level: 9 },
    { day: 'Sat', mood: 'happy', level: 9 },
    { day: 'Sun', mood: 'good', level: 7 },
  ]);

  const [selectedMood, setSelectedMood] = useState('happy');
  const [notes, setNotes] = useState('');
  const [todaySubmitted, setTodaySubmitted] = useState(false);

  const moods = [
    { id: 'happy', emoji: '😄', label: 'Happy', color: 'from-yellow-400 to-yellow-600' },
    { id: 'good', emoji: '😊', label: 'Good', color: 'from-green-400 to-green-600' },
    { id: 'neutral', emoji: '😐', label: 'Neutral', color: 'from-blue-400 to-blue-600' },
    { id: 'stressed', emoji: '😰', label: 'Stressed', color: 'from-orange-400 to-orange-600' },
    { id: 'sad', emoji: '😢', label: 'Sad', color: 'from-red-400 to-red-600' },
  ];

  const moodEmojis = {
    happy: '😄',
    good: '😊',
    neutral: '😐',
    stressed: '😰',
    sad: '😢',
  };

  const getMoodColor = (moodId) => {
    const moodObj = moods.find(m => m.id === moodId);
    return moodObj?.color || 'from-gray-400 to-gray-600';
  };

  const handleSubmit = () => {
    setTodaySubmitted(true);
    // Could add to backend here
  };

  const moodStats = {
    average: Math.round(weeklyMood.reduce((sum, m) => sum + m.level, 0) / weeklyMood.length),
    highest: Math.max(...weeklyMood.map(m => m.level)),
    lowest: Math.min(...weeklyMood.map(m => m.level)),
    happyDays: weeklyMood.filter(m => m.mood === 'happy').length,
  };

  return (
    <div className="space-y-6">
      {/* Today's Mood Selector */}
      <div className="bg-gradient-to-br from-purple-50 dark:from-purple-900/20 to-pink-50 dark:to-pink-900/20 rounded-xl p-6 border border-purple-200 dark:border-purple-800">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          🎯 How are you feeling today?
        </h2>

        <div className="grid grid-cols-5 gap-3 mb-6">
          {moods.map(mood => (
            <button
              key={mood.id}
              onClick={() => setSelectedMood(mood.id)}
              className={`
                p-4 rounded-lg transition-all transform
                ${
                  selectedMood === mood.id
                    ? `bg-gradient-to-br ${mood.color} text-white shadow-lg scale-110`
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:shadow-md hover:scale-105'
                }
              `}
            >
              <div className="text-4xl mb-2">{mood.emoji}</div>
              <p className="text-xs font-semibold">{mood.label}</p>
            </button>
          ))}
        </div>

        {/* Notes */}
        <div className="mb-4">
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            What's on your mind? (Optional)
          </label>
          <textarea
            value={notes}
            onChange={e => setNotes(e.target.value)}
            placeholder="Share your thoughts, concerns, or what's making you happy..."
            className="w-full p-3 rounded-lg bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            rows="3"
          ></textarea>
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          className={`
            w-full py-3 rounded-lg font-bold text-white transition-all transform
            ${
              todaySubmitted
                ? 'bg-green-500 hover:bg-green-600'
                : `bg-gradient-to-r ${getMoodColor(selectedMood)} hover:shadow-lg`
            }
          `}
        >
          {todaySubmitted ? '✓ Saved to Your Wellness Journey' : 'Save My Mood ✓'}
        </button>
      </div>

      {/* Weekly Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-blue-100 dark:bg-blue-900/30 rounded-lg p-4">
          <p className="text-xs text-blue-600 dark:text-blue-300 font-semibold mb-1">Average Mood</p>
          <p className="text-3xl font-bold text-blue-900 dark:text-blue-100">{moodStats.average}/10</p>
          <p className="text-xs text-blue-600 dark:text-blue-300 mt-1">This week</p>
        </div>

        <div className="bg-green-100 dark:bg-green-900/30 rounded-lg p-4">
          <p className="text-xs text-green-600 dark:text-green-300 font-semibold mb-1">Happy Days</p>
          <p className="text-3xl font-bold text-green-900 dark:text-green-100">{moodStats.happyDays}</p>
          <p className="text-xs text-green-600 dark:text-green-300 mt-1">out of 7</p>
        </div>

        <div className="bg-orange-100 dark:bg-orange-900/30 rounded-lg p-4">
          <p className="text-xs text-orange-600 dark:text-orange-300 font-semibold mb-1">Best Mood</p>
          <p className="text-3xl font-bold text-orange-900 dark:text-orange-100">{moodStats.highest}/10</p>
          <p className="text-xs text-orange-600 dark:text-orange-300 mt-1">Peak feeling</p>
        </div>

        <div className="bg-red-100 dark:bg-red-900/30 rounded-lg p-4">
          <p className="text-xs text-red-600 dark:text-red-300 font-semibold mb-1">Low Mood</p>
          <p className="text-3xl font-bold text-red-900 dark:text-red-100">{moodStats.lowest}/10</p>
          <p className="text-xs text-red-600 dark:text-red-300 mt-1">Challenging day</p>
        </div>
      </div>

      {/* Weekly Mood Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
        <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-4">📊 Weekly Mood Trend</h3>

        <div className="flex items-end gap-3 h-40">
          {weeklyMood.map((entry, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center">
              <div className="text-2xl mb-2">{moodEmojis[entry.mood]}</div>
              <div
                className={`w-full bg-gradient-to-t ${getMoodColor(entry.mood)} rounded-t-lg transition-all hover:shadow-lg`}
                style={{ height: `${(entry.level / 10) * 100}%` }}
                title={`${entry.day}: ${entry.level}/10`}
              ></div>
              <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 mt-2">{entry.day}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Mental Health Resources */}
      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4">
        <h3 className="font-bold text-indigo-900 dark:text-indigo-200 mb-3">💡 Wellness Resources</h3>
        <div className="space-y-2 text-sm text-indigo-800 dark:text-indigo-300">
          <p>✓ Need to talk? Employee Assistance Program available 24/7</p>
          <p>✓ Try our guided meditation sessions in the Wellness section</p>
          <p>✓ Schedule 1:1 wellness coaching with our experts</p>
          <p>✓ Join group wellness activities and team challenges</p>
        </div>
      </div>

      {/* Mood Insights */}
      <div className="bg-gradient-to-r from-purple-100 dark:from-purple-900/30 to-blue-100 dark:to-blue-900/30 rounded-lg p-4">
        <h3 className="font-bold text-gray-900 dark:text-white mb-2">🧠 AI Insights</h3>
        <p className="text-gray-700 dark:text-gray-300">
          {moodStats.happyDays >= 5
            ? '🎉 Excellent! Your mood has been mostly positive. Keep up the good activities that are making you happy!'
            : moodStats.happyDays >= 3
              ? '✓ Good balance this week. Consider activities that boost your mood on challenging days.'
              : '💪 A few tough days. Remember to reach out to friends, exercise, or practice self-care.'}
        </p>
      </div>
    </div>
  );
}
