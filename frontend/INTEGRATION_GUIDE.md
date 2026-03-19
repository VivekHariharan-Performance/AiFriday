# 🔌 Integration Guide - AI Insights with Real Data

This guide shows how to integrate AI Insights with real data from your Flask backend.

---

## 🎯 Overview

The current setup uses **mock data** for demonstration. To connect with your Flask backend:

1. Fetch real data from `/api/nutrition` endpoint
2. Transform data to match `AIInsights` props format
3. Pass data to `AIInsights` component
4. AI service processes data through OpenAI or mock

---

## 📊 Data Flow

```
Flask Backend → API Response → Dashboard → AIInsights Component → AI Service → OpenAI API
                                                                                    ↓
                                                                              Insights Generated
```

---

## 🔄 Step-by-Step Integration

### Step 1: Create API Service

Create `src/services/apiService.js`:

```javascript
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000';

export const fetchDashboardData = async () => {
  try {
    const response = await axios.get(`${API_URL}/api/nutrition`);
    return response.data;
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    throw error;
  }
};

export const fetchWeeklyData = async () => {
  try {
    const response = await axios.get(`${API_URL}/api/weekly`);
    return response.data;
  } catch (error) {
    console.error('Error fetching weekly data:', error);
    throw error;
  }
};

export const fetchTips = async () => {
  try {
    const response = await axios.get(`${API_URL}/api/tips`);
    return response.data;
  } catch (error) {
    console.error('Error fetching tips:', error);
    throw error;
  }
};
```

### Step 2: Update Dashboard Component

Modify `src/components/Dashboard.jsx`:

```jsx
import React, { useState, useEffect } from 'react';
import AIInsights from './AIInsights';
import { fetchDashboardData, fetchWeeklyData } from '../services/apiService';

const Dashboard = ({ onToggleDarkMode, isDarkMode }) => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      
      // Fetch real data from backend
      const data = await fetchDashboardData();
      const weeklyData = await fetchWeeklyData();
      
      // Transform and merge data
      const transformedData = transformBackendData(data, weeklyData);
      setDashboardData(transformedData);
      
    } catch (err) {
      console.error('Failed to load dashboard data:', err);
      setError('Unable to load dashboard data');
      // Optionally use mock data on error
    } finally {
      setLoading(false);
    }
  };

  const transformBackendData = (data, weeklyData) => {
    return {
      caloriesConsumed: data.caloriesConsumed || 0,
      caloriesGoal: data.caloriesGoal || 2000,
      caloriesRemaining: (data.caloriesGoal || 2000) - (data.caloriesConsumed || 0),
      waterIntake: data.waterIntake || 0,
      waterGoal: 8,
      steps: data.steps || 0,
      stepsGoal: 10000,
      macros: {
        protein: data.protein || 0,
        carbs: data.carbohydrates || 0,
        fats: data.fats || 0,
      },
      meals: data.meals || [],
      weeklyData: weeklyData || [],
      currentWeight: data.currentWeight || 0,
      goalWeight: data.goalWeight || 0,
    };
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={loadDashboardData} />;
  }

  return (
    <div className={`${isDarkMode ? 'dark' : ''}`}>
      {/* ... existing JSX ... */}
      {dashboardData && (
        <AIInsights dashboardData={dashboardData} />
      )}
    </div>
  );
};

// Loading Spinner Component
const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin">
      <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full"></div>
    </div>
  </div>
);

// Error Message Component
const ErrorMessage = ({ message, onRetry }) => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="text-center">
      <p className="text-red-600 mb-4">{message}</p>
      <button
        onClick={onRetry}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        Retry
      </button>
    </div>
  </div>
);

export default Dashboard;
```

### Step 3: Configure Environment Variables

Update `.env`:

```env
REACT_APP_API_URL=http://localhost:3000
REACT_APP_OPENAI_API_KEY=sk-xxx...
```

### Step 4: Update Backend Configuration

In `backend/src/app.py`, ensure CORS is enabled:

