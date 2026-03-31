// src/components/wellness/MentalHealthInsights.jsx
// AI-powered mental health insights, stress detection, and coping suggestions

import React, { useState, useMemo } from 'react';
import {
  generateMentalHealthInsights,
  detectStressBurnout,
  generateCopingSuggestions,
  calculateMentalHealthScore,
} from '../../services/aiService';

export default function MentalHealthInsights({ moodData, sleepData, streakData }) {
  const [loading, setLoading] = useState(false);

  // Mock activity data (in real app, would come from activity tracker)
  const mockActivityData = {
    steps: 5200,
    exerciseMinutes: 30,
    activeMinutes: 45,
  };

  // Generate insights
  const insights = useMemo(() => {
    setLoading(true);
    const result = generateMentalHealthInsights(moodData, sleepData, mockActivityData);
    setLoading(false);
    return result;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [moodData, sleepData]);

  // Detect stress/burnout
  const stressStatus = useMemo(() => {
    return detectStressBurnout(moodData, sleepData);
  }, [moodData, sleepData]);

  // Get coping suggestions
  const currentMood = moodData[moodData.length - 1]?.mood || 'good';
  const copingSuggestions = useMemo(() => {
    return generateCopingSuggestions(currentMood, stressStatus.stressLevel);
  }, [currentMood, stressStatus.stressLevel]);

  // Calculate mental health score
  const mentalHealthScore = useMemo(() => {
    return calculateMentalHealthScore(moodData, sleepData);
  }, [moodData, sleepData]);

  const getScoreColor = (score) => {
    if (score >= 80) return 'from-green-400 to-green-600';
    if (score >= 60) return 'from-blue-400 to-blue-600';
    if (score >= 40) return 'from-yellow-400 to-yellow-600';
    return 'from-red-400 to-red-600';
  };

  const getScoreEmoji = (score) => {
    if (score >= 80) return '🌟';
    if (score >= 60) return '😊';
    if (score >= 40) return '😐';
    return '😟';
  };

  const getStressColor = (level) => {
    if (level === 'high') return 'from-red-400 to-red-600';
    if (level === 'moderate') return 'from-orange-400 to-orange-600';
    return 'from-green-400 to-green-600';
  };

  return (
    <div className="space-y-6">
      {/* Mental Health Score */}
      <div className={`bg-gradient-to-r ${getScoreColor(mentalHealthScore.score)} rounded-lg shadow-lg p-8 text-white`}>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-semibold opacity-90">Mental Health Score</p>
            <h3 className="text-5xl font-bold mt-2">{mentalHealthScore.score}</h3>
            <p className="text-sm opacity-75 mt-3 max-w-md">{mentalHealthScore.explanation}</p>
          </div>
          <div className="text-6xl">{getScoreEmoji(mentalHealthScore.score)}</div>
        </div>
      </div>

      {/* Stress & Burnout Status */}
      {stressStatus.detected && (
        <div className={`bg-gradient-to-r ${getStressColor(stressStatus.stressLevel)} rounded-lg shadow-lg p-6 text-white`}>
          <div className="flex items-start gap-4">
            <span className="text-3xl">⚠️</span>
            <div className="flex-1">
              <h3 className="font-bold text-lg">
                {stressStatus.stressLevel === 'high'
                  ? '🚨 High Stress Detected'
                  : stressStatus.stressLevel === 'moderate'
                    ? '⚡ Moderate Stress Warning'
                    : '✨ Healthy Stress Level'}
              </h3>
              <p className="text-sm opacity-90 mt-2">{stressStatus.message}</p>
              <div className="mt-4 flex gap-2 flex-wrap">
                {stressStatus.factors.map((factor, idx) => (
                  <span key={idx} className="bg-white/20 px-3 py-1 rounded-full text-xs font-medium">
                    {factor}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Weekly Emotional Summary */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">📝 Weekly Emotional Summary</h3>
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-4 border-purple-400 border-t-purple-600"></div>
          </div>
        ) : (
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm">
            {insights.summary}
          </p>
        )}
      </div>

      {/* Mood Insights & Patterns */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">🔍 Mood Insights & Patterns</h3>
        <div className="space-y-3">
          {insights.insights.length > 0 ? (
            insights.insights.map((insight, idx) => (
              <div key={idx} className="flex gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-xl flex-shrink-0">{insight.emoji}</span>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900 dark:text-white text-sm">{insight.title}</p>
                  <p className="text-gray-600 dark:text-gray-400 text-xs mt-1">{insight.description}</p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-600 dark:text-gray-400 text-sm">Keep tracking your mood to see patterns.</p>
          )}
        </div>
      </div>

      {/* AI Coping Suggestions */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">💪 Personalized Coping Suggestions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {copingSuggestions.map((suggestion, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg p-4 border border-purple-200 dark:border-purple-700"
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl">{suggestion.emoji}</span>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{suggestion.title}</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-xs mt-1 leading-relaxed">
                    {suggestion.suggestion}
                  </p>
                  {suggestion.duration && (
                    <p className="text-purple-600 dark:text-purple-400 text-xs mt-2 font-semibold">
                      ⏱️ {suggestion.duration}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Key Metrics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Average Mood */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
          <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">Avg. Mood</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
            {(moodData.reduce((sum, m) => sum + m.level, 0) / moodData.length).toFixed(1)}/10
          </p>
        </div>

        {/* Average Sleep */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
          <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">Avg. Sleep</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
            {(sleepData.reduce((sum, s) => sum + s.hours, 0) / sleepData.length).toFixed(1)}h
          </p>
        </div>

        {/* Stress Days */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
          <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">Stressed Days</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
            {moodData.filter(m => m.mood === 'stressed').length}
          </p>
        </div>

        {/* Good Sleep Days */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
          <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">Good Sleep Days</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
            {sleepData.filter(s => s.quality === 'good' || s.quality === 'excellent').length}
          </p>
        </div>
      </div>

      {/* Wellness Resources */}
      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 border border-blue-200 dark:border-blue-700">
        <h3 className="font-bold text-blue-900 dark:text-blue-300 mb-4">📚 Mental Wellness Resources</h3>
        <ul className="space-y-2 text-sm text-blue-800 dark:text-blue-200">
          <li>✨ Try a 5-minute breathing exercise to reduce stress</li>
          <li>🧘 Meditation app: Calm, Headspace, Insight Timer</li>
          <li>📞 EAP Hotline: 1-800-XXX-XXXX (available 24/7)</li>
          <li>🏥 Meet with counselor: Schedule through HR portal</li>
          <li>💬 Peer support groups: Monthly wellness meetings</li>
        </ul>
      </div>
    </div>
  );
}
