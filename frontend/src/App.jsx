import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import SmartOverview from './components/SmartOverview';
import Campaigns from './components/campaigns/Campaigns';
import WellnessOverview from './components/wellness/WellnessOverview';
import MentalHealthInsights from './components/wellness/MentalHealthInsights';
import MentalHealthJournal from './components/wellness/MentalHealthJournal';
import SmartFoodScan from './components/SmartFoodScan';
import SmartRecipeBuilder from './components/SmartRecipeBuilder';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [currentPage, setCurrentPage] = useState('overview'); // 'overview', 'dashboard', 'wellness', 'campaigns', 'leaderboard', 'mental-health', 'smart-food-scan'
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
      {/* Full-screen nutrition wallpaper background */}
      <div className="nutri-wallpaper" />

      <div className="flex min-h-screen relative z-10">
        {/* Sidebar Navigation — Glassmorphism */}
        <nav className="w-64 nutri-sidebar fixed h-screen left-0 top-0 flex flex-col">
          {/* Logo */}
          <div className="p-6 border-b border-white/20 dark:border-white/5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 nutri-logo-mark rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900 dark:text-white">NutriTrack</h1>
                <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">Wellness Hub</p>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex-1 p-4 overflow-y-auto">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500 px-4 mb-3">Menu</p>
            <div className="space-y-1">
              {[
                { id: 'overview', icon: '📊', label: 'Smart Overview' },
                { id: 'dashboard', icon: '🥗', label: 'Dashboard' },
                { id: 'wellness', icon: '🌟', label: 'Wellness' },
                { id: 'campaigns', icon: '🏆', label: 'Campaigns' },
                { id: 'mental-health', icon: '🧠', label: 'Mental Health' },
                { id: 'smart-food-scan', icon: '📱', label: 'Smart Food Scan' },
                { id: 'recipe-builder', icon: '🍳', label: 'Recipe Builder' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 nutri-nav-item font-medium text-sm ${
                    currentPage === item.id
                      ? 'nutri-nav-active text-emerald-700 dark:text-emerald-400'
                      : 'text-gray-600 dark:text-gray-400'
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Footer - Theme Toggle */}
          <div className="p-4 border-t border-white/20 dark:border-white/5">
            <button
              onClick={toggleDarkMode}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 nutri-theme-toggle rounded-xl text-gray-700 dark:text-gray-300 font-medium text-sm"
            >
              {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
            </button>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 ml-64 nutri-main nutri-content-backdrop min-h-screen">
          {currentPage === 'overview' && <SmartOverview />}
          {currentPage === 'dashboard' && (
            <Dashboard onToggleDarkMode={toggleDarkMode} isDarkMode={darkMode} />
          )}
          {currentPage === 'wellness' && <WellnessOverview />}
          {currentPage === 'campaigns' && <Campaigns />}
          {currentPage === 'smart-food-scan' && <SmartFoodScan />}
          {currentPage === 'recipe-builder' && <SmartRecipeBuilder />}
          {currentPage === 'mental-health' && (
            <div className="min-h-screen">
              {/* Header */}
              <header className="sticky top-0 z-50 glass-card border-b border-white/20 dark:border-white/5 shadow-sm">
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
