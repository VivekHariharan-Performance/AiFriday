// src/services/gamificationService.js
// Gamification logic for points, badges, and ranks

import { badges, POINTS, RANKS } from '../data/mockCampaigns';

/**
 * Calculate user rank based on total points
 */
export const getUserRank = (totalPoints) => {
  return RANKS.find(
    rank => totalPoints >= rank.minPoints && totalPoints <= rank.maxPoints
  ) || RANKS[RANKS.length - 1];
};

/**
 * Calculate points for completing a goal
 */
export const calculateGoalPoints = (goalType, achieved) => {
  if (!achieved) return 0;

  const pointsMap = {
    steps: POINTS.DAILY_GOAL_COMPLETE,
    hydration: POINTS.DAILY_GOAL_COMPLETE,
    nutrition: POINTS.DAILY_GOAL_COMPLETE,
    campaign_join: POINTS.CAMPAIGN_JOIN,
    week_achievement: POINTS.WEEK_ACHIEVEMENT,
    leaderboard_top3: POINTS.TOP_3_LEADERBOARD,
    badge_earned: POINTS.BADGE_EARNED,
  };

  return pointsMap[goalType] || 0;
};

/**
 * Unlock badges based on criteria
 */
export const checkBadges = (userStats) => {
  const unlockedBadges = [];

  badges.forEach(badge => {
    switch (badge.criteria) {
      case 'steps_50_days':
        if (userStats.stepsDaysCompleted >= 50) {
          unlockedBadges.push(badge);
        }
        break;
      case 'hydration_30_days':
        if (userStats.hydrationDaysCompleted >= 30) {
          unlockedBadges.push(badge);
        }
        break;
      case 'consistency_multiple':
        if (userStats.campaignsJoined >= 3 && userStats.completionRate >= 0.8) {
          unlockedBadges.push(badge);
        }
        break;
      case 'top_performer':
        if (userStats.leaderboardRanks.some(rank => rank <= 10)) {
          unlockedBadges.push(badge);
        }
        break;
      case 'all_campaigns':
        if (userStats.campaignsCompleted >= 5) {
          unlockedBadges.push(badge);
        }
        break;
      case 'community_champion':
        if (userStats.invitesSent >= 5) {
          unlockedBadges.push(badge);
        }
        break;
      default:
        break;
    }
  });

  return unlockedBadges;
};

/**
 * Calculate campaign progress percentage
 */
export const calculateProgress = (current, goal) => {
  if (goal === 0) return 0;
  return Math.min((current / goal) * 100, 100);
};

/**
 * Get achievement text based on performance
 */
export const getAchievementText = (percentage) => {
  if (percentage >= 100) return '🎉 Goal Achieved!';
  if (percentage >= 75) return '💪 Almost there!';
  if (percentage >= 50) return '⚡ Halfway there!';
  if (percentage >= 25) return '🚀 Great start!';
  return '👀 Just getting started';
};

/**
 * Calculate leaderboard rank and points gap
 */
export const getLeaderboardPosition = (userProgress, leaderboard) => {
  const userRank = leaderboard.findIndex(entry => entry.rank === 3) + 1;
  const topScore = leaderboard[0]?.progress || 0;
  const pointsToTop = topScore - userProgress;

  return {
    rank: userRank || leaderboard.length + 1,
    pointsToTop: Math.max(0, pointsToTop),
    isTopThree: userRank <= 3,
  };
};

/**
 * Suggest next unlock achievement
 */
export const getNextMilestone = (campaign, userProgress) => {
  const goal = campaign.userGoal;
  const milestones = [
    { percent: 0.25, label: '25%' },
    { percent: 0.5, label: '50%' },
    { percent: 0.75, label: '75%' },
    { percent: 1.0, label: 'Complete!' },
  ];

  const currentMilestone = (userProgress / goal);

  for (let milestone of milestones) {
    if (currentMilestone < milestone.percent) {
      return {
        label: milestone.label,
        target: Math.ceil(goal * milestone.percent),
        remaining: Math.ceil(goal * milestone.percent) - userProgress,
      };
    }
  }

  return null;
};

/**
 * Generate AI suggestions for campaigns
 */
export const generateCampaignSuggestions = (userStats, campaigns) => {
  const suggestions = [];

  // Build leaderboard data from campaigns with mock entries
  const leaderboardData = {};
  campaigns.forEach(campaign => {
    leaderboardData[campaign.id] = [
      { rank: 1, progress: campaign.userGoal * 1.2, name: 'Top Performer' },
      { rank: 2, progress: campaign.userGoal * 1.1, name: 'Rising Star' },
      { rank: 3, progress: campaign.userGoal, name: 'You' },
    ];
  });

  // Suggestion 1: Based on leaderboard position
  campaigns.forEach(campaign => {
    if (userStats.joinedCampaigns.includes(campaign.id)) {
      const position = getLeaderboardPosition(
        userStats.campaignProgress[campaign.id],
        leaderboardData[campaign.id] || []
      );

      if (position.pointsToTop <= 2000 && position.rank <= 5) {
        suggestions.push({
          type: 'leaderboard',
          text: `You're ${position.pointsToTop} points away from the top 3 in "${campaign.title}"! Keep going! 🏆`,
          campaign,
          priority: 'high',
        });
      }
    }
  });

  // Suggestion 2: Recommend not-joined campaigns
  campaigns.forEach(campaign => {
    if (!userStats.joinedCampaigns.includes(campaign.id)) {
      suggestions.push({
        type: 'recommendation',
        text: `Join "${campaign.title}" - ${campaign.userParticipants} colleagues are already participating! 💪`,
        campaign,
        priority: 'medium',
      });
    }
  });

  return suggestions.slice(0, 3); // Return top 3 suggestions
};

export default {
  getUserRank,
  calculateGoalPoints,
  checkBadges,
  calculateProgress,
  getAchievementText,
  getLeaderboardPosition,
  getNextMilestone,
  generateCampaignSuggestions,
};
