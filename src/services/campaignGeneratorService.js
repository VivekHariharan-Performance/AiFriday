// src/services/campaignGeneratorService.js
// AI-powered trending campaign generator for employee wellness

import axios from 'axios';

/**
 * Generate trending wellness campaigns using AI
 * @param {Object} params - Generation parameters
 * @param {string} params.companyType - Type of company (e.g., "IT company", "Healthcare", "Finance")
 * @param {string} params.workStyle - Employee work style (e.g., "sedentary", "remote", "hybrid", "on-site")
 * @param {number} params.employeeCount - Number of employees (optional)
 * @returns {Promise<Array>} - Array of 5 campaign ideas
 */
export const generateTrendingCampaigns = async ({ companyType, workStyle, employeeCount = 100 }) => {
  const apiKey = process.env.REACT_APP_OPENAI_API_KEY;

  if (apiKey) {
    try {
      return await generateWithOpenAI({ companyType, workStyle, employeeCount }, apiKey);
    } catch (error) {
      console.error('OpenAI campaign generation failed:', error);
      return generateMockTrendingCampaigns({ companyType, workStyle, employeeCount });
    }
  } else {
    return generateMockTrendingCampaigns({ companyType, workStyle, employeeCount });
  }
};

/**
 * Generate campaigns using OpenAI API
 */
const generateWithOpenAI = async ({ companyType, workStyle, employeeCount }, apiKey) => {
  try {
    const prompt = constructCampaignPrompt({ companyType, workStyle, employeeCount });

    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: `You are an expert employee wellness and corporate culture consultant specializing in gamified, trendy wellness campaigns. Generate innovative, engaging, and team-building wellness campaign ideas. Return ONLY valid JSON array with no additional text.`,
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.8,
        max_tokens: 2000,
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
      }
    );

    try {
      const content = response.data.choices[0].message.content;
      // Extract JSON array from response (handles markdown code blocks)
      const jsonMatch = content.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        const campaigns = JSON.parse(jsonMatch[0]);
        return normalizeCampaigns(campaigns);
      }
    } catch (parseError) {
      console.error('Failed to parse OpenAI response:', parseError);
      return generateMockTrendingCampaigns({ companyType, workStyle, employeeCount });
    }
  } catch (error) {
    console.error('OpenAI API error:', error);
    throw error;
  }
};

/**
 * Generate intelligent mock campaigns based on company and work style
 */
