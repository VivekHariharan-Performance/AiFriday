# 🎯 Employee Wellness Platform - Integration Guide

Your Nutrition & Health dashboard now includes an **Employee Wellness Platform** with Campaigns and Gamification features!

---

## 📋 What's New

### 1. **Campaigns Section**
- **Display Active Campaigns**: Browse wellness challenges in card format
- **Campaign Types**: Running/Steps, Hydration, Healthy Eating, Fitness Games, Meditation
- **Progress Tracking**: Visual progress bars show your performance
- **Join Campaigns**: One-click enrollment with instant tracking

### 2. **Gamification System**
- **Points System**: Earn points for completing daily goals
- **Badge System**: Unlock achievements like "Step Master" and "Hydration Hero"
- **Leaderboard**: Compete with colleagues on global and campaign-specific leaderboards
- **Rank System**: Progress from Bronze Newbie to Legend Status
- **Daily Streaks**: Build consistency with streak tracking

### 3. **Campaign Features**
- **Campaign Detail View**: Click any campaign to see:
  - Your progress with milestone tracking
  - Campaign leaderboard with top 5 performers
  - Reward structure and badges
  - Tips for success
- **Real-time Leaderboards**: See how you rank vs colleagues
- **Personalized Recommendations**: Join campaigns matching your activity level

---

## 📁 New Files Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── campaigns/
│   │   │   ├── Campaigns.jsx              # Main campaigns page
│   │   │   ├── CampaignCard.jsx          # Campaign card component
│   │   │   ├── CampaignDetail.jsx        # Campaign detail modal
│   │   │   ├── Leaderboard.jsx           # Leaderboard component
│   │   │   └── GamificationProfile.jsx   # User profile with badges
│   │   ├── Dashboard.jsx                  # Updated with campaign suggestions
│   │   └── AIInsights.jsx                 # Existing AI insights
│   ├── data/
│   │   └── mockCampaigns.js              # Campaign & leaderboard data
│   ├── services/
│   │   ├── gamificationService.js        # Points, badges, ranks logic
│   │   └── aiService.js                  # Updated with campaign suggestions
│   └── App.jsx                            # Updated with sidebar navigation
```

---

## 🚀 Key Components

### Campaigns.jsx
**Main page displaying:**
- Campaign grid with filters (All, Active, Joined, Available)
- Campaign type filters
- Global leaderboard in sidebar
- User stats dashboard
- Profile modal access

**Features:**
- Real-time filter updates
- Campaign detail modal on click
- Join/leave campaign toggle
- Responsive grid layout

```jsx
<Campaigns />
```

### CampaignCard.jsx
**Individual campaign card showing:**
- Campaign icon and title
- Difficulty badge and status
- Duration information
- Participation count
- Progress bar (if joined)
- Reward badges
- Join button

```jsx
<CampaignCard
  campaign={campaign}
  isJoined={joinedCampaigns.has(campaign.id)}
  onJoin={handleJoinCampaign}
  onClick={() => setSelectedCampaign(campaign)}
/>
```

### CampaignDetail.jsx
**Modal showing campaign details with tabs:**
- **Overview Tab**: Your progress, milestones, tips
- **Leaderboard Tab**: Top 5 performers with user position
- **Rewards Tab**: Available badges and points

```jsx
<CampaignDetail
  campaign={selectedCampaign}
  onBack={() => setSelectedCampaign(null)}
/>
```

### Leaderboard.jsx
**Displays top performers:**
- Medal system for top 3 (🥇🥈🥉)
- User avatars and activity status
- Points/progress with percentage
- Your rank if not in top 5
- Points gap to top 3

```jsx
<Leaderboard
  leaderboardData={leaderboardData}
  campaignTitle="10K Steps Challenge"
  userPosition={userStats}
