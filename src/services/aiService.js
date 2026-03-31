import axios from 'axios';

/**
 * Generate AI insights based on user health data
 * @param {Object} userData - User's health data (calories, macros, water, steps, etc.)
 * @returns {Promise<Object>} - Contains suggestions, summary, and observations
 */
export const generateAIInsights = async (userData) => {
  // Check if OpenAI API key is available
  const apiKey = process.env.REACT_APP_OPENAI_API_KEY;

  if (apiKey) {
    return generateOpenAIInsights(userData, apiKey);
  } else {
    // Fallback to mock insights if no API key
    return generateMockInsights(userData);
  }
};

/**
 * Generate insights using OpenAI API
 */
const generateOpenAIInsights = async (userData, apiKey) => {
  try {
    const prompt = constructPrompt(userData);

    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a professional nutrition and health advisor. Provide concise, actionable insights based on the user\'s daily health metrics. Respond in JSON format.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 1000,
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
      }
    );

    // Parse the response
    const content = response.data.choices[0].message.content;
    const parsedInsights = JSON.parse(content);

    return {
      suggestions: parsedInsights.suggestions || [],
      summary: parsedInsights.summary || '',
      observations: parsedInsights.observations || [],
    };
  } catch (error) {
    console.error('OpenAI API error:', error);
    // Fallback to mock if API fails
    return generateMockInsights(userData);
  }
};

/**
 * Generate mock insights (for development/testing)
 */
const generateMockInsights = (userData) => {
  const { caloriesConsumed, caloriesGoal, waterIntake, steps, macros } = userData;

  // Calculate health metrics
  const caloriePercentage = (caloriesConsumed / caloriesGoal) * 100;
  const waterPercentage = (waterIntake / 8) * 100;
  const stepsPercentage = (steps / 10000) * 100;

  // Build suggestions based on data
  const suggestions = [];

  if (caloriePercentage < 80) {
    suggestions.push('You\'re consuming fewer calories than your goal. Make sure you\'re eating enough to maintain energy levels throughout the day.');
  } else if (caloriePercentage > 100) {
    suggestions.push('You\'ve exceeded your calorie goal today. Consider lighter options for dinner or increase activity level.');
  } else {
    suggestions.push('Great job staying within your calorie target! You\'re on track for healthy weight management.');
  }

  if (waterPercentage < 75) {
    suggestions.push('💧 You\'re behind on your water intake. Try to drink more water throughout the afternoon to reach your 8-glass goal.');
  } else if (waterPercentage >= 100) {
    suggestions.push('🎉 Excellent hydration! You\'ve met your daily water intake goal. Keep it up!');
  }

  if (stepsPercentage < 70) {
    suggestions.push('🚶 Consider taking a short walk after meals to boost your daily step count and improve digestion.');
  }

  if (macros.protein < 100) {
    suggestions.push('🍖 Your protein intake is lower than recommended. Try adding more chicken, fish, or legumes to your meals.');
  }

  suggestions.push('Regular meal timing helps maintain stable energy levels. Try to eat at consistent times each day.');

  // Generate summary
  const summary = `Today, you've consumed ${caloriesConsumed} calories, which is ${caloriePercentage.toFixed(0)}% of your daily goal. Your macronutrient balance shows ${macros.protein}g protein, ${macros.carbs}g carbs, and ${macros.fats}g fats. You've also completed ${waterPercentage.toFixed(0)}% of your hydration goal and ${stepsPercentage.toFixed(0)}% of your step target. Overall, you're making steady progress towards your health goals!`;

  // Generate observations
  const observations = [];

  if (caloriePercentage >= 80 && caloriePercentage <= 110) {
    observations.push('✓ Your calorie intake is well-balanced today.');
  }

  if (waterPercentage >= 100) {
    observations.push('✓ Excellent hydration consistency throughout the day.');
  }

  if (stepsPercentage >= 80) {
    observations.push('✓ Great activity level - you\'re staying active!');
  }

  if (macros.protein >= 100 && macros.carbs >= 200) {
    observations.push('✓ Good macronutrient balance in your meals.');
  }

  observations.push('📈 Your morning hydration pattern is helping with afternoon energy levels.');
  observations.push('⚡ Consistent meal timing is supporting your metabolism.');

  return {
    suggestions: suggestions.slice(0, 5),
    summary,
    observations: observations.slice(0, 4),
  };
};

/**
 * Construct the AI prompt from user data
 */