```python
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable cross-origin requests

@app.route('/api/nutrition', methods=['GET'])
def get_nutrition():
    # Your existing implementation
    return jsonify({
        'caloriesConsumed': 1450,
        'caloriesGoal': 2000,
        'waterIntake': 6,
        'protein': 85,
        'carbohydrates': 150,
        'fats': 45,
        'steps': 7342,
        'meals': [...],
        'currentWeight': 72.5,
        'goalWeight': 70,
    })
```

### Step 5: Handle Real-Time Updates

```jsx
// Auto-refresh data every 30 minutes
useEffect(() => {
  const interval = setInterval(loadDashboardData, 30 * 60 * 1000);
  return () => clearInterval(interval);
}, []);

// Or refresh on demand
const handleRefresh = async () => {
  await loadDashboardData();
};
```

---

## 📤 Expected Flask Response Format

### `/api/nutrition` Response

```json
{
  "caloriesConsumed": 1450,
  "caloriesGoal": 2000,
  "waterIntake": 6,
  "protein": 85,
  "carbohydrates": 150,
  "fats": 45,
  "steps": 7342,
  "meals": [
    {
      "name": "Breakfast",
      "calories": 500,
      "time": "7:30 AM",
      "items": ["Oatmeal", "Greek Yogurt"]
    }
  ],
  "currentWeight": 72.5,
  "goalWeight": 70
}
```

### `/api/weekly` Response

```json
{
  "weeklyData": [1800, 2100, 1950, 2200, 1450, 2300, 1900]
}
```

---

## 🧪 Testing Integration

### Test with Curl

```bash
curl http://localhost:3000/api/nutrition
```

### Test in React DevTools

```javascript
// In browser console
fetch('http://localhost:3000/api/nutrition')
  .then(r => r.json())
  .then(console.log)
```

---

## 🔐 Security Checklist

- ✅ API keys in `.env` only
- ✅ No sensitive data in frontend code
- ✅ CORS configured properly
- ✅ Backend validates input
- ✅ Rate limiting on API calls
- ✅ Error messages don't expose details

---

## 🚀 Deployment

### Vercel (Recommended)

```bash
# 1. Push to GitHub
git push origin main

# 2. Connect to Vercel
# 3. Set environment variables in Vercel dashboard
# 4. Deploy automatically on push
```

### Environment Variables in Vercel

```
REACT_APP_API_URL=https://your-backend-url.com
REACT_APP_OPENAI_API_KEY=sk-xxx...
```

---

## 🐛 Debugging

### Check Network Requests

1. Open browser DevTools (F12)
2. Go to Network tab
3. Click "Generate Insights"
4. Check requests to:
   - `localhost:3000/api/nutrition`
   - `api.openai.com/v1/chat/completions`

### Check Console Errors

```javascript
// Add logging
console.log('Fetching dashboard data...');
const data = await fetchDashboardData();
console.log('Data received:', data);
```

### Common Issues

| Issue | Solution |
|-------|----------|
| CORS error | Enable CORS in Flask backend |
| 404 error | Check API endpoint URLs |
| API timeout | Increase timeout, check network |
| OpenAI error | Verify API key and balance |

---

## 📝 Backend API Reference

### Endpoints Required

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/nutrition` | GET | Daily nutrition data |
| `/api/weekly` | GET | Weekly calorie trend |
| `/api/tips` | GET | General nutrition tips |

### Response Format

All endpoints should return JSON with:
- `statusCode`: HTTP status code
- `data`: Actual data object
- `message`: Optional message

---

## ✅ Verification Checklist

- [ ] Backend running on correct port
- [ ] CORS enabled in Flask
- [ ] Frontend `.env` configured
- [ ] API responses in correct format
- [ ] Real data displaying in dashboard
- [ ] AI insights generating with real data
- [ ] Error handling working
- [ ] Dark mode working
- [ ] Responsive on mobile
- [ ] OpenAI API working (or mock fallback)

---

## 🎉 Success!

When everything is integrated correctly:
1. ✅ Dashboard shows real data from backend
2. ✅ AI Insights button generates personalized insights
3. ✅ Insights are based on real daily metrics
4. ✅ No console errors
5. ✅ Smooth user experience

---

**Need help?** Check the REACT_AI_SETUP.md for more details!