/>
```

### GamificationProfile.jsx
**User profile with:**
- Current rank with progress
- Total points counter
- Earned badges grid
- Campaign participation stats
- Day streak display

```jsx
<GamificationProfile userStats={currentUserProfile} />
```

---

## 🎮 Gamification System

### Points Structure
```javascript
CAMPAIGN_JOIN: 50 points
DAILY_GOAL_COMPLETE: 100 points
WEEK_ACHIEVEMENT: 200 points
TOP_3_LEADERBOARD: 150 points
BADGE_EARNED: 300 points
CHALLENGE_COMPLETE: 250 points
```

### Rank Progression
```
🥉 Bronze Newbie:       0 - 500 points
🥈 Silver Enthusiast:   501 - 1,500 points
🥈⭐ Silver Elite:      1,501 - 3,000 points
🥇 Gold Master:         3,001 - 5,000 points
💎 Platinum Champion:   5,001 - 10,000 points
👑 Legend Status:       10,001+ points
```

### Badge System
- **Step Master**: Complete 50 days of 10K steps
- **Hydration Hero**: Drink 8 glasses for 30 days
- **Consistency King**: Join 3 campaigns at 80%+ completion
- **Top Performer**: Rank in top 10 leaderboard
- **Wellness Warrior**: Complete all 5 campaigns
- **Community Champion**: Invite 5 colleagues

---

## 🎯 Campaign Types & Definitions

| Type | Icon | Goal | Duration | Difficulty |
|------|------|------|----------|-----------|
| Steps Challenge | 🏃 | 10,000 steps daily | 1 month | Medium |
| Hydration Challenge | 💧 | 8 glasses of water | 1 month | Easy |
| Healthy Eating | 🥗 | 5 servings of fruits/veg | 1 month | Medium |
| Fitness Games | 🎮 | 30 activity minutes | 2 months | Hard |
| Meditation & Wellness | 🧘 | 20 minutes daily | 1 month | Easy |

---

## 🔄 Integration with Dashboard

### Campaign Suggestions on Dashboard
Campaigns automatically suggests relevant challenges based on your current activity:

```jsx
// In Dashboard.jsx
<CampaignSuggestionsSection dashboardData={dashboardData} />
```

**Example suggestions:**
- "You're very active today! Join the 10K Steps Challenge"
- "Great hydration! Join the Hydration Challenge"
- "Your nutrition is on track! Join the Healthy Eating Challenge"

### AI Integration
The AIInsights component can now reference campaigns:

```javascript
// generateCampaignSuggestions from aiService.js
generateCampaignSuggestions(userData, campaigns, currentUserProfile)
```

This creates smart suggestions like:
- "Join the hydration challenge" (based on water intake)
- "You're close to top 3 in running challenge" (based on leaderboard position)

---

## 📊 Mock Data Structure

### Campaign Object
```javascript
{
  id: 1,
  title: '10K Steps Challenge',
  description: 'Walk or run 10,000 steps daily',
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
    // ...
  ]
}
```

### User Profile Object
```javascript
{
  id: 101,
  name: 'You',
  avatar: '🧑‍💼',
  totalPoints: 1230,
  currentRank: 'Silver Elite',
  earnedBadges: [1, 2, 4],
  joinedCampaigns: [1, 2, 3, 4],
  totalChallengesCompleted: 12,
  streak: 15
}
```

### Leaderboard Entry
```javascript
{
  rank: 1,
  name: 'Sarah Chen',
  avatar: '👩‍💼',
  points: 4850,
  badges: 8,
  activity: 'Active'
}
```

---

## 🛠️ Service Functions

### gamificationService.js

**Calculate user rank:**
```javascript
const rank = getUserRank(1230); // Returns rank object
// { name: 'Silver Elite', icon: '🥈⭐', minPoints: 1501, ... }
```

**Calculate progress percentage:**
```javascript
const progress = calculateProgress(7342, 10000); // Returns 73.42
```

**Get achievement text:**
```javascript
const text = getAchievementText(73); // Returns "💪 Almost there!"
```

**Check available badges:**
```javascript
const badges = checkBadges(userStats); // Returns array of earned badges
```

**Get next milestone:**
```javascript
const next = getNextMilestone(campaign, 7342);
// { label: '75%', target: 7500, remaining: 158 }
```

---

## 🎨 UI Components & Styling

### Modern SaaS Design
- **Gradient backgrounds**: Blue, purple, and pink color schemes
- **Smooth animations**: Hover effects, transitions, shimmer effects
- **Responsive layout**: Mobile-first design adapts to all screens
- **Dark mode support**: Full dark theme support throughout
- **Accessibility**: High contrast, readable fonts, keyboard navigation

### Color Palette
```
Primary: #3b82f6 (Blue)
Secondary: #8b5cf6 (Purple)
Success: #10b981 (Green)
Warning: #f59e0b (Orange)
Danger: #ef4444 (Red)
```

### Interactive Elements
- **Cards**: Hover lift effect with shadow increase
- **Buttons**: Gradient backgrounds with hover state changes
- **Progress bars**: Smooth animations on value changes
- **Leaderboard**: Medal system for top 3 performers
- **Badges**: Colorful gradient badges with descriptions

---

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

### Layout
- Sidebar navigation on desktop (fixed 256px width)
- Main content takes remaining space
- Grid layouts adapt: 1 col → 2 col → 3+ col

---

## 🔀 Navigation Flow

```
App (Sidebar Navigation)
├── Dashboard Page
│   ├── Summary Cards
│   ├── Meals Section
│   ├── Campaign Suggestions
│   └── AI Insights
│
└── Campaigns Page
    ├── Filter Section
    ├── Campaign Grid
    │   └── CampaignCard (Click to expand)
    │       └── CampaignDetail Modal
    │           ├── Overview Tab
    │           ├── Leaderboard Tab
    │           └── Rewards Tab
    └── Sidebar
        ├── Global Leaderboard
        └── Your Stats