const constructPrompt = (userData) => {
  return `
Based on the following daily nutrition and health data, provide personalized insights:

Daily Calories: ${userData.caloriesConsumed} / ${userData.caloriesGoal} kcal
Water Intake: ${userData.waterIntake} / 8 glasses
Steps: ${userData.steps} / 10,000
Macronutrients:
- Protein: ${userData.macros.protein}g
- Carbohydrates: ${userData.macros.carbs}g
- Fats: ${userData.macros.fats}g

Meals consumed:
${userData.meals.map(m => `- ${m.name} (${m.calories} kcal): ${m.items.join(', ')}`).join('\n')}

Please provide:
1. A concise summary (2-3 sentences) of the user's daily nutrition
2. 3-5 specific, actionable suggestions for improvement
3. 2-3 positive observations about their health patterns

Return the response in this JSON format:
{
  "summary": "...",
  "suggestions": ["...", "...", "..."],
  "observations": ["...", "...", "..."]
}
  `;
};

/**
 * Optional: Cache insights to avoid repeated API calls
 */
export const cacheInsights = (() => {
  let cachedInsights = null;
  let cacheTime = null;
  const CACHE_DURATION = 15 * 60 * 1000; // 15 minutes

  return {
    get: () => {
      const now = Date.now();
      if (cachedInsights && cacheTime && now - cacheTime < CACHE_DURATION) {
        return cachedInsights;
      }
      return null;
    },
    set: (insights) => {
      cachedInsights = insights;
      cacheTime = Date.now();
    },
    clear: () => {
      cachedInsights = null;
      cacheTime = null;
    },
  };
})();

/**
 * Generate campaign-related AI suggestions
 */
export const generateCampaignSuggestions = (userData, campaigns, currentUserProfile) => {
  const suggestions = [];
  const { steps, waterIntake, caloriesConsumed, caloriesGoal } = userData;

  // Suggestion 1: Steps Challenge
  const stepsPercentage = (steps / 10000) * 100;
  if (stepsPercentage >= 70 && !currentUserProfile.joinedCampaigns.includes(1)) {
    suggestions.push({
      type: 'campaign_recommendation',
      text: '🏃 You\'re very active today! Join the "10K Steps Challenge" to compete with colleagues.',
      emoji: '🏃',
      priority: 'high',
    });
  } else if (currentUserProfile.joinedCampaigns.includes(1)) {
    const progress = (steps / 10000) * 100;
    if (progress >= 90) {
      suggestions.push({
        type: 'campaign_encouragement',
        text: `💪 You're ${Math.round(progress)}% towards your 10K steps goal! Keep the momentum!`,
        emoji: '💪',
        priority: 'medium',
      });
    }
  }

  // Suggestion 2: Hydration Challenge
  const hydrationPercentage = (waterIntake / 8) * 100;
  if (hydrationPercentage >= 80 && !currentUserProfile.joinedCampaigns.includes(2)) {
    suggestions.push({
      type: 'campaign_recommendation',
      text: '💧 Great hydration today! Join the "Hydration Challenge" to maintain this streak.',
      emoji: '💧',
      priority: 'high',
    });
  }

  // Suggestion 3: Nutrition Challenge
  const nutritionPercentage = (caloriesConsumed / caloriesGoal) * 100;
  if (nutritionPercentage >= 80 && nutritionPercentage <= 110 && !currentUserProfile.joinedCampaigns.includes(3)) {
    suggestions.push({
      type: 'campaign_recommendation',
      text: '🥗 Your nutrition is on track! Join the "Healthy Eating Challenge" to level up.',
      emoji: '🥗',
      priority: 'medium',
    });
  }

  return suggestions.slice(0, 2); // Return top 2 suggestions
};

/**
 * Generate daily wellness briefing with key metrics and insights
 */
export const generateDailyBriefing = (userData, streakData, moodData) => {
  const { steps, waterIntake, caloriesConsumed, caloriesGoal } = userData;
  const stepsPercentage = (steps / 10000) * 100;
  const waterPercentage = (waterIntake / 8) * 100;
  const caloriePercentage = (caloriesConsumed / caloriesGoal) * 100;

  const briefing = {
    time: new Date().toLocaleTimeString(),
    greeting: getTimeBasedGreeting(),
    metrics: {
      steps: { value: steps, goal: 10000, percentage: Math.round(stepsPercentage) },
      water: { value: waterIntake, goal: 8, percentage: Math.round(waterPercentage) },
      calories: { value: caloriesConsumed, goal: caloriesGoal, percentage: Math.round(caloriePercentage) },
    },
    streakSummary: `You have an active streak of ${streakData.currentStreak} days!`,
    moodSummary: `Your mood today: ${moodData?.mood || 'Not logged yet'}`,
    topPriority: getTopPriority(stepsPercentage, waterPercentage, caloriePercentage),
    motivationalMessage: getMotivationalMessage(streakData, moodData),
  };

  return briefing;
};

