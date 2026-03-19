# AI Campaign Generator Documentation

## Overview

The AI Campaign Generator is a powerful feature that automatically creates trending, gamified wellness campaigns tailored to your company's specific needs. It uses OpenAI's API (with intelligent mock generation fallback) to generate 5 unique campaign ideas based on:

- **Company Type**: Industry context (IT, Healthcare, Finance, Startup, etc.)
- **Work Style**: Employee work environment (sedentary, remote, hybrid, on-site)
- **Employee Count**: Team size for scaling recommendations

## Features

### 🤖 AI-Powered Generation
- Uses OpenAI GPT-3.5 Turbo for intelligent campaign creation
- Graceful fallback to smart mock generation if API unavailable
- Context-aware campaigns matching your company's needs
- Modern wellness trends built-in

### 📊 Generation Parameters
```javascript
{
  companyType: 'IT company',        // Industry type
  workStyle: 'remote',               // Work arrangement
  employeeCount: 100                 // Team size
}
```

### ✨ Campaign Output
Each generated campaign includes:
- **Title**: Catchy, action-oriented campaign name
- **Description**: Detailed explanation of activities and engagement
- **Goal**: Specific, measurable objective
- **Duration**: 7-14 days (modern challenge format)
- **Difficulty**: Easy/Medium/Hard
- **Type**: Category (fitness, nutrition, wellness, social, movement)
- **Badge**: Fun emoji representation
- **Points**: Gamification rewards (100-300)
- **Features**: Leaderboard, social sharing, team engagement

## How to Use

### 1. Open Campaign Generator
```
Click the "🤖 Generate" button in the Campaigns page header
```

### 2. Configure Parameters
```javascript
{
  "Company Type": "IT company",         // Select from dropdown
  "Work Style": "remote",               // Choose work arrangement
  "Employee Count": 100                 // Enter team size
}
```

### 3. Generate Campaigns
Click "✨ Generate 5 Trending Campaigns" - AI processes and returns results

### 4. Review Generated Campaigns
Each campaign card displays:
- Campaign details (description, goal, duration)
- Difficulty level with color coding
- Points reward value
- Tags (type, leaderboard, social sharing)
- Checkbox for selection

### 5. Sort & Filter
Use the sort dropdown to organize by:
- **Points**: High-value campaigns first
- **Difficulty**: Easy to challenging progression
- **Duration**: Quick to extended campaigns
- **Alphabetical**: A-Z sorting

### 6. Select Campaigns
Check the boxes for campaigns to add to your platform

### 7. Add to Platform
Click "✓ Add Selected Campaigns" to integrate into Campaigns page

## Configuration

### OpenAI API Setup (Optional)

To enable AI-powered generation, add your OpenAI API key:

**File**: `.env` (in frontend folder)
```env
REACT_APP_OPENAI_API_KEY=sk-your-api-key-here
```

