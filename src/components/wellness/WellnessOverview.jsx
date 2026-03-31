// src/components/wellness/WellnessOverview.jsx
// Comprehensive wellness overview page combining all wellness features

import React, { useState } from 'react';
import DailyPlanner from './DailyPlanner';
import SmartReminders from './SmartReminders';
import Streaks from './Streaks';
import SocialFeed from './SocialFeed';
import MoodTracker from './MoodTracker';
import SleepTracker from './SleepTracker';

export default function WellnessOverview() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const tabs = [
    { id: 'dashboard', label: '📊 Dashboard', icon: '📊' },
    { id: 'planner', label: '📋 Daily Planner', icon: '📋' },
    { id: 'reminders', label: '⏰ Smart Reminders', icon: '⏰' },
    { id: 'streaks', label: '🔥 Streaks & Badges', icon: '🔥' },
    { id: 'mood', label: '🎯 Mood Tracker', icon: '🎯' },
    { id: 'sleep', label: '😴 Sleep Tracking', icon: '😴' },
    { id: 'social', label: '📰 Social Feed', icon: '📰' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <span>🌟</span> Wellness Overview
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Your comprehensive employee wellness platform
              </p>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-all
                  ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }
                `}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard Tab - Quick Overview */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            {/* Welcome Card */}
            <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl p-8 text-white shadow-lg">
              <h2 className="text-4xl font-bold mb-4">Welcome to Your Wellness Journey! 🎉</h2>
              <p className="text-lg text-white/90 mb-6">
                Track your health, earn badges, compete with colleagues, and build lasting wellness habits.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white/20 rounded-lg p-4">
                  <p className="text-white/80 text-sm mb-1">Total Points</p>
                  <p className="text-3xl font-bold">3,240</p>
                </div>
                <div className="bg-white/20 rounded-lg p-4">
                  <p className="text-white/80 text-sm mb-1">Badges Earned</p>
                  <p className="text-3xl font-bold">8</p>
                </div>
                <div className="bg-white/20 rounded-lg p-4">
                  <p className="text-white/80 text-sm mb-1">Current Streak</p>
                  <p className="text-3xl font-bold">28 🔥</p>
                </div>
                <div className="bg-white/20 rounded-lg p-4">
                  <p className="text-white/80 text-sm mb-1">Rank</p>
                  <p className="text-3xl font-bold">#12 🏆</p>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Today's Health */}
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-lg transition-all">
                <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <span>💪</span> Today's Health
                </h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Steps</p>
                    <div className="flex items-center gap-2">
                      <div className="h-2 flex-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div className="h-2 bg-green-500 w-3/4"></div>
                      </div>
                      <span className="text-sm font-bold text-gray-900 dark:text-white">7,342/10K</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Water Intake</p>
                    <div className="flex items-center gap-2">
                      <div className="h-2 flex-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div className="h-2 bg-blue-500 w-3/5"></div>
                      </div>
                      <span className="text-sm font-bold text-gray-900 dark:text-white">6/8 glasses</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Calories</p>
                    <div className="flex items-center gap-2">
                      <div className="h-2 flex-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div className="h-2 bg-orange-500 w-2/3"></div>
                      </div>
                      <span className="text-sm font-bold text-gray-900 dark:text-white">1,450/2,000</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Weekly Activity */}
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-lg transition-all">
                <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <span>📈</span> Weekly Activity
                </h3>
                <div className="space-y-2">
                  <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">52.8K</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Total steps this week</p>
                  <p className="text-green-600 dark:text-green-400 text-sm font-semibold">↑ 12% from last week</p>
                  <div className="flex gap-1 mt-3">
                    {[1, 2, 3, 4, 5, 6, 7].map(i => (
                      <div
                        key={i}
                        className={`h-8 flex-1 rounded ${
                          i <= 5
                            ? 'bg-gradient-to-t from-green-400 to-green-600'
                            : 'bg-gray-200 dark:bg-gray-700'
                        }`}
                      ></div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Active Challenges */}
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-lg transition-all">
                <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <span>🎯</span> Active Challenges
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-gray-900 dark:text-white">10K Steps Challenge</span>
                    <span className="text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-1 rounded">
                      Active
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-gray-900 dark:text-white">Hydration Challenge</span>
                    <span className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2 py-1 rounded">
                      Active
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-gray-900 dark:text-white">Meditation Challenge</span>
                    <span className="text-xs bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 px-2 py-1 rounded">
                      Active
                    </span>
                  </div>
                  <button className="w-full mt-3 text-blue-600 dark:text-blue-400 font-semibold text-sm hover:underline">
                    View All Campaigns →
                  </button>
                </div>
              </div>
            </div>

            {/* Recommended Actions */}
            <div className="bg-gradient-to-r from-yellow-100 dark:from-yellow-900/30 to-orange-100 dark:to-orange-900/30 border border-yellow-300 dark:border-yellow-800 rounded-xl p-6">
              <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-4">💡 Recommended Actions</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button className="text-left p-3 bg-white dark:bg-gray-800 rounded-lg hover:shadow-md transition-all">
                  <p className="font-semibold text-gray-900 dark:text-white">📊 Check Dashboard</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">View detailed wellness metrics</p>
                </button>
                <button className="text-left p-3 bg-white dark:bg-gray-800 rounded-lg hover:shadow-md transition-all">
                  <p className="font-semibold text-gray-900 dark:text-white">📱 Log Food</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Track lunch before 2 PM</p>
                </button>
                <button className="text-left p-3 bg-white dark:bg-gray-800 rounded-lg hover:shadow-md transition-all">
                  <p className="font-semibold text-gray-900 dark:text-white">💧 Drink Water</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">You need 2 more glasses today</p>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Individual Tabs */}
        {activeTab === 'planner' && <DailyPlanner />}
        {activeTab === 'reminders' && <SmartReminders />}
        {activeTab === 'streaks' && <Streaks />}
        {activeTab === 'mood' && <MoodTracker />}
        {activeTab === 'sleep' && <SleepTracker />}
        {activeTab === 'social' && <SocialFeed />}
      </main>
    </div>
  );
}