/**
 * Detect risk alerts based on patterns in user data
 */
export const generateRiskAlerts = (userData, historicalData = []) => {
  const alerts = [];
  const { steps, waterIntake, caloriesConsumed, caloriesGoal } = userData;

  // Alert 1: Low hydration trend
  if (waterIntake < 4) {
    alerts.push({
      type: 'moderate',
      emoji: '💧',
      title: 'Low Hydration Alert',
      message: 'You\'re significantly under-hydrated today. Aim to drink more water to stay healthy.',
      action: 'Drink water now',
    });
  }

  // Alert 2: Sedentary behavior
  if (steps < 1000 && isTimeAfternoon()) {
    alerts.push({
      type: 'moderate',
      emoji: '🚶',
      title: 'Low Activity Alert',
      message: 'You haven\'t moved much today. Take a 10-minute walk to boost energy and health.',
      action: 'Take a walk',
    });
  }

  // Alert 3: Calorie imbalance
  if (caloriesConsumed > caloriesGoal * 1.3) {
    alerts.push({
      type: 'low',
      emoji: '🍎',
      title: 'Calorie Intake High',
      message: 'Your calorie consumption is significantly above your goal. Monitor portion sizes for remaining meals.',
      action: 'Review meals',
    });
  }

  // Alert 4: Consistent pattern detection (if historical data available)
  if (historicalData.length > 3) {
    const avgSteps = historicalData.reduce((sum, d) => sum + d.steps, 0) / historicalData.length;
    if (steps < avgSteps * 0.7) {
      alerts.push({
        type: 'low',
        emoji: '📉',
        title: 'Activity Drop Detected',
        message: `Your steps today (${steps}) are ${Math.round((1 - steps / avgSteps) * 100)}% lower than your average.`,
        action: 'Increase activity',
      });
    }
  }

  // Alert 5: Sleep quality warning
  if (userData.sleepHours && userData.sleepHours < 6) {
    alerts.push({
      type: 'moderate',
      emoji: '😴',
      title: 'Poor Sleep Quality',
      message: `Only ${userData.sleepHours} hours slept. Poor sleep affects metabolism and focus.`,
      action: 'Prioritize rest',
    });
  }

  return alerts;
};

/**
 * Analyze habits and generate observations
 */
export const analyzeHabitPatterns = (historicalData) => {
  if (!historicalData || historicalData.length === 0) {
    return {
      observations: [],
      strengths: [],
      areasForImprovement: [],
    };
  }

  const observations = [];
  const strengths = [];
  const areasForImprovement = [];

  // Analyze step patterns
  const avgSteps = historicalData.reduce((sum, d) => sum + d.steps, 0) / historicalData.length;
  const maxSteps = Math.max(...historicalData.map(d => d.steps));
  const minSteps = Math.min(...historicalData.map(d => d.steps));

  observations.push(`📊 Your average daily steps: ${Math.round(avgSteps)}`);

  if (avgSteps >= 8000) {
    strengths.push('🎯 Consistently active - you maintain excellent physical activity levels');
  } else if (avgSteps < 5000) {
    areasForImprovement.push('👟 Consider increasing daily movement - aim for 7,000+ steps minimum');
  }

  // Analyze hydration patterns
  const avgWater = historicalData.reduce((sum, d) => sum + d.water, 0) / historicalData.length;
  if (avgWater >= 7) {
    strengths.push('💧 Hydration hero - you consistently meet your water intake goals');
  } else if (avgWater < 4) {
    areasForImprovement.push('💧 Prioritize hydration - you\'re consistently under-drinking water');
  }

  // Analyze calorie patterns
  const avgCalories = historicalData.reduce((sum, d) => sum + d.calories, 0) / historicalData.length;
  const consistency = calculateConsistency(historicalData.map(d => d.calories));

  if (consistency > 0.8) {
    strengths.push('🍎 Consistent eating patterns - great discipline with calorie intake');
    observations.push(`📈 Calorie intake is consistent around ${Math.round(avgCalories)} calories`);
  } else {
    areasForImprovement.push('🍎 Reduce calorie variability - aim for consistent daily intake');
  }

  // Day-of-week patterns
  const weekdayPattern = detectWeekdayPatterns(historicalData);
  if (weekdayPattern) {
    observations.push(`📅 Pattern detected: ${weekdayPattern}`);
  }

  return {
    observations,
    strengths,
    areasForImprovement,
  };
};