**Getting an API Key**:
1. Visit [OpenAI Platform](https://platform.openai.com)
2. Sign up/Login to your account
3. Go to API keys section
4. Create new secret key
5. Copy and add to .env file

**Note**: Without this key, the generator uses intelligent mock data (fully functional!)

### Company Types
```javascript
[
  'IT company',
  'Healthcare',
  'Finance',
  'Startup',
  'Manufacturing',
  'Retail',
  'Education',
  'Non-profit'
]
```

### Work Styles
```javascript
[
  'sedentary',    // Desk-based work
  'remote',       // Work from home
  'hybrid',       // Mix of office and remote
  'on-site'       // Always in office
]
```

## Campaign Examples

### IT Company - Sedentary Environment
```javascript
{
  "title": "💻 Desk Escape Sprint",
  "description": "Quick movement breaks every 2 hours - 5 min desk yoga, stretching, or walking",
  "goal": "50+ movement breaks completed",
  "duration": "7 days",
  "difficulty": "Easy",
  "points": 100,
  "type": "movement"
}
```

### Remote Company - Flexible Work
```javascript
{
  "title": "🏠 Home Gym Hero",
  "description": "Bodyweight exercises at home - 15 min daily workout, share progress pics on Slack",
  "goal": "10 workouts completed",
  "duration": "14 days",
  "difficulty": "Medium",
  "points": 200,
  "type": "fitness"
}
```

### Hybrid Office - Team Building
```javascript
{
  "title": "🏅 Office Olympics",
  "description": "Mini competitions during office days - push-ups, planks, coffee run races",
  "goal": "Participate in 5 events",
  "duration": "7 days",
  "difficulty": "Medium",
  "points": 250,
  "type": "team"
}
```

## Service Functions

### `generateTrendingCampaigns(params)`
Main function to generate campaigns
```javascript
import { generateTrendingCampaigns } from '../services/campaignGeneratorService';

const campaigns = await generateTrendingCampaigns({
  companyType: 'IT company',
  workStyle: 'remote',
  employeeCount: 100
});
```

**Returns**: Promise<Array> - Array of 5 campaign objects

### `filterCampaigns(campaigns, criteria)`
Filter campaigns by specific criteria
```javascript
const filtered = filterCampaigns(campaigns, {
  difficulty: 'Medium',
  type: 'fitness',
  minPoints: 150
});
```

### `sortCampaigns(campaigns, sortBy)`
Sort campaigns by different criteria
```javascript
const sorted = sortCampaigns(campaigns, 'difficulty');
// Options: 'points', 'difficulty', 'duration', 'alphabetical'
```

### `validateCampaign(campaign)`
Check if campaign has all required fields
```javascript
if (validateCampaign(newCampaign)) {
  // Campaign is valid
}
```

## Modern Wellness Trends (AI Focus)

### 1. **Gamification**
- Point systems for achievements
- Badge collection and leaderboards
- Rank progression (Bronze → Legend)
- Streak tracking for motivation

### 2. **Short Challenges**
- 7-14 day duration for quick wins
- Lower barrier to entry
- Achievable milestones
- Fresh variety weekly

### 3. **Social Engagement**
- Team leaderboards
- Social sharing features
- Group challenges vs. individual
- Community recognition

### 4. **Fun & Competition**
- Emoji-based visual identity
- Playful descriptions and names
- Competitive rankings
- Reward variety

### 5. **Inclusive Options**
- Multiple difficulty levels
- Various activity types
- Flexible participation
- No-barrier access

## Integration Points

### Campaigns Page
```javascript
// Generate button in header
<button onClick={() => setShowGenerator(true)}>
  🤖 Generate
</button>

// Modal integration
<CampaignGenerator
  isOpen={showGenerator}
  onClose={() => setShowGenerator(false)}
  onCampaignsGenerated={handleCampaignsGenerated}
/>
```

### Dashboard Integration
Could add AI campaign suggestions based on user metrics:
```javascript
const suggestions = generateCampaignSuggestions(
  userData,
  generatedCampaigns,
  userProfile
);
```

## Data Structure

### Generated Campaign Object
```javascript
{
  id: 'generated-1234567890-0',
  title: 'Campaign Name',
  description: 'Detailed description of activities',
  goal: 'Specific measurable goal',
  duration: '14 days',
  difficulty: 'Medium',
  type: 'fitness',
  badge: '💪',
  points: 150,
  teamSize: 100,
  social_sharing: true,
  leaderboard: true,
  status: 'active',
  participants: 25,
  totalParticipants: 100,
  progress: 45,
  rewards: [
    { name: 'Participant', points: 75 },
    { name: 'Finisher', points: 150 }
  ]
}
```

## Error Handling

### API Failures
If OpenAI API fails or key is missing:
1. System automatically falls back to mock generation
2. Campaigns still generate successfully
3. User experiences no disruption
4. Error logged to console for developers

### Validation
Generator validates all campaigns before display:
- Required fields present (title, description, goal, duration)
- Valid difficulty levels
- Positive point values
- Reasonable duration (7-28 days)

## Testing

### Mock Data Only (No API Key)
1. Open Campaign Generator
2. Select any parameters
3. Click "✨ Generate 5 Trending Campaigns"
4. View generated campaigns from mock templates

### With OpenAI API
1. Add `REACT_APP_OPENAI_API_KEY` to .env
2. Restart application (`npm start`)
3. Open generator and generate campaigns
4. Compare with mock generation - different, creative results!

## Advanced Usage

### Custom Campaign Types
Extend the service with custom templates:
```javascript
// Add to campaignGeneratorService.js
const customTemplates = {
  'construction': [
    { title: 'Safety First', ... },
    // your custom campaigns
  ]
};
```

### Backend Integration
Connect to real API for persistence:
```javascript
// Replace mock generation with API call
const response = await fetch('/api/campaigns/generate', {
  method: 'POST',
  body: JSON.stringify({
    companyType,
    workStyle,
    employeeCount
  })
});
```

### Analytics
Track which campaigns are most popular:
```javascript
// Add to generated campaign selection
trackCampaignGenerated({
  companyType,
  workStyle,
  campaignTitle,
  userAdded: !!selected
});
```

## Troubleshooting

### Issue: Campaigns not generating
**Solution**: 
- Check browser console for errors
- Verify mock data templates are loaded
- Try refreshing page

### Issue: API calls failing
**Solution**:
- Verify API key is correct in .env
- Check OpenAI account has sufficient credits
- Try regenerating - fallback to mock should work

### Issue: Campaigns not appearing in main list
**Solution**:
- Verify you clicked "✓ Add Selected Campaigns"
- Check that campaigns were selected (checkboxes)
- Refresh Campaigns page to see update

### Issue: Sorting not working
**Solution**:
- Select sort option from dropdown
- Make sure you're sorting before adding campaigns
- Campaigns are sorted at generation time

## Best Practices

### 1. **Company Context**
Always select the correct company type for best-fit campaigns

### 2. **Work Style Accuracy**
Use accurate work style to match employee reality

### 3. **Start Small**
Generate and test with 1-2 campaigns initially

### 4. **Customize Further**
Edit campaign details after adding if needed

### 5. **Mix Difficulties**
Include Easy, Medium, and Hard for variety

### 6. **Regular Generation**
Generate new campaigns monthly for fresh engagement

## File Structure

```
src/
├── services/
│   └── campaignGeneratorService.js    # Core generation logic
├── components/
│   └── campaigns/
│       ├── CampaignGenerator.jsx      # UI component
│       ├── Campaigns.jsx              # Integrated page
│       └── ...other components
└── data/
    └── mockCampaigns.js               # Template data
```

## Performance Considerations

- **Debounced Sorting**: Reduces re-renders during sort changes
- **Lazy Loading**: Only loads campaigns when generator opens
- **Memoization**: Components prevent unnecessary re-renders
- **API Timeout**: 10 second timeout on OpenAI requests

## Future Enhancements

- 📊 Analytics dashboard for campaign performance
- 🔄 Campaign history and versions
- 🌐 Multi-language campaign generation
- 👥 Team-specific recommendations
- 📱 Mobile-optimized generation experience
- 🎨 Custom branding in campaigns
- 🔗 Slack/Teams integration for sharing

## Support & Resources

- **OpenAI API**: https://platform.openai.com/docs
- **Campaign Ideas**: https://www.wellable.com/blog/wellness-campaign-ideas/
- **Gamification**: https://www.gamification.org/

## License

This feature is part of the Nutrition & Health AI Wellness Platform.
