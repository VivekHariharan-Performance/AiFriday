// src/data/mockCampaigns.js
// Mock data for campaigns and gamification

export const campaigns = [
  {
    id: 1,
    title: '10K Steps Challenge',
    description: 'Walk or run 10,000 steps daily to improve heart health and fitness.',
    type: 'running',
    icon: '🏃',
    startDate: '2024-03-18',
    endDate: '2024-04-18',
    userGoal: 10000,
    totalParticipants: 248,
    userParticipants: 156,
    userProgress: 7342,
    status: 'active',
    difficulty: 'Medium',
    rewards: [
      { name: 'Warm-up Warrior', points: 100, icon: '🔥' },
      { name: 'Step Master', points: 250, icon: '👟' },
      { name: 'Marathon Runner', points: 500, icon: '🏅' },
    ],
    description_long: 'Achieve 10,000 steps daily throughout the month to build consistency and improve cardiovascular health. Track your progress and compete with colleagues.',
  },
  {
    id: 2,
    title: 'Hydration Challenge',
    description: 'Drink 8 glasses of water daily for better health and hydration.',
    type: 'hydration',
    icon: '💧',
    startDate: '2024-03-15',
    endDate: '2024-04-15',
    userGoal: 8,
    totalParticipants: 312,
    userParticipants: 201,
    userProgress: 6,
    status: 'active',
    difficulty: 'Easy',
    rewards: [
      { name: 'Water Warrior', points: 50, icon: '💧' },
      { name: 'Hydration Hero', points: 150, icon: '🌊' },
      { name: 'Aqua Master', points: 300, icon: '🏆' },
    ],
    description_long: 'Stay hydrated by drinking 8 glasses of water daily. Proper hydration improves energy, skin health, and cognitive function.',
  },
  {
    id: 3,
    title: 'Healthy Eating Challenge',
    description: 'Consume 5 servings of fruits and vegetables daily.',
    type: 'healthy-eating',
    icon: '🥗',
    startDate: '2024-03-10',
    endDate: '2024-04-10',
    userGoal: 5,
    totalParticipants: 189,
    userParticipants: 124,
    userProgress: 4,
    status: 'active',
    difficulty: 'Medium',
    rewards: [
      { name: 'Veggie Enthusiast', points: 100, icon: '🥕' },
      { name: 'Nutrition Champion', points: 250, icon: '🥬' },
      { name: 'Health Guru', points: 500, icon: '👨‍⚕️' },
    ],
    description_long: 'Boost your nutrition by eating 5 servings of fruits and vegetables daily. This supports heart health, energy levels, and weight management.',
  },
  {
    id: 4,
    title: 'Fitness Games Challenge',
    description: 'Participate in virtual fitness games and activities.',
    type: 'fitness-games',
    icon: '🎮',
    startDate: '2024-03-20',
    endDate: '2024-05-20',
    userGoal: 30,
    totalParticipants: 156,
    userParticipants: 89,
    userProgress: 12,
    status: 'active',
    difficulty: 'Hard',
    rewards: [
      { name: 'Gamer Starter', points: 200, icon: '🎯' },
      { name: 'Fitness Junkie', points: 400, icon: '💪' },
      { name: 'Champion Player', points: 800, icon: '👑' },
    ],
    description_long: 'Compete in virtual fitness challenges including yoga, dancing, strength training, and cardio games. Fun way to stay active!',
  },
  {
    id: 5,
    title: 'Meditation & Wellness',
    description: 'Practice daily meditation for mental health.',
    type: 'wellness',
    icon: '🧘',
    startDate: '2024-03-25',
    endDate: '2024-04-25',
    userGoal: 20,
    totalParticipants: 203,
    userParticipants: 145,
    userProgress: 8,
    status: 'active',
    difficulty: 'Easy',
    rewards: [
      { name: 'Mindful Beginner', points: 75, icon: '🧘' },
      { name: 'Serenity Seeker', points: 200, icon: '☮️' },
      { name: 'Zen Master', points: 400, icon: '✨' },
    ],
    description_long: 'Build inner peace through daily meditation. Even 10 minutes per day can reduce stress, improve focus, and enhance well-being.',
  },
];

export const leaderboardData = [
  { rank: 1, name: 'Sarah Chen', avatar: '👩‍💼', points: 4850, badges: 8, activity: 'Active' },
  { rank: 2, name: 'Alex Johnson', avatar: '👨‍💻', points: 4320, badges: 6, activity: 'Active' },
  { rank: 3, name: 'Maria Garcia', avatar: '👩‍🔬', points: 3980, badges: 7, activity: 'Very Active' },
  { rank: 4, name: 'James Lee', avatar: '👨‍🏫', points: 3650, badges: 5, activity: 'Active' },
  { rank: 5, name: 'Emma Wilson', avatar: '👩‍🚀', points: 3420, badges: 4, activity: 'Active' },
];

