# 🛠️ Developer Quick Reference

Fast answers for common development tasks and patterns.

---

## 📦 Install & Run

```bash
# Install dependencies
npm install

# Start development server (auto-reload on save)
npm start

# Build for production
npm run build

# Run tests
npm test

# Format code (if prettier is configured)
npm run format
```

---

## 🔧 Common Tasks

### Add a New Component

```bash
# Create component directory
mkdir -p src/components/MyComponent

# Create component file
cat > src/components/MyComponent/index.jsx << 'EOF'
import React from 'react';

const MyComponent = ({ prop1, prop2 }) => {
  return (
    <div className="p-4 bg-white dark:bg-gray-800 rounded-lg">
      {/* Component content */}
    </div>
  );
};

export default MyComponent;
EOF

# Usage in other components
import MyComponent from '../MyComponent';

function App() {
  return <MyComponent prop1="value" />;
}
```

### Add a New API Endpoint

```javascript
// In src/services/apiService.js

export const fetchNewData = async () => {
  try {
    const response = await axios.get(`${API_URL}/api/new-endpoint`);
    return response.data;
  } catch (error) {
    console.error('Error fetching new data:', error);
    throw error;
  }
};

// Usage in component
import { useDataLoader } from '../components/LoadingStates';

function MyComponent() {
  const { data, loading, error } = useDataLoader(fetchNewData);
  
  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorState message={error} />;
  
  return <div>{/* Render data */}</div>;
}
```

### Add Tailwind Classes

```jsx
// All utility classes in Tailwind are available

<div className="
  flex items-center justify-center
  p-4 md:p-6 lg:p-8
  bg-white dark:bg-gray-900
  rounded-lg shadow-md
  hover:shadow-lg transition-shadow
">
  Content
</div>
```

### Add Animation

```jsx
// Add to tailwind.config.js
animation: {
  myAnimation: 'myAnimation 1s ease-in-out infinite',
}

// Add keyframes
@keyframes myAnimation {
  0% { opacity: 0; }
  100% { opacity: 1; }
}

// Use in component
<div className="animate-myAnimation">Animated content</div>
```

### Use Dark Mode

```jsx
// Dark mode is class-based, root element needs 'dark' class
const isDarkMode = true;

<div className={isDarkMode ? 'dark' : ''}>
  <div className="bg-white dark:bg-gray-900 text-black dark:text-white">
    Content automatically switches in dark mode
  </div>
</div>
```

---

## 🐛 Debugging

### Browser DevTools

```javascript
// 1. Open DevTools: F12 or Cmd+Option+I (Mac)
// 2. Check Console tab for errors
// 3. Check Network tab for API calls
// 4. Check Elements tab for DOM structure
// 5. Check Application tab for localStorage

// Test API calls directly in console
fetch('http://localhost:3000/api/nutrition')
  .then(r => r.json())
  .then(console.log)

// Check environment variables
console.log(process.env.REACT_APP_OPENAI_API_KEY)

// Check localStorage
localStorage.getItem('theme')
```

### React DevTools

```bash
# Install React DevTools extension
# Chrome: https://chrome.google.com/webstore/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi

# Then inspect components:
# 1. Right-click on element → Inspect
# 2. Go to "Components" tab in DevTools
# 3. See component tree and props
```

### Common Issues

| Issue | Solution |
|-------|----------|
| App won't start | `npm install && npm start` |
| Port 3000 in use | `kill -9 $(lsof -t -i:3000)` (Mac) |
| Changes not appearing | Hard refresh: Cmd+Shift+R |
| Module not found | Check import path and file exists |
| Styling not working | Check classname syntax: `className="..."` |
| API error 404 | Check endpoint URL and Flask is running |
| API error CORS | Add `CORS(app)` to Flask backend |

---

## 📊 Performance Tips

```javascript
// 1. Lazy load components
import { lazy, Suspense } from 'react';

const AIInsights = lazy(() => import('./AIInsights'));

function App() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <AIInsights />
    </Suspense>
  );
}

// 2. Memoize expensive components
import { memo } from 'react';

const Chart = memo(({ data }) => {
  return <ChartComponent data={data} />;
});

// 3. Use useCallback to prevent unnecessary re-renders
const handleClick = useCallback(() => {
  // Do something
}, [dependencies]);

// 4. Use useMemo for expensive calculations
const memoizedValue = useMemo(() => {
  return expensiveCalculation(a, b);
}, [a, b]);
```

---

## 🔐 Security