/**
 * Generate personalized wellness recommendations
 */
export const generateWellnessRecommendations = (userData, streakData, moodData) => {
  const recommendations = [];

  // Based on mood
  if (moodData?.mood === 'stressed') {
    recommendations.push({
      category: 'Mental Wellness',
      emoji: '🧘',
      title: 'Stress Relief',
      suggestion: 'Try a 10-minute meditation session or deep breathing exercise',
    });
  }

  // Based on sleep
  if (userData.sleepHours && userData.sleepHours < 7) {
    recommendations.push({
      category: 'Sleep Quality',
      emoji: '😴',
      title: 'Better Sleep',
      suggestion: 'Aim for 7-8 hours. Try going to bed 30 min earlier tonight.',
    });
  }

  // Based on activity
  if (userData.steps < 5000) {
    recommendations.push({
      category: 'Physical Activity',
      emoji: '🚶',
      title: 'Increase Movement',
      suggestion: 'Take a 20-minute walk after lunch to improve steps and digestion',
    });
  }

  // Based on hydration
  if (userData.waterIntake < 6) {
    recommendations.push({
      category: 'Hydration',
      emoji: '💧',
      title: 'Drink More Water',
      suggestion: 'Set phone reminders to drink water every 2 hours',
    });
  }

  // Based on streaks
  if (streakData.currentStreak > 0) {
    recommendations.push({
      category: 'Motivation',
      emoji: '🔥',
      title: 'Maintain Streak',
      suggestion: `You're on a ${streakData.currentStreak}-day streak! Keep the momentum going.`,
    });
  }

  return recommendations.slice(0, 4);
};

// Helper functions
const getTimeBasedGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning! ☀️';
  if (hour < 17) return 'Good Afternoon! 🌤️';
  return 'Good Evening! 🌙';
};

const getTopPriority = (stepsPercentage, waterPercentage, caloriePercentage) => {
  if (waterPercentage < 50) return '💧 Increase water intake';
  if (stepsPercentage < 50) return '🚶 Increase physical activity';
  if (caloriePercentage < 70) return '🍎 Ensure adequate nutrition';
  return '✨ You\'re doing great! Maintain your current pace.';
};

const getMotivationalMessage = (streakData, moodData) => {
  const messages = [
    'You\'re making progress towards your health goals! 💪',
    'Every healthy choice counts. Keep it up! 🎯',
    'Your wellness journey is inspiring! 🌟',
    'Small steps lead to big changes. Keep going! 🚀',
    'Take care of your body, it\'s the only one you\'ve got! 🏥',
  ];
  return messages[Math.floor(Math.random() * messages.length)];
};

const isTimeAfternoon = () => new Date().getHours() >= 12 && new Date().getHours() < 17;

const calculateConsistency = (values) => {
  if (values.length === 0) return 0;
  const avg = values.reduce((sum, v) => sum + v, 0) / values.length;
  const variance = values.reduce((sum, v) => sum + Math.pow(v - avg, 2), 0) / values.length;
  const stdDev = Math.sqrt(variance);
  return 1 - Math.min(stdDev / avg, 1); // Higher is more consistent
};

const detectWeekdayPatterns = (data) => {
  if (data.length < 7) return null;

  const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const dayData = {};

  data.forEach((entry, idx) => {
    const day = weekdays[idx % 7];
    if (!dayData[day]) dayData[day] = [];
    dayData[day].push(entry.steps);
  });

  const avgByDay = {};
  Object.entries(dayData).forEach(([day, steps]) => {
    avgByDay[day] = steps.reduce((sum, s) => sum + s, 0) / steps.length;
  });

  const maxDay = Object.entries(avgByDay).reduce((max, [day, avg]) =>
    avg > max.avg ? { day, avg } : max
  ).day;
  const minDay = Object.entries(avgByDay).reduce((min, [day, avg]) =>
    avg < min.avg ? { day, avg } : min
  ).day;

  if (maxDay !== minDay) {
    return `You're most active on ${maxDay}s and less active on ${minDay}s`;
  }
  return null;
};

/**
 * Generate comprehensive mental health insights
 * @param {Array} moodData - Array of mood entries { mood, level }
 * @param {Array} sleepData - Array of sleep entries { hours, quality }
 * @param {Object} activityData - Activity data { steps, exerciseMinutes, activeMinutes }
 * @returns {Object} - Contains insights, summary, and analysis
 */
