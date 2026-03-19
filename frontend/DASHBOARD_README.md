# 🥗 NutriTrack - Modern Nutrition & Health Dashboard

A professional, responsive web dashboard for tracking nutrition and health metrics. Built with clean, modern design principles and vanilla JavaScript.

## 📋 Features

### Core Features
- ✅ **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- ✅ **Dark Mode Toggle** - Switch between light and dark themes with persistent storage
- ✅ **Interactive Charts** - Real-time data visualization using Chart.js
  - Daily calorie intake line chart
  - Macronutrient breakdown pie chart
  - Weight tracking progress chart
- ✅ **Summary Cards** - Quick overview of key metrics
  - Calories consumed and remaining
  - Water intake tracker
  - Steps counter
- ✅ **Meal Tracking** - Organized meal cards for Breakfast, Lunch, and Dinner
- ✅ **Multi-section Navigation** - Sidebar with smooth navigation between different sections
- ✅ **Modern UI Components** - Smooth animations, hover effects, and transitions

### Bonus Features
- 🌙 Dark mode with smooth transitions
- 🎨 Professional color scheme (Green/Blue health-related colors)
- 📱 Mobile-optimized with hamburger menu
- ⌨️ Keyboard navigation support
- 🎯 Focus management and accessibility features

## 🛠 Tech Stack

- **HTML5** - Semantic markup
- **CSS3** - Modern CSS with CSS variables, Grid, and Flexbox
- **JavaScript (Vanilla)** - No frameworks, lightweight and fast
- **Chart.js 3.9.1** - Data visualization library
- **Font Awesome 6.4.0** - Icon library
- **Google Fonts (Inter)** - Professional typography

## 📁 Project Structure

```
frontend/
├── index.html                    # Main HTML file
├── styles/
│   └── dashboard.css            # All styling (CSS variables, responsive)
├── scripts/
│   └── dashboard.js             # JavaScript functionality
└── README.md                    # This file
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- (Optional) A local web server for better development experience

### Option 1: Direct File Opening (Simplest)

1. Open `frontend/index.html` directly in your browser
   - Works on all browsers
   - No dependencies needed

### Option 2: Local Web Server (Recommended for Development)

#### Using Python 3
```bash
cd /Users/vivekhariharan/Documents/nutrition-health-ai/frontend
python3 -m http.server 8000
```
Then visit: `http://localhost:8000`

#### Using Python 2
```bash
cd /Users/vivekhariharan/Documents/nutrition-health-ai/frontend
python -m SimpleHTTPServer 8000
```
Then visit: `http://localhost:8000`

#### Using Node.js (if installed)
```bash
# Install http-server globally (one time)
npm install -g http-server

# Run the server
cd /Users/vivekhariharan/Documents/nutrition-health-ai/frontend
http-server
```

#### Using PHP (if installed)
```bash
cd /Users/vivekhariharan/Documents/nutrition-health-ai/frontend
php -S localhost:8000
```

### Option 3: VS Code Live Server Extension

1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

## 📊 Dashboard Overview

### 1. Sidebar Navigation
- **Logo/App Name**: NutriTrack with leaf icon
- **Menu Items**: 6 main sections for easy navigation
- **Dark Mode Toggle**: Switch theme with persistent storage
- **Active Indicator**: Shows current section

### 2. Top Navbar
- **Search Bar**: Search for meals and recipes
- **Notifications**: Bell icon with badge counter
- **User Profile**: Avatar and user information

### 3. Main Dashboard Content

#### Summary Cards
- **Calories Consumed**: Track daily calorie intake with progress bar
- **Calories Remaining**: Visual indication of remaining daily allowance
- **Water Intake**: Hydration tracking (glasses/liters)
- **Steps**: Activity tracking with goal progress

#### Charts Section
- **Daily Calorie Intake Chart**: 7-day line chart showing calorie patterns
- **Macronutrient Breakdown**: Pie chart showing Protein, Carbs, and Fats distribution
- **Weight Progress Chart**: Track weight changes with goal line

#### Meals Section
- **Breakfast, Lunch, Dinner Cards**: Organized meal items with calories
- **Meal Details**: Individual food items with calorie counts
- **Meal Totals**: Quick calculation of meal calories