export const badges = [
  {
    id: 1,
    name: 'Step Master',
    description: 'Complete 50 days of 10K steps',
    icon: '👟',
    criteria: 'steps_50_days',
    color: 'from-orange-400 to-red-500',
  },
  {
    id: 2,
    name: 'Hydration Hero',
    description: 'Drink 8 glasses for 30 days straight',
    icon: '💧',
    criteria: 'hydration_30_days',
    color: 'from-blue-400 to-cyan-500',
  },
  {
    id: 3,
    name: 'Consistency King',
    description: 'Join 3 campaigns and maintain 80%+ completion',
    icon: '👑',
    criteria: 'consistency_multiple',
    color: 'from-yellow-400 to-orange-500',
  },
  {
    id: 4,
    name: 'Top Performer',
    description: 'Rank in top 10 leaderboard for a campaign',
    icon: '🏆',
    criteria: 'top_performer',
    color: 'from-purple-400 to-pink-500',
  },
  {
    id: 5,
    name: 'Wellness Warrior',
    description: 'Complete all 5 campaigns',
    icon: '⚔️',
    criteria: 'all_campaigns',
    color: 'from-green-400 to-emerald-500',
  },
  {
    id: 6,
    name: 'Community Champion',
    description: 'Invite 5 colleagues to join campaigns',
    icon: '🌟',
    criteria: 'community_champion',
    color: 'from-indigo-400 to-blue-500',
  },
];

export const currentUserProfile = {
  id: 101,
  name: 'You',
  avatar: '🧑‍💼',
  totalPoints: 1230,
  currentRank: 'Silver Elite',
  earnedBadges: [1, 2, 4],
  joinedCampaigns: [1, 2, 3, 4],
  totalChallengesCompleted: 12,
  streak: 15, // days
};

export const campaignLeaderboards = {
  1: [ // Steps Challenge
    { rank: 1, name: 'Sarah Chen', progress: 12450, percentage: 124 },
    { rank: 2, name: 'Michael Brown', progress: 11230, percentage: 112 },
    { rank: 3, name: 'You', progress: 7342, percentage: 73 },
    { rank: 4, name: 'Jessica Park', progress: 9870, percentage: 98 },
    { rank: 5, name: 'David Smith', progress: 8950, percentage: 89 },
  ],
  2: [ // Hydration Challenge
    { rank: 1, name: 'Emma Wilson', progress: 8, percentage: 100 },
    { rank: 2, name: 'Lisa Anderson', progress: 8, percentage: 100 },
    { rank: 3, name: 'You', progress: 6, percentage: 75 },
    { rank: 4, name: 'James Lee', progress: 7, percentage: 87 },
    { rank: 5, name: 'Kevin Zhang', progress: 5, percentage: 62 },
  ],
  3: [ // Healthy Eating Challenge
    { rank: 1, name: 'Maria Garcia', progress: 5, percentage: 100 },
    { rank: 2, name: 'Rachel Green', progress: 5, percentage: 100 },
    { rank: 3, name: 'You', progress: 4, percentage: 80 },
    { rank: 4, name: 'Tom Wilson', progress: 4, percentage: 80 },
    { rank: 5, name: 'Sofia Lopez', progress: 3, percentage: 60 },
  ],
};

// Gamification constants
export const POINTS = {
  CAMPAIGN_JOIN: 50,
  DAILY_GOAL_COMPLETE: 100,
  WEEK_ACHIEVEMENT: 200,
  TOP_3_LEADERBOARD: 150,
  BADGE_EARNED: 300,
  CHALLENGE_COMPLETE: 250,
};

export const RANKS = [
  { name: 'Bronze Newbie', minPoints: 0, maxPoints: 500, icon: '🥉' },
  { name: 'Silver Enthusiast', minPoints: 501, maxPoints: 1500, icon: '🥈' },
  { name: 'Silver Elite', minPoints: 1501, maxPoints: 3000, icon: '🥈⭐' },
  { name: 'Gold Master', minPoints: 3001, maxPoints: 5000, icon: '🥇' },
  { name: 'Platinum Champion', minPoints: 5001, maxPoints: 10000, icon: '💎' },
  { name: 'Legend Status', minPoints: 10001, maxPoints: Infinity, icon: '👑' },
];