const generateMockTrendingCampaigns = ({ companyType, workStyle, employeeCount }) => {
  // Base campaign templates with different focus areas
  const templates = {
    sedentary: [
      {
        title: 'Desk Escape Sprint',
        description: 'Quick movement breaks every 2 hours - 5 min desk yoga, stretching, or walking',
        goal: '50+ movement breaks completed',
        duration: '7 days',
        difficulty: 'Easy',
        type: 'movement',
        badge: '🧘',
        points: 100,
      },
      {
        title: 'Stand & Deliver Challenge',
        description: 'Stand for 1 hour daily while working - track standing time via honor system or smartwatch',
        goal: '5 hours standing per employee',
        duration: '14 days',
        difficulty: 'Medium',
        type: 'posture',
        badge: '🏃',
        points: 150,
      },
      {
        title: 'Stairway to Wellness',
        description: 'Take stairs instead of elevator - climb 10 flights per day, team leaderboard ranking',
        goal: '50 flights climbed',
        duration: '7 days',
        difficulty: 'Medium',
        type: 'movement',
        badge: '⛰️',
        points: 200,
      },
      {
        title: 'Water Cooler Walks',
        description: 'Walking meetings and coffee breaks - social + active engagement',
        goal: '3 walking meetings per week',
        duration: '14 days',
        difficulty: 'Easy',
        type: 'social',
        badge: '☕',
        points: 120,
      },
      {
        title: 'Eye Care Blitz',
        description: 'Screen break challenges - 20-20-20 rule (every 20 min look at 20ft object for 20sec)',
        goal: '50+ screen breaks logged',
        duration: '7 days',
        difficulty: 'Easy',
        type: 'health',
        badge: '👀',
        points: 100,
      },
    ],
    remote: [
      {
        title: 'Home Gym Hero',
        description: 'Bodyweight exercises at home - 15 min daily workout, share progress pics on Slack',
        goal: '10 workouts completed',
        duration: '14 days',
        difficulty: 'Medium',
        type: 'fitness',
        badge: '💪',
        points: 200,
      },
      {
        title: 'Virtual Morning Energizer',
        description: 'Team yoga/stretch session on video call before work starts - 10 min daily',
        goal: 'Attend 10 sessions',
        duration: '14 days',
        difficulty: 'Easy',
        type: 'team',
        badge: '🧘‍♀️',
        points: 150,
      },
      {
        title: 'Outdoor Quest Challenge',
        description: 'Explore local parks/trails and share photos - nature scavenger hunt elements',
        goal: 'Visit 5 new outdoor locations',
        duration: '14 days',
        difficulty: 'Medium',
        type: 'adventure',
        badge: '🌲',
        points: 180,
      },
      {
        title: 'Kitchen Chef Challenge',
        description: 'Prepare healthy meal and share recipe - cook 3 new recipes during lunch break',
        goal: 'Prepare 3 healthy meals',
        duration: '14 days',
        difficulty: 'Easy',
        type: 'nutrition',
        badge: '🍳',
        points: 140,
      },
      {
        title: 'Mindful Monday Movement',
        description: 'Start each week with guided meditation + morning run - build consistency streak',
        goal: '4-week streak',
        duration: '28 days',
        difficulty: 'Hard',
        type: 'wellness',
        badge: '🧘',
        points: 300,
      },
    ],
    hybrid: [
      {
        title: 'Commute Conquest',
        description: 'Active commute challenge - bike, walk, or run to office. Track miles on leaderboard',
        goal: '50 miles commuted actively',
        duration: '14 days',
        difficulty: 'Medium',
        type: 'movement',
        badge: '🚴',
        points: 200,
      },
      {
        title: 'Office Olympics',
        description: 'Mini competitions during office days - push-ups, planks, coffee run races',
        goal: 'Participate in 5 events',
        duration: '7 days',
        difficulty: 'Medium',
        type: 'team',
        badge: '🏅',
        points: 250,
      },
      {
        title: 'Wellness Buddy System',
        description: 'Pair with teammate for accountability - weekly check-ins, shared goals, team bonding',
        goal: 'Complete 4 weekly check-ins',
        duration: '28 days',
        difficulty: 'Easy',
        type: 'social',
        badge: '👥',
        points: 200,
      },
      {
        title: 'Flex Fitness Challenge',
        description: 'Choose your own adventure - yoga, gym, running, dancing. Flexible, inclusive approach',
        goal: '10 workouts logged (any type)',
        duration: '14 days',
        difficulty: 'Easy',
        type: 'fitness',
        badge: '🎯',
        points: 180,
      },
      {
        title: 'Step Counter Sprint',
        description: 'Personal step challenges with team leaderboard - gamified daily step competition',
        goal: '70,000 steps total',
        duration: '14 days',
        difficulty: 'Hard',
        type: 'movement',
        badge: '👟',
        points: 250,
      },
    ],
    'on-site': [
      {
        title: 'Fitness Friday Event',
        description: 'Weekly team fitness class or group activity - rotating activities (yoga, dance, sports)',
        goal: 'Attend all 4 sessions',
        duration: '28 days',
        difficulty: 'Easy',
        type: 'team',
        badge: '🎉',
        points: 200,
      },
      {
        title: 'Cafeteria Quest',
        description: 'Healthy eating challenge - try new healthy options from cafeteria, share reviews',
        goal: 'Try 10 healthy meals',
        duration: '14 days',
        difficulty: 'Easy',
        type: 'nutrition',
        badge: '🥗',
        points: 140,
      },
      {
        title: 'Running Club Roam',
        description: 'After-work running groups - flexible distances, social connection builder',
        goal: '5 runs completed',
        duration: '14 days',
        difficulty: 'Medium',
        type: 'community',
        badge: '🏃‍♂️',
        points: 180,
      },
      {
        title: 'Meet & Move',
        description: 'Walking meetings instead of conference rooms - 1-on-1 chats, team walks',
        goal: '10 walking meetings',
        duration: '14 days',
        difficulty: 'Easy',
        type: 'social',
        badge: '🚶',
        points: 120,
      },
      {
        title: 'Wellness Badge Quest',
        description: 'Collectible badges for workshop attendance - mental health, nutrition, fitness seminars',
        goal: 'Earn 5 badges',
        duration: '30 days',
        difficulty: 'Medium',
        type: 'education',
        badge: '🎖️',
        points: 300,
      },
    ],
  };

  // Get relevant templates based on work style
  const workStyleKey = workStyle.toLowerCase().match(/sedentary|remote|hybrid|on-site/) || ['remote'];
  const baseTemplates = templates[workStyleKey[0]] || templates.remote;

  // Customize campaigns based on company type
  const campaigns = baseTemplates.map(campaign => ({
    ...campaign,
    title: addCompanyContext(campaign.title, companyType),
    description: addCompanyContext(campaign.description, companyType),
    teamSize: employeeCount,
    difficulty_description: getDifficultyDescription(campaign.difficulty),
    rewards: generateRewards(campaign.points),
    leaderboard: true,
    social_sharing: true,
  }));

  return campaigns;
};

/**
 * Add company-specific context to campaigns
 */
