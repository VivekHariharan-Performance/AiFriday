# 🚀 NutriTrack - React + Tailwind CSS with AI-Powered Insights

## 📋 Overview

NutriTrack is now a modern React-based nutrition dashboard with **AI-powered health insights**. This enhanced version extends the existing dashboard with intelligent recommendations powered by OpenAI.

---

## ✨ New Features

### 1. **AI Insights Component** (`src/components/AIInsights.jsx`)
- **AI Summary**: Personalized paragraph summarizing daily/weekly health data
- **AI Suggestions**: 3-5 actionable recommendations based on user metrics
- **AI Observations**: Pattern-based insights highlighting trends and habits
- **Loading States**: Smooth loading skeletons while fetching data
- **Error Handling**: Graceful fallback messages

### 2. **AI Service** (`src/services/aiService.js`)
- `generateAIInsights(userData)` - Main function for generating insights
- **OpenAI Integration**: Uses GPT-3.5-turbo for dynamic insights
- **Mock Fallback**: Intelligent mock data when API key not available
- **Caching System**: Optional cache to avoid repeated API calls
- **Smart Prompting**: Constructs detailed prompts from user data

### 3. **Enhanced Dashboard** (`src/components/Dashboard.jsx`)
- All existing features preserved
- Integrated AIInsights component below charts
- Sample data structure ready for real data integration
- Responsive layout with Tailwind CSS
- Dark mode support

---

## 🏗️ Project Structure

```
frontend/
├── public/
│   └── index.html              # React mount point
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx       # Main dashboard (enhanced)
│   │   └── AIInsights.jsx      # NEW: AI insights component
│   ├── services/
│   │   └── aiService.js        # NEW: AI API service
│   ├── App.jsx                 # App root with theme support
│   ├── index.js                # React entry point
│   └── index.css               # Tailwind + custom styles
├── .env.example                # Environment variables template
├── tailwind.config.js          # Tailwind configuration
├── postcss.config.js           # PostCSS configuration
└── package.json                # Dependencies
```

---

## 🎨 Component Details

### AIInsights Component

**Props:**
```javascript
{
  dashboardData: {
    caloriesConsumed: number,
    caloriesGoal: number,
    caloriesRemaining: number,
    waterIntake: number,
    waterGoal: number,
    steps: number,
    stepsGoal: number,
    macros: { protein, carbs, fats },
    meals: Array,
    weeklyData: Array,
    currentWeight: number,
    goalWeight: number
  }
}
```

**Features:**
- ✅ Generate AI Insights button with loading state
- ✅ Three-section display (Summary, Suggestions, Observations)
- ✅ Loading skeletons while fetching
- ✅ Smooth fade-in animations
- ✅ Error handling with fallback messages
- ✅ Responsive grid layout
- ✅ Dark mode compatible

**Usage:**
```jsx
<AIInsights dashboardData={dashboardData} />
```

---

## 🔌 AI Service API

### `generateAIInsights(userData)`

**Parameters:**
```javascript
userData = {
  caloriesConsumed: 1450,
  caloriesGoal: 2000,
  waterIntake: 6,
  steps: 7342,
  macros: { protein: 85, carbs: 150, fats: 45 },
  meals: [...],
  currentWeight: 72.5
}
```

**Returns:**
```javascript
{
  suggestions: ["Suggestion 1", "Suggestion 2", ...],
  summary: "Long paragraph summary...",
  observations: ["Observation 1", "Observation 2", ...]
}
```

**Behavior:**
1. **With OpenAI API Key**: Uses GPT-3.5-turbo for dynamic insights
2. **Without API Key**: Falls back to intelligent mock data
3. **API Error**: Falls back to mock data automatically
4. **Caching**: Optional 15-minute cache to avoid repeated calls

---

## 🚦 Setup & Installation

### 1. **Install Dependencies**
```bash
cd frontend
npm install
```

### 2. **Configure Environment (Optional)**

Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

Add your OpenAI API key:
```
REACT_APP_OPENAI_API_KEY=sk-xxx...
```

Get API key at: https://platform.openai.com/api-keys

### 3. **Start Development Server**
```bash
npm start
```

This opens the dashboard at `http://localhost:3000`

### 4. **Build for Production**
```bash
npm run build
```

---

## 📝 Usage Examples

### Basic Implementation
```jsx
import Dashboard from './components/Dashboard';

function App() {
  return <Dashboard />;
}
```