#### Progress Section
- **Weight Statistics**: Current, goal, progress, and remaining weight
- **Progress Chart**: Visual representation of weight tracking journey

### 4. Additional Sections
- **Daily Intake** - Detailed nutrition breakdown
- **Meal Planner** - Plan your meals (expandable feature)
- **Progress Tracking** - Historical data and trends
- **Water Intake** - Hydration reminders
- **Settings** - User preferences

## 🎨 Customization

### Change Brand Colors

Edit CSS variables in `styles/dashboard.css`:

```css
:root {
    --primary-color: #10b981;      /* Green */
    --secondary-color: #3b82f6;    /* Blue */
    --danger-color: #ef4444;       /* Red */
    --warning-color: #f59e0b;      /* Orange */
}
```

### Update User Information

Edit in `index.html`:

```html
<div class="user-info">
    <p class="user-name">Your Name</p>
    <p class="user-role">Your Role</p>
</div>
```

### Modify Dummy Data

Update meal items and calorie values in the HTML:

```html
<div class="meal-item">
    <span>Your Food Item</span>
    <span class="calories">XXX kcal</span>
</div>
```

### Update Charts

Edit chart data in `scripts/dashboard.js`:

```javascript
data: [1800, 2100, 1950, 2200, 1450, 2300, 1900],
```

## 🎯 Features Breakdown

### Dark Mode
- Automatic detection of system preference
- Manual toggle with persistent storage
- Smooth color transitions
- Applied to all components

### Responsive Design Breakpoints
- **Desktop**: 1024px+ - Full layout with all features visible
- **Tablet**: 768px - 1024px - Optimized grid layout
- **Mobile**: Below 768px - Sidebar navigation, single column layout

### Animations & Transitions
- Smooth fade-in animations when navigating sections
- Hover effects on cards (lift animation)
- Smooth color transitions for dark mode
- Progressive animation delay on summary cards

### Interactive Elements
- **Sidebar Toggle**: Mobile hamburger menu
- **Menu Navigation**: Smooth section switching
- **Search Functionality**: (Ready for backend integration)
- **Notifications**: Bell with badge counter

## 🔌 Backend Integration

To integrate with your Flask backend:

### Update API URLs

In `scripts/dashboard.js`, add your backend endpoints:

```javascript
const API_URL = 'http://localhost:3000/api';

// Example: Fetch calories
fetch(`${API_URL}/nutrition`)
    .then(response => response.json())
    .then(data => {
        document.getElementById('caloriesConsumed').textContent = data.calories;
    });
```

### CORS Configuration

Ensure your Flask backend allows requests from the frontend:

```python
from flask_cors import CORS

app = Flask(__name__)
CORS(app)
```

## 📱 Browser Support

- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## ⚙️ Performance

- **Lightweight**: No heavy frameworks
- **Fast Load Time**: CDN-hosted Chart.js and Font Awesome
- **CSS Variables**: Efficient theme switching
- **Vanilla JS**: Minimal overhead

File Sizes:
- HTML: ~8KB
- CSS: ~15KB
- JavaScript: ~8KB
- Total: ~31KB (excluding external libraries)

## 🐛 Troubleshooting

### Charts Not Displaying
- Ensure Chart.js CDN is accessible
- Check browser console for errors
- Clear browser cache and reload

### Dark Mode Not Working
- Check if localStorage is enabled in browser
- Try clearing browser cookies
- Test in incognito/private mode

### Responsive Issues
- Check viewport meta tag is present
- Clear browser cache
- Test in different browsers

### Icons Not Showing
- Verify Font Awesome CDN is accessible
- Check CSS import in HTML head
- Try different CDN version

## 📝 Future Enhancements

- [ ] Backend API integration for real data
- [ ] User authentication and login
- [ ] Data persistence with database
- [ ] Push notifications for water breaks
- [ ] Export nutrition reports (PDF)
- [ ] Social sharing features
- [ ] Mobile app version
- [ ] AI-powered meal suggestions
- [ ] Fitness tracker integration
- [ ] Community features

## 📄 License

This project is open source and available for personal and commercial use.

## 👨‍💻 Contributing

Feel free to fork and submit pull requests for any improvements!

## 🤝 Support

For issues or questions, please create an issue in the repository.

---

**Happy Tracking! 🥗💪**

Built with ❤️ for health-conscious users everywhere.
