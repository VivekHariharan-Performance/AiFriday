import React, { useState } from 'react';
import { generateAIInsights } from '../services/aiService';

const AIInsights = ({ dashboardData }) => {
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showInsights, setShowInsights] = useState(false);

  const handleGenerateInsights = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await generateAIInsights(dashboardData);
      setInsights(result);
      setShowInsights(true);
    } catch (err) {
      setError('Unable to generate insights right now. Please try again later.');
      console.error('Error generating insights:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-8 border border-blue-100 dark:border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
            <span className="text-2xl">✨</span>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">AI Health Insights</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">Get personalized nutrition recommendations</p>
          </div>
        </div>
        <button
          onClick={handleGenerateInsights}
          disabled={loading}
          className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-medium rounded-lg hover:shadow-lg hover:-translate-y-1 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {loading ? (
            <>
              <span className="animate-spin">⚙️</span>
              Generating...
            </>
          ) : (
            <>
              <span>🤖</span>
              Generate Insights
            </>
          )}
        </button>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-100 dark:bg-red-900 border border-red-200 dark:border-red-800 rounded-lg text-red-800 dark:text-red-200">
          {error}
        </div>
      )}

      {loading && !insights && (
        <div className="space-y-4">
          <LoadingSkeleton />
          <LoadingSkeleton />
          <LoadingSkeleton />
        </div>
      )}

      {showInsights && insights && !loading && (
        <div className="space-y-6 animate-fadeInUp">
          {/* AI Summary Section */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border-l-4 border-blue-500">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
              <span>📋</span> Daily Summary
            </h3>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{insights.summary}</p>
          </div>

          {/* AI Suggestions Section */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <span>💡</span> Personalized Recommendations
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {insights.suggestions.map((suggestion, idx) => (
                <SuggestionCard key={idx} suggestion={suggestion} index={idx} />
              ))}
            </div>
          </div>

          {/* AI Observations Section */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <span>📊</span> Pattern Insights
            </h3>
            <div className="space-y-3">
              {insights.observations.map((observation, idx) => (
                <ObservationCard key={idx} observation={observation} />
              ))}
            </div>
          </div>

          {/* Last Updated Timestamp */}
          <div className="text-sm text-gray-500 dark:text-gray-400 text-center pt-4">
            Last generated: {new Date().toLocaleTimeString()}
          </div>
        </div>
      )}

      {!showInsights && !loading && (
        <div className="text-center py-8">
          <div className="text-5xl mb-4">🚀</div>
          <p className="text-gray-600 dark:text-gray-400 mb-2">No insights generated yet</p>
          <p className="text-sm text-gray-500 dark:text-gray-500">Click "Generate Insights" to get AI-powered recommendations based on your daily data</p>
        </div>
      )}
    </div>
  );
};

// Suggestion Card Component
const SuggestionCard = ({ suggestion, index }) => {
  const icons = ['🍎', '💧', '🏃', '⏱️', '🧘'];
  const colors = ['green', 'blue', 'orange', 'purple', 'pink'];
  const bgColors = {
    green: 'bg-green-50 dark:bg-green-900 border-green-200 dark:border-green-700',
    blue: 'bg-blue-50 dark:bg-blue-900 border-blue-200 dark:border-blue-700',
    orange: 'bg-orange-50 dark:bg-orange-900 border-orange-200 dark:border-orange-700',
    purple: 'bg-purple-50 dark:bg-purple-900 border-purple-200 dark:border-purple-700',
    pink: 'bg-pink-50 dark:bg-pink-900 border-pink-200 dark:border-pink-700',
  };

  return (
    <div className={`${bgColors[colors[index % 5]]} border rounded-lg p-4 hover:shadow-md transition-all`}>
      <div className="flex items-start gap-3">
        <span className="text-2xl flex-shrink-0">{icons[index % 5]}</span>
        <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">{suggestion}</p>
      </div>
    </div>
  );
};

// Observation Card Component
const ObservationCard = ({ observation }) => (
  <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700 flex items-start gap-3 hover:shadow-md transition-all">
    <span className="text-xl flex-shrink-0">🔍</span>
    <p className="text-gray-700 dark:text-gray-300 text-sm">{observation}</p>
  </div>
);

// Loading Skeleton Component
const LoadingSkeleton = () => (
  <div className="bg-white dark:bg-gray-800 rounded-xl p-6 animate-pulse">
    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2 w-3/4"></div>
    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2 w-full"></div>
    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-4/5"></div>
  </div>
);

export default AIInsights;