export const generateMentalHealthInsights = (moodData, sleepData, activityData) => {
  const insights = [];
  const summary = generateWeeklyEmotionalSummary(moodData, sleepData);

  // Analyze mood trends
  if (moodData.length >= 3) {
    const recent = moodData.slice(-3);
    const avgRecentLevel = recent.reduce((sum, m) => sum + m.level, 0) / recent.length;

    if (avgRecentLevel < 5) {
      insights.push({
        emoji: '📉',
        title: 'Declining Mood Trend',
        description: 'Your mood has been lower than usual. Consider checking in with yourself.',
      });
    } else if (avgRecentLevel > 7) {
      insights.push({
        emoji: '📈',
        title: 'Positive Mood Trend',
        description: 'Your mood has been improving! Keep up the good momentum.',
      });
    }
  }

  // Mood-Sleep Correlation
  const stressedDays = moodData.filter(m => m.mood === 'stressed').length;
  const poorSleepDays = sleepData.filter(s => s.quality === 'poor' || s.hours < 6).length;

  if (stressedDays > poorSleepDays && poorSleepDays > 0) {
    insights.push({
      emoji: '😴',
      title: 'Sleep-Mood Connection',
      description: `When you sleep poorly (${poorSleepDays}+ nights), stress levels tend to increase. Prioritize sleep.`,
    });
  }

  // Activity Impact
  if (activityData.steps < 3000) {
    insights.push({
      emoji: '🚶',
      title: 'Low Activity Days',
      description: 'Low physical activity often correlates with lower mood. Try a short walk today.',
    });
  }

  // Stress day identification
  const consecutiveStressedDays = getConsecutiveStressedDays(moodData);
  if (consecutiveStressedDays >= 3) {
    insights.push({
      emoji: '⚠️',
      title: 'Extended Stress Period',
      description: `You've reported feeling stressed for ${consecutiveStressedDays} consecutive days. Consider reaching out for support.`,
    });
  }

  return {
    insights,
    summary,
  };
};

/**
 * Detect stress and burnout indicators
 */
export const detectStressBurnout = (moodData, sleepData) => {
  const recentMood = moodData.slice(-7);
  const recentSleep = sleepData.slice(-7);

  const stressedCount = recentMood.filter(m => m.mood === 'stressed').length;
  const lowMoodCount = recentMood.filter(m => m.level < 5).length;
  const poorSleepCount = recentSleep.filter(s => s.hours < 6).length;

  let stressLevel = 'low';
  let detected = false;
  let message = '';
  const factors = [];

  if (stressedCount >= 3) {
    stressLevel = 'high';
    detected = true;
    factors.push('Frequent stress');
  }

  if (lowMoodCount >= 3) {
    stressLevel = stressLevel === 'high' ? 'high' : 'moderate';
    detected = true;
    factors.push('Low mood');
  }

  if (poorSleepCount >= 3) {
    stressLevel = stressLevel === 'high' ? 'high' : 'moderate';
    detected = true;
    factors.push('Poor sleep');
  }

  if (stressLevel === 'high') {
    message =
      'You may be experiencing burnout. Consider taking breaks, practicing self-care, or speaking with someone.';
  } else if (stressLevel === 'moderate') {
    message = 'Moderate stress levels detected. Try relaxation techniques and ensure adequate rest.';
  } else {
    message = 'Your stress levels appear healthy. Keep maintaining your wellness routine!';
    detected = false;
  }

  return {
    stressLevel,
    detected,
    message,
    factors,
  };
};

/**
 * Generate personalized coping suggestions
 */