### With Real Data
```jsx
// In Dashboard.jsx, replace sample data with real data
const [dashboardData] = useState({
  caloriesConsumed: fetchedData.calories,
  waterIntake: fetchedData.water,
  steps: fetchedData.steps,
  // ... more data
});
```

### Connecting to Backend
```jsx
useEffect(() => {
  fetchDashboardData().then(data => {
    setDashboardData(data);
  });
}, []);
```

---

## 🎯 Features Breakdown

### Summary Cards
- Calories Consumed
- Calories Remaining
- Water Intake
- Steps Tracker
- Smooth progress bars
- Color-coded metrics

### Charts Section
- Daily Calorie Intake Chart
- Macronutrient Breakdown
- (Placeholder - add Chart.js or Recharts)

### Meals Section
- Breakfast, Lunch, Dinner cards
- Items breakdown with calories
- Time stamps
- Total calories per meal

### AI Insights Section (NEW)
- Generate button with loading state
- AI Summary paragraph
- Personalized suggestions (up to 5)
- Pattern observations (up to 4)
- Smooth animations
- Error handling

---

## 🤖 AI Insights Logic

### When OpenAI API is Available

The service sends:
1. User's daily metrics (calories, macros, water, steps)
2. Meal breakdown with items
3. Custom system prompt for nutrition advice
4. Structured JSON response request

Example prompt response:
```json
{
  "summary": "Today you consumed 1450 calories (72% of goal)...",
  "suggestions": [
    "Increase water intake in afternoon",
    "Add protein to evening snack",
    "Great calorie balance today!"
  ],
  "observations": [
    "Your morning hydration supports energy",
    "Consistent meal timing pattern",
    "Protein intake below recommended"
  ]
}
```

### Mock Insights (Fallback)

Without API key, generates smart insights based on:
- Calorie percentage vs. goal
- Water intake vs. 8-glass recommendation
- Steps vs. 10,000 step goal
- Macronutrient balance
- Meal timing patterns

---

## 🎨 Styling & Theming

### Tailwind CSS Integration
- Pre-configured in `tailwind.config.js`
- Custom color extensions
- Dark mode support (class-based)
- Responsive utilities

### Dark Mode Toggle
```jsx
isDarkMode ? 'dark' : ''  // Applied to root div
```

### Custom Animations
```css
@keyframes fadeInUp {
  /* Smooth entrance animation */
}

@keyframes shimmer {
  /* Loading skeleton shimmer */
}
```

---

## 🔐 Security Considerations

### API Key Management
- ✅ Never commit `.env` files
- ✅ Store keys in environment variables
- ✅ Use `.env.example` as template
- ✅ Set up env vars in deployment platform

### Error Handling
- ✅ API errors don't break UI
- ✅ Fallback to mock insights
- ✅ User-friendly error messages
- ✅ Console errors logged

---

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 640px (single column)
- **Tablet**: 640px - 1024px (2 columns)
- **Desktop**: > 1024px (4 columns)

### Components
- Summary cards: 4-column grid → responsive
- Charts: 2-column grid → responsive
- Meals: 3 columns → responsive
- AI Insights: Full width → responsive

---

## ♿ Accessibility Features

- ✅ Semantic HTML
- ✅ ARIA labels
- ✅ Keyboard navigation
- ✅ Color contrast compliance
- ✅ Loading states for users
- ✅ Error messages

---

## 🐛 Troubleshooting

### OpenAI API Not Working
1. Check API key in `.env` file
2. Verify key has required permissions
3. Check API usage limits
4. Mock insights will be used as fallback

### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Port Already in Use
```bash
# Use different port
PORT=3001 npm start
```

---

## 📚 Technologies Used

- **React 18** - UI framework
- **Tailwind CSS** - Utility-first styling
- **Axios** - HTTP client
- **OpenAI API** - AI insights generation
- **React Scripts** - Build tool

---

## 🚀 Future Enhancements

- [ ] Connect to Flask backend API
- [ ] Add Chart.js visualizations
- [ ] User authentication
- [ ] Persistent data storage
- [ ] Export insights as PDF
- [ ] Meal photo recognition
- [ ] Fitness tracker integration
- [ ] Social sharing features
- [ ] Push notifications
- [ ] Advanced analytics

---

## 📞 Support & Issues

For issues or questions:
1. Check existing GitHub issues
2. Review troubleshooting section
3. Check environment setup
4. Enable debug logging

---

## 📄 License

This project is open source and available under MIT License.

---

**Ready to get started?** Run `npm start` and click "Generate Insights"! 🎉

*Built with React, Tailwind CSS, and AI-powered intelligence.*
