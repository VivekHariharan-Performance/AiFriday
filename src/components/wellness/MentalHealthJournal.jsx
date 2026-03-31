// src/components/wellness/MentalHealthJournal.jsx
// AI-powered journaling feature with emotion analysis

import React, { useState } from 'react';
import { analyzeJournalEntry } from '../../services/aiService';

export default function MentalHealthJournal() {
  const [journalEntry, setJournalEntry] = useState('');
  const [savedEntries, setSavedEntries] = useState([
    {
      date: 'Today',
      text: 'Had a great day at work. Finished my project early and felt productive.',
      analysis: { emotion: 'happy', stress: 'low', summary: 'Positive day with accomplishment.' },
      timestamp: new Date().toISOString(),
    },
    {
      date: 'Yesterday',
      text: 'Struggled with focus today. Lots of meetings and felt overwhelmed.',
      analysis: { emotion: 'stressed', stress: 'high', summary: 'Challenging day with multiple demands.' },
      timestamp: new Date(Date.now() - 86400000).toISOString(),
    },
  ]);
  const [submitted, setSubmitted] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [selectedDate, setSelectedDate] = useState('all');

  const handleSubmitEntry = () => {
    if (journalEntry.trim().length === 0) return;

    setAnalyzing(true);

    // Analyze the journal entry
    const analysis = analyzeJournalEntry(journalEntry);

    const newEntry = {
      date: 'Today',
      text: journalEntry,
      analysis,
      timestamp: new Date().toISOString(),
    };

    setSavedEntries([newEntry, ...savedEntries]);
    setJournalEntry('');
    setSubmitted(true);
    setAnalyzing(false);

    // Reset submitted state after 3 seconds
    setTimeout(() => setSubmitted(false), 3000);
  };

  const getEmotionColor = (emotion) => {
    const colors = {
      happy: 'from-yellow-400 to-yellow-600',
      stressed: 'from-red-400 to-red-600',
      sad: 'from-blue-400 to-blue-600',
      neutral: 'from-gray-400 to-gray-600',
      anxious: 'from-orange-400 to-orange-600',
      calm: 'from-green-400 to-green-600',
    };
    return colors[emotion] || 'from-purple-400 to-purple-600';
  };

  const getEmotionEmoji = (emotion) => {
    const emojis = {
      happy: '😄',
      stressed: '😰',
      sad: '😢',
      neutral: '😐',
      anxious: '😟',
      calm: '😌',
    };
    return emojis[emotion] || '💭';
  };

  const getStressIndicator = (stress) => {
    if (stress === 'high') return { icon: '🔴', label: 'High', color: 'text-red-600 dark:text-red-400' };
    if (stress === 'moderate') return { icon: '🟡', label: 'Moderate', color: 'text-yellow-600 dark:text-yellow-400' };
    return { icon: '🟢', label: 'Low', color: 'text-green-600 dark:text-green-400' };
  };

  return (
    <div className="space-y-6">
      {/* Journal Entry Form */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">📓 Daily Journal</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Write freely about your day. AI will analyze your emotions and provide insights.
        </p>

        <div className="space-y-4">
          <textarea
            value={journalEntry}
            onChange={(e) => setJournalEntry(e.target.value)}
            placeholder="How was your day? What's on your mind? What made you happy or stressed?"
            className="w-full h-32 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-400 resize-none"
          />

          <div className="flex items-center justify-between">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {journalEntry.length} / 500 characters
            </p>
            <button
              onClick={handleSubmitEntry}
              disabled={journalEntry.trim().length === 0 || analyzing}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                analyzing
                  ? 'bg-gray-400 text-white cursor-not-allowed'
                  : submitted
                    ? 'bg-green-500 text-white'
                    : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg'
              }`}
            >
              {analyzing ? '🔄 Analyzing...' : submitted ? '✅ Saved!' : '💫 Save & Analyze'}
            </button>
          </div>
        </div>
      </div>

      {/* Past Entries with AI Analysis */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">📖 Journal History</h3>

        {/* Filter */}
        <div className="flex gap-2 mb-6">
          {['all', 'happy', 'stressed', 'calm'].map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedDate(filter)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                selectedDate === filter
                  ? 'bg-purple-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {filter === 'all' ? 'All Entries' : filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>

        <div className="space-y-4 max-h-96 overflow-y-auto">
          {savedEntries.map((entry, idx) => (
            <div key={idx} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-all">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">{entry.date}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-500">
                    {new Date(entry.timestamp).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex gap-3 items-center">
                  <div className="text-right">
                    <div className={`bg-gradient-to-r ${getEmotionColor(entry.analysis.emotion)} rounded-lg px-3 py-2 flex items-center gap-2`}>
                      <span className="text-xl">{getEmotionEmoji(entry.analysis.emotion)}</span>
                      <span className="text-white text-xs font-semibold capitalize">{entry.analysis.emotion}</span>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-gray-700 dark:text-gray-300 text-sm mb-3 leading-relaxed">{entry.text}</p>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                  <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">Stress Level</p>
                  <div className="flex items-center gap-2">
                    <span className={`text-lg ${getStressIndicator(entry.analysis.stress).color}`}>
                      {getStressIndicator(entry.analysis.stress).icon}
                    </span>
                    <span className={`text-sm font-semibold ${getStressIndicator(entry.analysis.stress).color}`}>
                      {getStressIndicator(entry.analysis.stress).label}
                    </span>
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                  <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">AI Summary</p>
                  <p className="text-sm text-gray-700 dark:text-gray-300">{entry.analysis.summary}</p>
                </div>
              </div>

              {entry.analysis.suggestion && (
                <div className="mt-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3 border border-blue-200 dark:border-blue-700/50">
                  <p className="text-xs font-semibold text-blue-900 dark:text-blue-300 mb-1">💡 Suggestion</p>
                  <p className="text-sm text-blue-800 dark:text-blue-200">{entry.analysis.suggestion}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Journaling Tips */}
      <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-6 border border-purple-200 dark:border-purple-700">
        <h3 className="font-bold text-purple-900 dark:text-purple-300 mb-4">✍️ Journaling Tips</h3>
        <ul className="space-y-2 text-sm text-purple-800 dark:text-purple-200">
          <li>📝 Write freely without judgment - there's no right or wrong</li>
          <li>🕐 Journal at the same time each day for consistency</li>
          <li>💭 Focus on how you felt and what triggered your emotions</li>
          <li>🎯 Use journaling to track patterns and triggers over time</li>
          <li>🌙 Evening journals help process the day before bed</li>
        </ul>
      </div>
    </div>
  );
}