export const generateCopingSuggestions = (currentMood, stressLevel) => {
  const suggestions = [];

  const copingSuggestionsList = {
    breathing: {
      emoji: '💨',
      title: 'Breathing Exercise',
      suggestion: 'Try box breathing: Inhale for 4, hold for 4, exhale for 4, hold for 4. Repeat 5 times.',
      duration: '5 minutes',
    },
    walk: {
      emoji: '🚶',
      title: 'Take a Walk',
      suggestion: 'A 10-15 minute walk can significantly reduce stress and improve mood.',
      duration: '15 minutes',
    },
    meditate: {
      emoji: '🧘',
      title: 'Mindfulness Meditation',
      suggestion: 'Try a guided meditation. Apps like Calm, Headspace, or Insight Timer have free sessions.',
      duration: '10 minutes',
    },
    hydrate: {
      emoji: '💧',
      title: 'Stay Hydrated',
      suggestion: 'Dehydration can worsen mood and stress. Drink a glass of water now.',
      duration: '1 minute',
    },
    break: {
      emoji: '⏸️',
      title: 'Digital Detox Break',
      suggestion: 'Step away from screens for 5 minutes. Look outside or close your eyes.',
      duration: '5 minutes',
    },
    journal: {
      emoji: '📝',
      title: 'Write It Out',
      suggestion: 'Spend 5 minutes journaling your thoughts. Getting them out of your head helps.',
      duration: '5 minutes',
    },
    music: {
      emoji: '🎵',
      title: 'Listen to Music',
      suggestion: 'Play your favorite uplifting songs. Music can shift your emotional state quickly.',
      duration: '10 minutes',
    },
    connect: {
      emoji: '👥',
      title: 'Reach Out',
      suggestion: 'Call a friend, colleague, or family member. Social connection is powerful.',
      duration: '10 minutes',
    },
  };

  // Always include breathing exercise
  suggestions.push(copingSuggestionsList.breathing);

  if (currentMood === 'stressed' || stressLevel === 'high') {
    suggestions.push(copingSuggestionsList.walk);
    suggestions.push(copingSuggestionsList.meditate);
  } else if (currentMood === 'sad') {
    suggestions.push(copingSuggestionsList.music);
    suggestions.push(copingSuggestionsList.connect);
  } else if (currentMood === 'neutral') {
    suggestions.push(copingSuggestionsList.hydrate);
    suggestions.push(copingSuggestionsList.break);
  }

  // Add journaling as a general option
  if (!suggestions.find(s => s.emoji === '📝')) {
    suggestions.push(copingSuggestionsList.journal);
  }

  return suggestions.slice(0, 5);
};

/**
 * Calculate mental health score (0-100)
 */
export const calculateMentalHealthScore = (moodData, sleepData) => {
  let score = 50;

  // Mood component (0-40 points)
  const avgMood = moodData.reduce((sum, m) => sum + m.level, 0) / moodData.length;
  const moodScore = (avgMood / 10) * 40;
  score += moodScore;

  // Sleep component (0-30 points)
  const avgSleep = sleepData.reduce((sum, s) => sum + s.hours, 0) / sleepData.length;
  let sleepScore = 0;
  if (avgSleep >= 7 && avgSleep <= 9) {
    sleepScore = 30;
  } else if (avgSleep >= 6 && avgSleep < 7) {
    sleepScore = 20;
  } else if (avgSleep >= 5 && avgSleep < 6) {
    sleepScore = 10;
  }
  score += sleepScore;

  // Sleep quality component (0-30 points)
  const excellentDays = sleepData.filter(s => s.quality === 'excellent').length;
  const goodDays = sleepData.filter(s => s.quality === 'good').length;
  const qualityScore = (excellentDays * 3 + goodDays * 2) * 2;
  score += Math.min(qualityScore, 30);

  // Stress penalty component
  const stressedDays = moodData.filter(m => m.mood === 'stressed').length;
  const sadDays = moodData.filter(m => m.mood === 'sad').length;
  score -= stressedDays * 3 + sadDays * 2;

  // Consistency bonus
  const consistentGoodMood = moodData.slice(-3).every(m => m.level >= 7) ? 10 : 0;
  score += consistentGoodMood;

  score = Math.max(0, Math.min(100, score));

  let explanation = '';
  if (score >= 80) {
    explanation = 'Excellent mental wellness! Keep maintaining your healthy habits.';
  } else if (score >= 60) {
    explanation = 'Good mental health. Small improvements in sleep or stress management could help.';
  } else if (score >= 40) {
    explanation = 'Moderate mental wellness. Consider focusing on sleep and stress reduction.';
  } else {
    explanation = 'Mental wellness needs attention. Reach out to support resources if needed.';
  }

  return {
    score: Math.round(score),
    explanation,
  };
};

/**
 * Analyze journal entry for emotions and insights
 */
