// src/components/wellness/DailyPlanner.jsx
// Daily health planning with meals, water goals, and activities

import React, { useState } from 'react';

export default function DailyPlanner() {
  const [completedTasks, setCompletedTasks] = useState({
    breakfast: false,
    lunch: false,
    dinner: false,
    water: false,
    exercise: false,
  });

  const tasks = [
    {
      id: 'breakfast',
      emoji: '🥣',
      title: 'Breakfast',
      time: '7:30 AM',
      suggestion: 'Oatmeal with berries & protein',
      calories: '350 kcal',
    },
    {
      id: 'lunch',
      emoji: '🥗',
      title: 'Lunch',
      time: '12:30 PM',
      suggestion: 'Grilled chicken salad with whole wheat bread',
      calories: '520 kcal',
    },
    {
      id: 'dinner',
      emoji: '🍗',
      title: 'Dinner',
      time: '7:00 PM',
      suggestion: 'Salmon with vegetables & brown rice',
      calories: '580 kcal',
    },
    {
      id: 'water',
      emoji: '💧',
      title: 'Water Intake',
      time: 'Throughout day',
      suggestion: '8 glasses (2L) target',
      calories: '0 kcal',
    },
    {
      id: 'exercise',
      emoji: '🏃',
      title: 'Activity Goal',
      time: 'Anytime',
      suggestion: '10,000 steps or 30 min exercise',
      calories: 'Burn 500+ kcal',
    },
  ];

  const toggleTask = (taskId) => {
    setCompletedTasks(prev => ({
      ...prev,
      [taskId]: !prev[taskId],
    }));
  };

  const completedCount = Object.values(completedTasks).filter(Boolean).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">📋 Daily Planner</h2>
            <p className="text-blue-100">
              Progress: {completedCount} of {tasks.length} tasks completed
            </p>
          </div>
          <div className="text-5xl opacity-75">{completedCount}/{tasks.length}</div>
        </div>

        {/* Progress Bar */}
        <div className="mt-4 bg-white/20 rounded-full h-2">
          <div
            className="bg-white h-2 rounded-full transition-all duration-300"
            style={{ width: `${(completedCount / tasks.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Tasks Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tasks.map(task => (
          <div
            key={task.id}
            onClick={() => toggleTask(task.id)}
            className={`
              p-4 rounded-lg cursor-pointer transition-all transform hover:scale-105
              ${
                completedTasks[task.id]
                  ? 'bg-green-100 dark:bg-green-900/30 border-2 border-green-500 shadow-lg'
                  : 'bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 hover:shadow-lg'
              }
            `}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{task.emoji}</span>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">{task.title}</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{task.time}</p>
                </div>
              </div>
              {completedTasks[task.id] && (
                <span className="text-green-600 dark:text-green-400 text-2xl">✓</span>
              )}
            </div>

            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{task.suggestion}</p>

            <div className="flex justify-between items-center">
              <span className="text-xs font-semibold text-purple-600 dark:text-purple-400">
                {task.calories}
              </span>
              <button className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition">
                Details →
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Smart Recommendations */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <h3 className="font-bold text-blue-900 dark:text-blue-200 mb-3 flex items-center gap-2">
          <span>💡</span> Smart Recommendations
        </h3>
        <ul className="space-y-2 text-sm text-blue-800 dark:text-blue-300">
          <li>✓ Protein intake is good - maintain 1.6x body weight in grams</li>
          <li>✓ Water intake lagging - drink 2 more glasses by evening</li>
          <li>✓ Best time for exercise: 5-6 PM (energy levels peak)</li>
        </ul>
      </div>
    </div>
  );
}