```

---

## 💾 Data Source

All data currently uses **mockCampaigns.js**. To connect real data:

### Replace Mock Data
```javascript
// In Campaigns.jsx or App.jsx
import { campaigns } from '../data/mockCampaigns';

// Replace with API call:
const [campaigns, setCampaigns] = useState([]);

useEffect(() => {
  fetchCampaigns().then(setCampaigns);
}, []);
```

### API Endpoints Needed
```
GET /api/campaigns - List all campaigns
GET /api/campaigns/:id - Campaign details
GET /api/campaigns/:id/leaderboard - Campaign leaderboard
POST /api/campaigns/:id/join - Join a campaign
GET /api/leaderboard - Global leaderboard
GET /api/user/profile - User profile with badges
```

---

## 🔌 Future Enhancements

- [ ] Real backend API integration
- [ ] Real user data from database
- [ ] Social features (invite friends, comments)
- [ ] Mobile app version
- [ ] Push notifications for milestones
- [ ] Export progress reports
- [ ] Team challenges and group campaigns
- [ ] Integration with wearable devices
- [ ] Advanced analytics dashboard
- [ ] Reward redemption system

---

## ✅ Testing the Features

### 1. View Campaigns
1. Click "Campaigns & Wellness" in sidebar
2. See 5 featured campaigns
3. Apply filters (All, Active, Joined, Available)

### 2. Join a Campaign
1. Click any campaign card
2. Click "Join Campaign" button
3. See progress tracking activate

### 3. View Campaign Details
1. Click campaign card to open modal
2. Overview: See your progress and tips
3. Leaderboard: Check top performers
4. Rewards: View available badges

### 4. Check Profile
1. Click "My Stats" button (top right)
2. View your rank and badges
3. See campaign participation
4. Monitor day streak

### 5. Track Points
1. Earn points through daily goals
2. Watch rank progress
3. Unlock badges automatically
4. Compete on leaderboards

---

## 🐛 Troubleshooting

**Campaign data not loading?**
- Check mockCampaigns.js is imported correctly
- Verify campaigns have all required fields

**Leaderboard not updating?**
- Ensure leaderboardData is properly structured
- Check userPosition calculation logic

**Badges not displaying?**
- Verify badge IDs match userStats.earnedBadges
- Check badge criteria logic in gamificationService

**Styling issues?**
- Ensure Tailwind CSS is properly configured
- Check dark mode CSS classes
- Verify color utilities are available

---

## 📖 Additional Resources

- [Tailwind CSS Docs](https://tailwindcss.com)
- [React Hooks Guide](https://react.dev/reference/react)
- [Component Pattern Examples](../README.md)

---

**Version**: 1.0
**Last Updated**: March 18, 2024
**Status**: Ready for Development

Happy wellness campaigning! 🎉
