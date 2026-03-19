import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import SmartOverview from './components/SmartOverview';
import Campaigns from './components/campaigns/Campaigns';
import WellnessOverview from './components/wellness/WellnessOverview';
import MentalHealthInsights from './components/wellness/MentalHealthInsights';
import MentalHealthJournal from './components/wellness/MentalHealthJournal';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [currentPage, setCurrentPage] = useState('overview'); // 'overview', 'dashboard', 'wellness', 'campaigns', 'leaderboard', 'mental-health'
  const [mentalHealthTab, setMentalHealthTab] = useState('insights'); // 'insights' or 'journal'

  // Mock mood and sleep data for Mental Health features
  const mockMoodData = [
    { day: 'Mon', mood: 'happy', level: 8 },
    { day: 'Tue', mood: 'good', level: 7 },
    { day: 'Wed', mood: 'stressed', level: 4 },
    { day: 'Thu', mood: 'good', level: 6 },
    { day: 'Fri', mood: 'happy', level: 9 },
    { day: 'Sat', mood: 'happy', level: 9 },
    { day: 'Sun', mood: 'good', level: 7 },
  ];

  const mockSleepData = [
    { day: 'Mon', hours: 7.5, quality: 'good', emoji: '😴' },
    { day: 'Tue', hours: 6.0, quality: 'poor', emoji: '😫' },
    { day: 'Wed', hours: 8.0, quality: 'excellent', emoji: '😌' },
    { day: 'Thu', hours: 7.0, quality: 'good', emoji: '😴' },
    { day: 'Fri', hours: 6.5, quality: 'fair', emoji: '😐' },
    { day: 'Sat', hours: 9.0, quality: 'excellent', emoji: '😌' },
    { day: 'Sun', hours: 7.5, quality: 'good', emoji: '😴' },
  ];

  useEffect(() => {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme') || 'light';
    setDarkMode(savedTheme === 'dark');
    applyTheme(savedTheme);
  }, []);

  const applyTheme = (theme) => {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    applyTheme(!darkMode ? 'dark' : 'light');
  };

  return (
    <div className={`${darkMode ? 'dark' : ''}`}>
      <div className="flex min-h-screen">
        {/* Sidebar Navigation */}
        <nav className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 fixed h-screen left-0 top-0 flex flex-col">
          {/* Logo */}
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900 dark:text-white">NutriTrack</h1>
                <p className="text-xs text-gray-600 dark:text-gray-400">Wellness Hub</p>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex-1 p-6">
            <div className="space-y-2">
              <button
                onClick={() => setCurrentPage('overview')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all font-medium ${
                  currentPage === 'overview'
                    ? 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <span className="text-xl">📊</span>
                Smart Overview
              </button>

              <button
                onClick={() => setCurrentPage('dashboard')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all font-medium ${
                  currentPage === 'dashboard'
                    ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <span className="text-xl">🥗</span>
                Dashboard
              </button>

              <button
                onClick={() => setCurrentPage('wellness')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all font-medium ${
                  currentPage === 'wellness'
                    ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <span className="text-xl">🌟</span>
                Wellness
              </button>

              <button
                onClick={() => setCurrentPage('campaigns')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all font-medium ${
                  currentPage === 'campaigns'
                    ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <span className="text-xl">🏆</span>
                Campaigns
              </button>

              <button
                onClick={() => setCurrentPage('leaderboard')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all font-medium ${
                  currentPage === 'leaderboard'
                    ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <span className="text-xl">🏅</span>
                Leaderboard
              </button>

              <button
                onClick={() => setCurrentPage('mental-health')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all font-medium ${
                  currentPage === 'mental-health'
                    ? 'bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-400'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <span className="text-xl">🧠</span>
                Mental Health
              </button>
            </div>
          </div>

          {/* Footer - Theme Toggle */}
          <div className="p-6 border-t border-gray-200 dark:border-gray-700">
            <button
              onClick={toggleDarkMode}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-all text-gray-700 dark:text-gray-300 font-medium"
            >
              {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
            </button>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 ml-64">
          {currentPage === 'overview' && <SmartOverview />}
          {currentPage === 'dashboard' && (
            <Dashboard onToggleDarkMode={toggleDarkMode} isDarkMode={darkMode} />
          )}
          {currentPage === 'wellness' && <WellnessOverview />}
          {currentPage === 'campaigns' && <Campaigns />}
          {currentPage === 'leaderboard' && (
            <div className="p-8 bg-gray-50 dark:bg-gray-900 min-h-screen">
              <div className="max-w-6xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">🏅 Leaderboard</h1>
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
                  <p className="text-gray-600 dark:text-gray-300">Leaderboard feature coming soon. View team rankings and compete with colleagues!</p>
                </div>
              </div>
            </div>
          )}
          {currentPage === 'mental-health' && (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
              {/* Header */}
              <header className="sticky top-0 z-50 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        <span>🧠</span> Mental Health Hub
                      </h1>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        AI-powered mental wellness insights, journaling, and support
                      </p>
                    </div>
                  </div>

                  {/* Tab Navigation */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => setMentalHealthTab('insights')}
                      className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                        mentalHealthTab === 'insights'
                          ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-lg'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                      }`}
                    >
                      💡 AI Insights
                    </button>
                    <button
                      onClick={() => setMentalHealthTab('journal')}
                      className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                        mentalHealthTab === 'journal'
                          ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-lg'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                      }`}
                    >
                      📓 Journaling
                    </button>
                  </div>
                </div>
              </header>

              {/* Content */}
              <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {mentalHealthTab === 'insights' && (
                  <MentalHealthInsights moodData={mockMoodData} sleepData={mockSleepData} />
                )}
                {mentalHealthTab === 'journal' && (
                  <MentalHealthJournal />
                )}
              </main>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
