// src/components/wellness/SocialFeed.jsx
// Social engagement and activity feed showing team wellness activities

import React, { useState } from 'react';

export default function SocialFeed() {
  const [activities] = useState([
    {
      id: 1,
      user: 'Sarah Johnson',
      avatar: '👩‍💼',
      action: 'completed',
      activity: '10K Steps Challenge',
      emoji: '👟',
      time: '2 hours ago',
      likes: 12,
      liked: false,
    },
    {
      id: 2,
      user: 'Mike Chen',
      avatar: '👨‍💻',
      action: 'joined',
      activity: '7-Day Water Challenge',
      emoji: '💧',
      time: '4 hours ago',
      likes: 8,
      liked: false,
    },
    {
      id: 3,
      user: 'Emma Davis',
      avatar: '👩‍🎨',
      action: 'earned badge',
      activity: 'Hydration Hero',
      emoji: '🏅',
      time: '6 hours ago',
      likes: 24,
      liked: true,
    },
    {
      id: 4,
      user: 'Alex Kumar',
      avatar: '👨‍⚕️',
      action: 'reached milestone',
      activity: '30-day streak',
      emoji: '🔥',
      time: '8 hours ago',
      likes: 16,
      liked: false,
    },
    {
      id: 5,
      user: 'Lisa Wong',
      avatar: '👩‍🏫',
      action: 'completed',
      activity: 'Meditation Challenge (Day 14/21)',
      emoji: '🧘',
      time: '10 hours ago',
      likes: 10,
      liked: false,
    },
    {
      id: 6,
      user: 'James Parker',
      avatar: '👨‍🍳',
      action: 'joined',
      activity: 'Healthy Eating Challenge',
      emoji: '🥗',
      time: '12 hours ago',
      likes: 7,
      liked: false,
    },
  ]);

  const [likedActivities, setLikedActivities] = useState(
    activities.filter(a => a.liked).map(a => a.id)
  );

  const toggleLike = (activityId) => {
    setLikedActivities(prev =>
      prev.includes(activityId) ? prev.filter(id => id !== activityId) : [...prev, activityId]
    );
  };

  const getActionColor = (action) => {
    const colors = {
      completed: 'from-green-400 to-green-600',
      joined: 'from-blue-400 to-blue-600',
      'earned badge': 'from-yellow-400 to-yellow-600',
      'reached milestone': 'from-purple-400 to-purple-600',
    };
    return colors[action] || 'from-gray-400 to-gray-600';
  };

  return (
    <div className="space-y-6">
      {/* Team Stats Header */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-4 text-white shadow-lg">
          <p className="text-xs text-blue-100 font-semibold mb-1">Team Members</p>
          <p className="text-3xl font-bold">847</p>
          <p className="text-xs text-blue-100 mt-2">+12 this month</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-4 text-white shadow-lg">
          <p className="text-xs text-green-100 font-semibold mb-1">Active Challenges</p>
          <p className="text-3xl font-bold">24</p>
          <p className="text-xs text-green-100 mt-2">8 this week</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-4 text-white shadow-lg">
          <p className="text-xs text-purple-100 font-semibold mb-1">Badges Earned</p>
          <p className="text-3xl font-bold">3.2K</p>
          <p className="text-xs text-purple-100 mt-2">+450 this week</p>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg p-4 text-white shadow-lg">
          <p className="text-xs text-orange-100 font-semibold mb-1">Total Streaks</p>
          <p className="text-3xl font-bold">1.8K</p>
          <p className="text-xs text-orange-100 mt-2">850 active</p>
        </div>
      </div>

      {/* Activity Feed */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <span>📰</span> Team Activity Feed
        </h2>

        <div className="space-y-3">
          {activities.map(activity => (
            <div
              key={activity.id}
              className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm hover:shadow-lg transition-all border border-gray-100 dark:border-gray-700"
            >
              <div className="flex items-start gap-4">
                {/* Avatar */}
                <div className="text-4xl flex-shrink-0">{activity.avatar}</div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <p className="font-bold text-gray-900 dark:text-white">{activity.user}</p>
                    <span
                      className={`
                        text-xs font-semibold text-white px-2 py-1 rounded-full
                        bg-gradient-to-r ${getActionColor(activity.action)}
                      `}
                    >
                      {activity.action.charAt(0).toUpperCase() + activity.action.slice(1)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">{activity.emoji}</span>
                    <p className="text-gray-700 dark:text-gray-300 font-semibold">{activity.activity}</p>
                  </div>

                  <p className="text-xs text-gray-500 dark:text-gray-400">{activity.time}</p>
                </div>

                {/* Like Button */}
                <button
                  onClick={() => toggleLike(activity.id)}
                  className={`
                    flex-shrink-0 p-2 rounded-lg transition-all
                    ${
                      likedActivities.includes(activity.id)
                        ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }
                  `}
                >
                  <span className="flex items-center gap-1">
                    {likedActivities.includes(activity.id) ? '❤️' : '🤍'}
                    <span className="text-sm font-semibold">
                      {likedActivities.includes(activity.id)
                        ? activity.likes + 1
                        : activity.likes}
                    </span>
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Leaderboard Preview */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <span>🏆</span> This Week's Top Performers
        </h3>

        <div className="space-y-3">
          {[
            { rank: 1, name: 'Emma Davis', points: 1250, emoji: '👩‍🎨', medal: '🥇' },
            { rank: 2, name: 'Alex Kumar', points: 1180, emoji: '👨‍⚕️', medal: '🥈' },
            { rank: 3, name: 'Sarah Johnson', points: 1095, emoji: '👩‍💼', medal: '🥉' },
            { rank: 4, name: 'Mike Chen', points: 945, emoji: '👨‍💻', medal: '4️⃣' },
          ].map(performer => (
            <div key={performer.rank} className="flex items-center gap-3 bg-white/10 p-3 rounded-lg">
              <span className="text-2xl">{performer.medal}</span>
              <span className="text-2xl">{performer.emoji}</span>
              <div className="flex-1">
                <p className="font-bold">{performer.name}</p>
                <p className="text-sm text-white/75">{performer.points} points</p>
              </div>
              <span className="text-2xl font-bold">{performer.points}</span>
            </div>
          ))}
        </div>

        <button className="w-full mt-4 bg-white text-purple-600 font-bold py-2 px-4 rounded-lg hover:bg-gray-100 transition-all">
          View Full Leaderboard →
        </button>
      </div>
    </div>
  );
}