const addCompanyContext = (text, companyType) => {
  const contexts = {
    'IT company': {
      replacements: [
        { old: 'team', replacement: 'dev team' },
        { old: 'office', replacement: 'tech hub' },
      ],
      prefix: '💻 ',
    },
    'Healthcare': {
      replacements: [
        { old: 'team', replacement: 'clinical team' },
        { old: 'challenge', replacement: 'wellness initiative' },
      ],
      prefix: '🏥 ',
    },
    'Finance': {
      replacements: [
        { old: 'team', replacement: 'finance squad' },
        { old: 'leaderboard', replacement: 'performance board' },
      ],
      prefix: '💰 ',
    },
    'Startup': {
      replacements: [
        { old: 'team', replacement: 'startup crew' },
        { old: 'challenge', replacement: 'startup hustle' },
      ],
      prefix: '🚀 ',
    },
  };

  const context = contexts[companyType] || { replacements: [], prefix: '' };
  let result = text;

  context.replacements.forEach(({ old, replacement }) => {
    result = result.replace(new RegExp(old, 'gi'), replacement);
  });

  return result;
};

/**
 * Get detailed difficulty description
 */
const getDifficultyDescription = (difficulty) => {
  const descriptions = {
    Easy: 'Great for beginners, low commitment required',
    Medium: 'Moderate effort, good for intermediate participants',
    Hard: 'Challenging, requires consistent effort and dedication',
  };
  return descriptions[difficulty] || '';
};

/**
 * Generate reward structure for campaigns
 */
const generateRewards = (basePoints) => {
  return [
    { name: 'Participant Badge', points: Math.round(basePoints * 0.5), icon: '🏅' },
    { name: 'Finisher Badge', points: basePoints, icon: '🎖️' },
    { name: 'Top 3 Bonus', points: Math.round(basePoints * 1.5), icon: '🏆' },
    { name: 'Streak Bonus', points: Math.round(basePoints * 0.75), icon: '🔥' },
  ];
};

/**
 * Normalize and structure campaigns from AI response
 */
const normalizeCampaigns = (campaigns) => {
  return campaigns.slice(0, 5).map(campaign => ({
    title: campaign.title || campaign.name || 'Wellness Challenge',
    description: campaign.description || campaign.details || '',
    goal: campaign.goal || campaign.objective || '',
    duration: campaign.duration || campaign.length || '14 days',
    difficulty: campaign.difficulty || 'Medium',
    type: campaign.type || campaign.category || 'wellness',
    badge: campaign.badge || campaign.emoji || '🎯',
    points: campaign.points || 150,
    teamSize: campaign.team_size || 100,
    social_sharing: campaign.social_sharing !== false,
    leaderboard: campaign.leaderboard !== false,
  }));
};

/**
 * Construct the prompt for AI campaign generation
 */
const constructCampaignPrompt = ({ companyType, workStyle, employeeCount }) => {
  return `Generate 5 trending and innovative employee wellness campaigns for a ${companyType} with ${employeeCount} employees who work in a ${workStyle} environment.

Requirements:
- Each campaign should be 7-14 days duration
- Focus on gamification, social/team engagement, and competitive fun elements
- Suitable for remote/sedentary workers if applicable
- Modern, trendy wellness trends
- Include team leaderboards and social sharing elements

For each campaign, provide:
{
  "title": "Campaign name",
  "description": "Detailed description of what employees do",
  "goal": "Specific measurable goal",
  "duration": "Duration in days",
  "difficulty": "Easy/Medium/Hard",
  "type": "Category (fitness/nutrition/wellness/social/movement)",
  "badge": "Emoji badge",
  "points": "Points rewarded",
  "team_size": ${employeeCount},
  "social_sharing": true,
  "leaderboard": true
}

Return ONLY a valid JSON array with 5 campaigns, no markdown, no extra text.`;
};

/**
 * Validate campaign structure
 */
export const validateCampaign = (campaign) => {
  const required = ['title', 'description', 'goal', 'duration'];
  return required.every(field => campaign[field]);
};

/**
 * Filter campaigns by criteria
 */
export const filterCampaigns = (campaigns, criteria) => {
  return campaigns.filter(campaign => {
    if (criteria.difficulty && campaign.difficulty !== criteria.difficulty) return false;
    if (criteria.type && campaign.type !== criteria.type) return false;
    if (criteria.minPoints && campaign.points < criteria.minPoints) return false;
    return true;
  });
};

/**
 * Sort campaigns by criteria
 */
export const sortCampaigns = (campaigns, sortBy = 'points') => {
  const sorters = {
    points: (a, b) => b.points - a.points,
    difficulty: (a, b) => {
      const order = { Easy: 1, Medium: 2, Hard: 3 };
      return (order[a.difficulty] || 0) - (order[b.difficulty] || 0);
    },
    duration: (a, b) => {
      const durA = parseInt(a.duration);
      const durB = parseInt(b.duration);
      return durA - durB;
    },
    alphabetical: (a, b) => a.title.localeCompare(b.title),
  };

  const sorter = sorters[sortBy] || sorters.points;
  return [...campaigns].sort(sorter);
};

export default {
  generateTrendingCampaigns,
  validateCampaign,
  filterCampaigns,
  sortCampaigns,
};
