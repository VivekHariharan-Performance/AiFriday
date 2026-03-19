import React, { useState } from 'react';
import AIInsights from './AIInsights';
import { generateCampaignSuggestions } from '../services/aiService';
import { campaigns, currentUserProfile } from '../data/mockCampaigns';

const Dashboard = ({ onToggleDarkMode, isDarkMode }) => {
  // Sample dashboard data
  const [dashboardData] = useState({
    caloriesConsumed: 1450,
    caloriesGoal: 2000,
    caloriesRemaining: 550,
    waterIntake: 6,
    waterGoal: 8,
    steps: 7342,
    stepsGoal: 10000,
    macros: {
      protein: 85,
      carbs: 150,
      fats: 45,
    },
    meals: [
      { name: 'Breakfast', calories: 500, time: '7:30 AM', items: ['Oatmeal', 'Greek Yogurt', 'Berries'] },
      { name: 'Lunch', calories: 720, time: '12:30 PM', items: ['Grilled Chicken', 'Salad', 'Whole Wheat Bread'] },
      { name: 'Dinner', calories: 785, time: '7:00 PM', items: ['Salmon', 'Vegetables', 'Brown Rice'] },
    ],
    weeklyData: [1800, 2100, 1950, 2200, 1450, 2300, 1900],
    currentWeight: 72.5,
    goalWeight: 70,
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-full px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">Your daily nutrition & wellness</p>
          </div>
          <button
            onClick={onToggleDarkMode}
            className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition"
          >
            {isDarkMode ? '☀️' : '🌙'}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Welcome Back!</h2>
          <p className="text-gray-600 dark:text-gray-400">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <SummaryCard
            title="Calories Consumed"
            icon="🔥"
            value={dashboardData.caloriesConsumed}
            unit="kcal"
            subtext={`of ${dashboardData.caloriesGoal} kcal/day`}
            percentage={(dashboardData.caloriesConsumed / dashboardData.caloriesGoal) * 100}
          />
          <SummaryCard
            title="Calories Remaining"
            icon="🍎"
            value={dashboardData.caloriesRemaining}
            unit="kcal"
            subtext="available today"
            percentage={(dashboardData.caloriesRemaining / dashboardData.caloriesGoal) * 100}
            color="blue"
          />
          <SummaryCard
            title="Water Intake"
            icon="💧"
            value={dashboardData.waterIntake}
            unit={`of ${dashboardData.waterGoal} glasses`}
            subtext="~1.5L consumed"
            percentage={(dashboardData.waterIntake / dashboardData.waterGoal) * 100}
            color="cyan"
          />
          <SummaryCard
            title="Steps"
            icon="🚶"
            value={dashboardData.steps}
            unit="steps"
            subtext={`of ${dashboardData.stepsGoal} goal`}
            percentage={(dashboardData.steps / dashboardData.stepsGoal) * 100}
            color="amber"
          />
        </div>

        {/* Charts Section (placeholder) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <ChartCard title="Daily Calorie Intake" />
          <ChartCard title="Macronutrient Breakdown" />
        </div>

        {/* Meals Section */}
        <div className="mb-8">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Today's Meals</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {dashboardData.meals.map((meal, idx) => (
              <MealCard key={idx} meal={meal} />
            ))}
          </div>
        </div>

        {/* Campaign Suggestions Section */}
        <CampaignSuggestionsSection dashboardData={dashboardData} />

        {/* AI Insights Component - NEW FEATURE */}
        <AIInsights dashboardData={dashboardData} />
      </div>
    </div>
  );
};

// Summary Card Component
const SummaryCard = ({ title, icon, value, unit, subtext, percentage, color = 'green' }) => {
  const colorMap = {
    green: 'from-green-500 to-emerald-600',
    blue: 'from-blue-500 to-cyan-600',
    cyan: 'from-cyan-500 to-blue-600',
    amber: 'from-amber-500 to-orange-600',
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</h3>
        <span className="text-2xl">{icon}</span>
      </div>
      <div className="mb-4">
        <div className="text-3xl font-bold text-gray-900 dark:text-white">{value}</div>
        <div className="text-sm text-gray-500 dark:text-gray-400">{unit}</div>
      </div>
      <div className="mb-3">
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <div
            className={`h-2 rounded-full bg-gradient-to-r ${colorMap[color]}`}
            style={{ width: `${Math.min(percentage, 100)}%` }}
          ></div>
        </div>
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400">{subtext}</p>
    </div>
  );
};

// Chart Card Component (placeholder)
const ChartCard = ({ title }) => (
  <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm min-h-80">
    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">{title}</h3>
    <div className="flex items-center justify-center h-64 bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-700 dark:to-gray-800 rounded-lg">
      <div className="text-center">
        <div className="text-4xl mb-2">📊</div>
        <p className="text-gray-500 dark:text-gray-400">Chart will display here</p>
      </div>
    </div>
  </div>
);

// Meal Card Component
const MealCard = ({ meal }) => (
  <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm hover:shadow-lg transition-all border-l-4 border-green-500">
    <div className="flex justify-between items-start mb-3">
      <h4 className="font-semibold text-gray-900 dark:text-white">{meal.name}</h4>
      <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">{meal.time}</span>
    </div>
    <div className="space-y-2 mb-3">
      {meal.items.map((item, idx) => (
        <div key={idx} className="text-sm text-gray-600 dark:text-gray-400">• {item}</div>
      ))}
    </div>
    <div className="pt-3 border-t border-gray-100 dark:border-gray-700">
      <p className="text-sm text-gray-600 dark:text-gray-400">Total: <span className="font-bold text-green-600 dark:text-green-400">{meal.calories} kcal</span></p>
    </div>
  </div>
);

// Campaign Suggestions Component
const CampaignSuggestionsSection = ({ dashboardData }) => {
  const suggestions = generateCampaignSuggestions(dashboardData, campaigns, currentUserProfile);

  if (suggestions.length === 0) return null;

  return (
    <div className="mb-8">
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">🎯 Wellness Campaigns You Might Like</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {suggestions.map((suggestion, idx) => (
          <div
            key={idx}
            className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-4 border border-blue-200 dark:border-blue-800 hover:shadow-lg transition-all"
          >
            <div className="flex items-start gap-3">
              <span className="text-2xl">{suggestion.emoji}</span>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {suggestion.text}
                </p>
                <button className="text-xs text-blue-600 dark:text-blue-400 font-semibold mt-2 hover:underline">
                  Learn More →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
