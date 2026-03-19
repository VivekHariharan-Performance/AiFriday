// src/components/SmartOverview.jsx
// Executive summary dashboard with KPIs, AI insights, and data aggregation

import React, { useState, useMemo } from 'react';
import { generateCompanySummary } from '../services/aiService';
import { campaigns, leaderboardData, currentUserProfile } from '../data/mockCampaigns';

export default function SmartOverview() {
  // Mock aggregated company data
  const [companyData] = useState({
    totalEmployees: 500,
    activeEmployees: 485,
    campaignsActive: 5,
    campaignsCompleted: 12,
  });

  // Mock mood data for all employees
  const [allMoodData] = useState([
    { day: 'Mon', mood: 'happy', level: 8 },
    { day: 'Tue', mood: 'good', level: 7 },
    { day: 'Wed', mood: 'stressed', level: 4 },
    { day: 'Thu', mood: 'good', level: 6 },
    { day: 'Fri', mood: 'happy', level: 9 },
    { day: 'Sat', mood: 'happy', level: 9 },
    { day: 'Sun', mood: 'good', level: 7 },
  ]);

  // Mock activity data
  const [activityData] = useState({
    avgSteps: 7856,
    avgSleepHours: 7.2,
    hydrationAdherence: 78,
    exerciseParticipation: 65,
  });

  // Calculate KPIs
  const kpis = useMemo(() => {
    const activePercent = Math.round((companyData.activeEmployees / companyData.totalEmployees) * 100);
    const campaignParticipation = Math.round(
      (campaigns.reduce((sum, c) => sum + c.userParticipants, 0) / 
       (campaigns.length * companyData.totalEmployees)) * 100
    );
    const avgHealthScore = Math.round(
      (activityData.avgSteps / 10000) * 40 +
      (activityData.avgSleepHours / 8) * 30 +
      activityData.hydrationAdherence * 0.3
    );
    const avgMoodScore = Math.round(
      allMoodData.reduce((sum, m) => sum + m.level, 0) / allMoodData.length * 10
    );

    return {
      activePercent,
      campaignParticipation,
      avgHealthScore,
      avgMoodScore,
    };
  }, [companyData, activityData, allMoodData]);

  // Generate AI summary and suggestions
  const summary = useMemo(() => {
    return generateCompanySummary({
      campaigns,
      moodData: allMoodData,
      activityData,
      leaderboardData,
      kpis,
    });
  }, [campaigns, allMoodData, activityData, kpis]);

  // Calculate mood distribution
  const moodDistribution = useMemo(() => {
    const dist = {
      happy: allMoodData.filter(m => m.mood === 'happy').length,
      good: allMoodData.filter(m => m.mood === 'good').length,
      neutral: allMoodData.filter(m => m.mood === 'neutral').length,
      stressed: allMoodData.filter(m => m.mood === 'stressed').length,
      sad: allMoodData.filter(m => m.mood === 'sad').length,
    };
    return dist;
  }, [allMoodData]);

  // Get top campaign
  const topCampaign = useMemo(() => {
    return campaigns.reduce((top, camp) => 
      camp.userParticipants > top.userParticipants ? camp : top, campaigns[0]
    );
  }, [campaigns]);

  // Get stress alerts
  const stressAlerts = useMemo(() => {
    const stressed = moodDistribution.stressed;
    const alerts = [];
    
    if (stressed >= 2) {
      alerts.push({
        level: 'moderate',
        text: `${stressed} mood entries show stress. Consider wellness initiatives.`,
        icon: '⚠️',
      });
    }
    
    if (activityData.avgSleepHours < 7) {
      alerts.push({
        level: 'high',
        text: 'Average sleep below 7 hours. Encourage rest and recovery.',
        icon: '😴',
      });
    }

    return alerts;
  }, [moodDistribution, activityData]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <span>📊</span> Smart Overview
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Executive summary of company wellness metrics and AI insights
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <KPICard
            icon="👥"
            label="Active Employees"
            value={`${kpis.activePercent}%`}
            subtitle={`${companyData.activeEmployees} of ${companyData.totalEmployees}`}
            color="from-blue-500 to-blue-600"
          />
          <KPICard
            icon="🎯"
            label="Campaign Participation"
            value={`${kpis.campaignParticipation}%`}
            subtitle={`${campaigns.length} active campaigns`}
            color="from-purple-500 to-purple-600"
          />
          <KPICard
            icon="❤️"
            label="Average Health Score"
            value={`${kpis.avgHealthScore}/100`}
            subtitle="Based on activity & sleep"
            color="from-green-500 to-green-600"
          />
          <KPICard
            icon="😊"
            label="Average Mood Score"
            value={`${kpis.avgMoodScore}/10`}
            subtitle="7-day trend"
            color="from-pink-500 to-pink-600"
          />
        </div>

        {/* AI Summary Highlight Card */}
        <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-2xl shadow-xl p-8 text-white mb-8 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full -ml-16 -mb-16"></div>

          <div className="relative z-10">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span>🤖</span> AI Company Summary
            </h2>
            <p className="text-lg text-white/95 leading-relaxed mb-6">
              {summary.summary}
            </p>
            <div className="flex items-center gap-2 text-sm text-white/80">
              <span>✨ Generated using AI analytics</span>
            </div>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Left Column - Campaign & Mental Health */}
          <div className="lg:col-span-2 space-y-8">
            {/* Top Campaign */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <span>🏆</span> Top Campaign
              </h3>

              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg p-4 mb-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-4xl">{topCampaign.icon}</span>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white">
                        {topCampaign.title}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {topCampaign.userParticipants}/{topCampaign.totalParticipants} participants
                      </p>
                    </div>
                  </div>
                  <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-3 py-1 rounded-full text-sm font-semibold">
                    Active
                  </span>
                </div>

                {/* Participation Progress */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-700 dark:text-gray-300">Participation Rate</span>
                    <span className="font-bold text-blue-600 dark:text-blue-400">
                      {Math.round((topCampaign.userParticipants / topCampaign.totalParticipants) * 100)}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="h-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
                      style={{ width: `${(topCampaign.userParticipants / topCampaign.totalParticipants) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* All Campaigns Summary */}
              <div className="space-y-2">
                <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">Other Campaigns</p>
                {campaigns.slice(1, 3).map(camp => (
                  <div key={camp.id} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <span>{camp.icon}</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white truncate">
                        {camp.title}
                      </span>
                    </div>
                    <span className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2 py-1 rounded">
                      {Math.round((camp.userParticipants / camp.totalParticipants) * 100)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Mental Health Snapshot */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <span>🧠</span> Mental Health Snapshot
              </h3>

              {/* Mood Distribution */}
              <div className="mb-6">
                <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Mood Distribution</p>
                <div className="flex gap-2">
                  {[
                    { emoji: '😄', mood: 'happy', color: 'from-yellow-400 to-yellow-600' },
                    { emoji: '😊', mood: 'good', color: 'from-green-400 to-green-600' },
                    { emoji: '😐', mood: 'neutral', color: 'from-blue-400 to-blue-600' },
                    { emoji: '😰', mood: 'stressed', color: 'from-orange-400 to-orange-600' },
                    { emoji: '😢', mood: 'sad', color: 'from-red-400 to-red-600' },
                  ].map(({ emoji, mood, color }) => (
                    <div key={mood} className="flex-1">
                      <div className={`bg-gradient-to-br ${color} rounded-lg p-3 text-center text-white mb-2`}>
                        <div className="text-2xl">{emoji}</div>
                      </div>
                      <p className="text-xs font-semibold text-center text-gray-600 dark:text-gray-400">
                        {moodDistribution[mood]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sleep and Activity Stats */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-900/30 rounded-lg p-4">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Avg Sleep</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {activityData.avgSleepHours}h
                  </p>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-900/30 rounded-lg p-4">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Avg Steps</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {activityData.avgSteps.toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Alerts */}
              {stressAlerts.length > 0 && (
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">Alerts</p>
                  {stressAlerts.map((alert, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-lg flex items-start gap-2 ${
                        alert.level === 'high'
                          ? 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
                          : 'bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800'
                      }`}
                    >
                      <span className="text-lg">{alert.icon}</span>
                      <p className={`text-sm ${
                        alert.level === 'high'
                          ? 'text-red-700 dark:text-red-400'
                          : 'text-orange-700 dark:text-orange-400'
                      }`}>
                        {alert.text}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Leaderboard & Suggestions */}
          <div className="space-y-8">
            {/* Leaderboard Highlights */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <span>🥇</span> Top Performers
              </h3>

              <div className="space-y-3">
                {leaderboardData.slice(0, 3).map((user, idx) => (
                  <div
                    key={user.rank}
                    className="flex items-center gap-3 p-3 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700/50 dark:to-gray-700/30 rounded-lg hover:shadow-md transition-all"
                  >
                    <div className="text-2xl">
                      {idx === 0 ? '🥇' : idx === 1 ? '🥈' : '🥉'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 dark:text-white truncate">
                        {user.name}
                      </p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        {user.badges} badges • {user.activity}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-blue-600 dark:text-blue-400">
                        {user.points}
                      </p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">pts</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Suggestions */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <span>💡</span> AI Suggestions
              </h3>

              <div className="space-y-3">
                {summary.suggestions.slice(0, 5).map((suggestion, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg border border-blue-200 dark:border-blue-800 hover:shadow-md transition-all"
                  >
                    <div className="flex items-start gap-2">
                      <span className="text-lg">{suggestion.icon}</span>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {suggestion.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// KPI Card Component
function KPICard({ icon, label, value, subtitle, color }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all group">
      <div className={`bg-gradient-to-br ${color} h-1`}></div>
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <span className="text-4xl">{icon}</span>
          <div className={`bg-gradient-to-br ${color} text-white rounded-lg p-2 opacity-20 group-hover:opacity-30 transition-all`}>
            <span className="text-lg">{icon}</span>
          </div>
        </div>
        <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{label}</p>
        <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{value}</p>
        <p className="text-xs text-gray-500 dark:text-gray-500">{subtitle}</p>
      </div>
    </div>
  );
}