export const analyzeJournalEntry = (text) => {
  const lowerText = text.toLowerCase();

  // Emotion detection
  let emotion = 'neutral';
  let stress = 'moderate';

  const happyWords = ['great', 'wonderful', 'awesome', 'fantastic', 'love', 'happy', 'excited', 'proud', 'accomplished'];
  const stressedWords = ['stressed', 'anxious', 'worried', 'overwhelmed', 'frustrated', 'angry', 'irritated'];
  const sadWords = ['sad', 'down', 'depressed', 'upset', 'miserable', 'hurt', 'lonely'];
  const calmWords = ['calm', 'peaceful', 'relaxed', 'content', 'serene', 'quiet'];

  let happyScore = 0,
    stressScore = 0,
    sadScore = 0,
    calmScore = 0;

  happyWords.forEach(word => {
    if (lowerText.includes(word)) happyScore++;
  });
  stressedWords.forEach(word => {
    if (lowerText.includes(word)) stressScore++;
  });
  sadWords.forEach(word => {
    if (lowerText.includes(word)) sadScore++;
  });
  calmWords.forEach(word => {
    if (lowerText.includes(word)) calmScore++;
  });

  if (happyScore > stressScore && happyScore > sadScore) {
    emotion = 'happy';
    stress = 'low';
  } else if (stressScore > happyScore && stressScore > sadScore) {
    emotion = 'stressed';
    stress = 'high';
  } else if (sadScore > happyScore && sadScore > stressScore) {
    emotion = 'sad';
    stress = 'moderate';
  } else if (calmScore > happyScore) {
    emotion = 'calm';
    stress = 'low';
  }

  // Generate summary
  const wordCount = text.split(/\s+/).length;
  const summary = generateJournalSummary(emotion, text, wordCount);

  // Generate suggestion
  const suggestion = generateJournalSuggestion(emotion, stress);

  return {
    emotion,
    stress,
    summary,
    suggestion,
  };
};

/**
 * Generate weekly emotional summary
 */
const generateWeeklyEmotionalSummary = (moodData, sleepData) => {
  const avgMood = (moodData.reduce((sum, m) => sum + m.level, 0) / moodData.length).toFixed(1);
  const avgSleep = (sleepData.reduce((sum, s) => sum + s.hours, 0) / sleepData.length).toFixed(1);

  const positiveCount = moodData.filter(m => m.level >= 7).length;
  const stressedCount = moodData.filter(m => m.mood === 'stressed').length;
  const excellentSleep = sleepData.filter(s => s.quality === 'excellent').length;

  let summary = `This week, you reported an average mood level of ${avgMood}/10 with ${positiveCount} positive days. `;

  if (stressedCount > 0) {
    summary += `You experienced ${stressedCount} day${stressedCount > 1 ? 's' : ''} of elevated stress. `;
  } else {
    summary += `You maintained stable emotional well-being throughout the week. `;
  }

  summary += `Your sleep averaged ${avgSleep} hours with ${excellentSleep} excellent quality nights. `;

  if (avgMood >= 7 && excellentSleep >= 3) {
    summary += 'Your consistent sleep schedule appears to be supporting your mental wellness. Keep it up! ✨';
  } else if (stressedCount >= 3) {
    summary +=
      'Consider prioritizing stress management techniques like meditation or exercise to improve emotional resilience. 💪';
  } else {
    summary += 'Focus on maintaining your current wellness routine for sustainable mental health. 🌿';
  }

  return summary;
};

/**
 * Get consecutive stressed days
 */
const getConsecutiveStressedDays = (moodData) => {
  let maxConsecutive = 0;
  let currentConsecutive = 0;

  moodData.forEach(entry => {
    if (entry.mood === 'stressed') {
      currentConsecutive++;
      maxConsecutive = Math.max(maxConsecutive, currentConsecutive);
    } else {
      currentConsecutive = 0;
    }
  });

  return maxConsecutive;
};

/**
 * Generate journal summary based on emotion
 */
const generateJournalSummary = (emotion, text, wordCount) => {
  const summaries = {
    happy: '🌟 You had a positive day with accomplishments and joy.',
    stressed: '⚡ You experienced stress and challenging moments today.',
    sad: '💙 You are processing some difficult emotions.',
    calm: '😌 You felt peaceful and content throughout the day.',
    neutral: '😐 A balanced day with mixed experiences.',
  };

  return summaries[emotion] || summaries.neutral;
};

/**
 * Generate journal suggestion based on emotion
 */
const generateJournalSuggestion = (emotion, stress) => {
  const suggestions = {
    happy:
      "Keep riding this positive momentum! Share your joy with others and reflect on what made today special.",
    stressed:
      'Try a grounding technique: name 5 things you see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste.',
    sad: "It is okay to feel down. Consider reaching out to someone you trust or engaging in a comforting activity.",
    calm:
      "Wonderful! Savor this peaceful feeling and notice what contributed to it so you can recreate it tomorrow.",
    neutral:
      'While today was balanced, look for small ways to increase positive experiences tomorrow.',
  };

  return suggestions[emotion] || suggestions.neutral;
};

/**
 * Generate company-wide wellness summary and AI insights
 * @param {Object} data - Aggregated company data
 * @returns {Object} - Contains summary and suggestions for executives
 */