```javascript
// ✅ DO: Keep secrets in .env
const apiKey = process.env.REACT_APP_OPENAI_API_KEY;

// ❌ DON'T: Hardcode secrets
const apiKey = 'sk-xxx...';

// ✅ DO: Sanitize user input
const safeName = userInput.replace(/[&<>"']/g, '');

// ❌ DON'T: Use innerHTML with user data
<div dangerouslySetInnerHTML={{ __html: userData }}>

// ✅ DO: Use HTTPS in production
const API_URL = process.env.NODE_ENV === 'production' 
  ? 'https://api.example.com'
  : 'http://localhost:3000';
```

---

## 📱 Responsive Design

```jsx
// Mobile-first approach
<div className="
  text-sm md:text-base lg:text-lg
  p-2 md:p-4 lg:p-6
  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3
">
  Content
</div>

// Breakpoints
// sm: 640px
// md: 768px
// lg: 1024px
// xl: 1280px
// 2xl: 1536px
```

---

## 🎨 Styling Patterns

### Card Component

```jsx
const Card = ({ children, className = '' }) => (
  <div className={`
    bg-white dark:bg-gray-800
    rounded-lg shadow-md
    p-6
    hover:shadow-lg
    transition-shadow
    ${className}
  `}>
    {children}
  </div>
);
```

### Button Variants

```jsx
// Primary
<button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
  Primary
</button>

// Secondary
<button className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-300">
  Secondary
</button>

// Ghost
<button className="px-4 py-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-gray-800 rounded-lg">
  Ghost
</button>
```

### Loading State

```jsx
<div className="
  animate-spin
  w-4 h-4
  border-2 border-blue-200
  border-t-blue-600
  rounded-full
" />
```

---

## 🚀 Deployment Checklist

```bash
# 1. Build for production
npm run build

# 2. Verify build directory was created
ls -la build/

# 3. Test production build locally
npm install -g serve
serve -s build

# 4. Check bundle size
npm run build | grep ".js"

# 5. Review environment variables are set
echo $REACT_APP_API_URL
echo $REACT_APP_OPENAI_API_KEY

# 6. Deploy to Vercel
vercel deploy
```

---

## 📚 File Structure Reference

```
frontend/
├── public/
│   └── index.html              # React mount point
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx       # Main dashboard
│   │   ├── AIInsights.jsx      # AI insights component
│   │   └── LoadingStates.jsx   # Reusable loading components
│   ├── services/
│   │   ├── aiService.js        # AI logic
│   │   └── apiService.js       # Backend API calls
│   ├── App.jsx                 # Root component
│   ├── index.js                # Entry point
│   └── index.css               # Global styles
├── .env                        # Local environment variables
├── .env.example                # Template for .env
├── .gitignore                  # Git ignore rules
├── package.json                # Dependencies
├── tailwind.config.js          # Tailwind configuration
├── postcss.config.js           # PostCSS configuration
└── README.md                   # Project documentation
```

---

## 🔗 Useful Commands

```bash
# Git
git status                     # Check changes
git add .                      # Stage all files
git commit -m "message"        # Commit changes
git push                       # Push to remote
git log --oneline             # View commit history

# Node/npm
npm list                       # Show installed packages
npm outdated                   # Check for updates
npm update                     # Update packages
npm audit fix                  # Fix security issues

# System
ps aux | grep node            # Find running Node process
kill -9 <PID>                 # Kill process
lsof -i :3000                 # Check port 3000
chmod +x script.sh            # Make script executable
```

---

## 💡 Pro Tips

1. **Use VS Code Extensions:**
   - ES7+ React/Redux/React-Native snippets
   - Tailwind CSS IntelliSense
   - Thunder Client (for API testing)

2. **Keep components small:** Each component should do one thing

3. **Use meaningful names:** `handleClick` is better than `onClick`

4. **Document complex logic:** Add comments for non-obvious code

5. **Test early:** Write tests as you develop

6. **Use git branches:** `git checkout -b feature/my-feature`

7. **Review before commit:** `git diff` before `git commit`

8. **Keep .env secrets safe:** Never commit `.env` file

---

## 🆘 Getting Help

```
Problem → Check → Solution
─────────────────────────────
Won't start → Console errors → Read error message
API error → Network tab → Check endpoint URL
Styling issue → DevTools → Check classname syntax
Performance → Chrome DevTools → Use React Profiler
Memory leak → Memory tab → Check for missing cleanup
```

---

**Last Updated:** Today
**Version:** 1.0
**Maintained By:** Development Team
