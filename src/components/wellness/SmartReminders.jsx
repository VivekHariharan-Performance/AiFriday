// src/components/wellness/SmartReminders.jsx
// Hydration and break reminders for desk workers

import React, { useState, useEffect } from 'react';

export default function SmartReminders() {
  const [reminders, setReminders] = useState([
    { id: 1, type: 'water', message: '💧 Drink water now!', icon: '💧', color: 'blue', dismissed: false },
    { id: 2, type: 'stretch', message: '🧘 Time for a stretch break', icon: '🧘', color: 'green', dismissed: false },
    { id: 3, type: 'eyes', message: '👀 Rest your eyes (20-20-20 rule)', icon: '👀', color: 'purple', dismissed: false },
    { id: 4, type: 'posture', message: '💪 Check your posture', icon: '💪', color: 'orange', dismissed: false },
  ]);

  const [activeReminder, setActiveReminder] = useState(0);
  const [timerSeconds, setTimerSeconds] = useState(60);
  const [isRunning, setIsRunning] = useState(false);

  // Timer effect
  useEffect(() => {
    let interval;
    if (isRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds(s => s - 1);
      }, 1000);
    } else if (timerSeconds === 0 && isRunning) {
      setIsRunning(false);
      setTimerSeconds(60);
      playNotificationSound();
    }
    return () => clearInterval(interval);
  }, [isRunning, timerSeconds]);

  const playNotificationSound = () => {
    // Simple beep sound
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
  };

  const dismissReminder = (id) => {
    setReminders(prev => prev.map(r => (r.id === id ? { ...r, dismissed: true } : r)));
  };

  const resetReminders = () => {
    setReminders(prev => prev.map(r => ({ ...r, dismissed: false })));
  };

  const activeReminderData = reminders[activeReminder] || reminders[0];
  const undismissedCount = reminders.filter(r => !r.dismissed).length;

  const colorMap = {
    blue: 'from-blue-400 to-blue-600',
    green: 'from-green-400 to-green-600',
    purple: 'from-purple-400 to-purple-600',
    orange: 'from-orange-400 to-orange-600',
  };

  return (
    <div className="space-y-6">
      {/* Active Reminder Display */}
      <div
        className={`
          bg-gradient-to-br ${colorMap[activeReminderData.color]}
          rounded-2xl p-8 text-white shadow-xl transform transition-all
        `}
      >
        <div className="text-center">
          <div className="text-6xl mb-4 animate-bounce">{activeReminderData.icon}</div>
          <h2 className="text-3xl font-bold mb-4">{activeReminderData.message}</h2>
          <p className="text-white/90 mb-6 text-lg">
            {activeReminderData.type === 'water' && 'Stay hydrated for optimal health and energy'}
            {activeReminderData.type === 'stretch' && 'Movement improves circulation and reduces fatigue'}
            {activeReminderData.type === 'eyes' && 'Look at something 20 feet away for 20 seconds'}
            {activeReminderData.type === 'posture' && 'Good posture improves breathing and mood'}
          </p>

          {/* Timer */}
          <div className="flex justify-center items-center gap-4 mb-6">
            <div className="text-5xl font-bold">{Math.floor(timerSeconds / 60)}:{String(timerSeconds % 60).padStart(2, '0')}</div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => setIsRunning(!isRunning)}
              className="px-6 py-3 bg-white text-gray-900 font-bold rounded-lg hover:bg-gray-100 transition-all"
            >
              {isRunning ? '⏸ Pause' : '▶ Start Timer'}
            </button>
            <button
              onClick={() => dismissReminder(activeReminderData.id)}
              className="px-6 py-3 bg-white/20 hover:bg-white/30 font-bold rounded-lg transition-all"
            >
              ✓ Done
            </button>
          </div>
        </div>
      </div>

      {/* Reminders List */}
      <div>
        <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-3">
          All Reminders ({undismissedCount} pending)
        </h3>
        <div className="space-y-2">
          {reminders.map((reminder, idx) => (
            <div
              key={reminder.id}
              onClick={() => setActiveReminder(idx)}
              className={`
                p-3 rounded-lg cursor-pointer transition-all
                ${
                  reminder.dismissed
                    ? 'bg-gray-100 dark:bg-gray-700 opacity-50'
                    : 'bg-gray-50 dark:bg-gray-800 border-l-4 border-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                }
                ${activeReminder === idx ? 'ring-2 ring-blue-500' : ''}
              `}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{reminder.icon}</span>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">{reminder.message}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {reminder.type === 'water' && 'Every 1 hour'}
                      {reminder.type === 'stretch' && 'Every 2 hours'}
                      {reminder.type === 'eyes' && 'Every 20 minutes'}
                      {reminder.type === 'posture' && 'Every 30 minutes'}
                    </p>
                  </div>
                </div>
                {reminder.dismissed ? (
                  <span className="text-green-600 dark:text-green-400 text-xl">✓</span>
                ) : (
                  <span className="text-orange-500 text-xl">●</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reset Button */}
      {reminders.some(r => r.dismissed) && (
        <button
          onClick={resetReminders}
          className="w-full py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-all font-medium"
        >
          Reset All Reminders
        </button>
      )}

      {/* Tips */}
      <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
        <h3 className="font-bold text-yellow-900 dark:text-yellow-200 mb-3">💡 Wellness Tips</h3>
        <ul className="space-y-2 text-sm text-yellow-800 dark:text-yellow-300">
          <li>✓ Drink water before you feel thirsty</li>
          <li>✓ Stretch for 2-3 minutes every hour</li>
          <li>✓ Follow the 20-20-20 rule for eye health</li>
          <li>✓ Maintain good posture to prevent back pain</li>
        </ul>
      </div>
    </div>
  );
}