export const generateCompanySummary = (data) => {
  const { campaigns, moodData, activityData, leaderboardData, kpis } = data;

  // Analyze campaign performance
  const avgCampaignParticipation = campaigns.length > 0
    ? Math.round(
        campaigns.reduce((sum, c) => sum + (c.userParticipants / c.totalParticipants), 0) / campaigns.length * 100
      )
    : 0;

  // Analyze mood trends
  const happyCount = moodData.filter(m => m.mood === 'happy').length;
  const stressedCount = moodData.filter(m => m.mood === 'stressed').length;
  const avgMoodLevel = Math.round(moodData.reduce((sum, m) => sum + m.level, 0) / moodData.length);

  // Generate narrative summary
  let summary = '';

  if (kpis.activePercent >= 90 && avgCampaignParticipation >= 70) {
    summary = `🎉 Excellent employee wellness engagement! With ${kpis.activePercent}% active employees and ${avgCampaignParticipation}% campaign participation, your team is thriving. `;
  } else if (kpis.activePercent >= 75 && avgCampaignParticipation >= 50) {
    summary = `📈 Good momentum in employee wellness. ${kpis.activePercent}% of employees are active with ${avgCampaignParticipation}% participating in campaigns. `;
  } else {
    summary = `⚡ Employee wellness needs attention. Current engagement is at ${kpis.activePercent}% active employees with ${avgCampaignParticipation}% campaign participation. `;
  }

  // Add mood analysis
  if (avgMoodLevel >= 7) {
    summary += `Mood trends are positive with ${happyCount} happy entries detected. `;
  } else if (stressedCount >= 2) {
    summary += `Moderate stress levels detected (${stressedCount} stressed entries). Consider wellness initiatives. `;
  } else {
    summary += `Mood levels are stable overall. `;
  }

  // Add activity insights
  if (activityData.avgSteps >= 7000) {
    summary += `Activity levels are strong at ${activityData.avgSteps} avg steps daily. Keep up the momentum!`;
  } else if (activityData.avgSteps >= 5000) {
    summary += `Activity is moderate. Encourage more movement with step challenges.`;
  } else {
    summary += `Activity levels could be improved. Launch more movement-focused campaigns.`;
  }

  // Generate AI suggestions
  const suggestions = generateWellnessSuggestions(data, kpis);

  return {
    summary,
    suggestions,
  };
};

/**
 * Generate wellness recommendations based on company data
 */
const generateWellnessSuggestions = (data, kpis) => {
  const { campaigns, moodData, activityData, leaderboardData } = data;
  const suggestions = [];

  // Suggestion 1: Engagement
  if (kpis.campaignParticipation < 60) {
    suggestions.push({
      icon: '🎯',
      text: 'Increase campaign awareness: Launch targeted communications to boost participation from current 45% to 60%+.',
    });
  } else {
    suggestions.push({
      icon: '🚀',
      text: 'Sustain momentum: Your campaigns are performing well. Consider adding new challenge types to maintain engagement.',
    });
  }

  // Suggestion 2: Mental Health
  const stressedCount = moodData.filter(m => m.mood === 'stressed').length;
  if (stressedCount >= 2) {
    suggestions.push({
      icon: '🧠',
      text: 'Prioritize mental health: Introduce meditation, counseling resources, or stress-reduction workshops.',
    });
  } else {
    suggestions.push({
      icon: '😊',
      text: 'Mental wellness is stable. Continue supporting emotional well-being through wellness programs.',
    });
  }

  // Suggestion 3: Activity
  if (activityData.avgSteps < 6000) {
    suggestions.push({
      icon: '🏃',
      text: 'Boost activity levels: Create desk exercise challenges, walking groups, or fitness competitions.',
    });
  } else {
    suggestions.push({
      icon: '💪',
      text: 'Activity is great! Celebrate top performers and encourage skill-building through fitness workshops.',
    });
  }

  // Suggestion 4: Sleep
  if (activityData.avgSleepHours < 7) {
    suggestions.push({
      icon: '😴',
      text: 'Encourage rest: Promote sleep hygiene with wellness tips and flexible work schedules.',
    });
  } else {
    suggestions.push({
      icon: '✨',
      text: 'Sleep quality is good. Market this as part of your wellness success story.',
    });
  }

  // Suggestion 5: Recognition
  if (leaderboardData.length > 0) {
    suggestions.push({
      icon: '🏆',
      text: `Recognize achievements: Celebrate top performers like ${leaderboardData[0].name} with awards and incentives.`,
    });
  } else {
    suggestions.push({
      icon: '👥',
      text: 'Build community: Create leaderboards and recognition programs to foster friendly competition.',
    });
  }

  return suggestions;
};
