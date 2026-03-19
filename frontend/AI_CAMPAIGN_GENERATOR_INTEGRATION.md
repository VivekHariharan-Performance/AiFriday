# AI Campaign Generator - Integration Examples

## Overview

This guide shows how to integrate AI campaign generation into different parts of your application.

---

## 1. Campaigns Page (Already Implemented ✅)

### Current Integration
```javascript
// src/components/campaigns/Campaigns.jsx

import CampaignGenerator from './CampaignGenerator';

function Campaigns() {
  const [showGenerator, setShowGenerator] = useState(false);

  return (
    <div>
      {/* Generate Button in Header */}
      <button onClick={() => setShowGenerator(true)}>
        🤖 Generate
      </button>

      {/* Modal */}
      <CampaignGenerator
        isOpen={showGenerator}
        onClose={() => setShowGenerator(false)}
        onCampaignsGenerated={handleCampaignsGenerated}
      />
    </div>
  );
}
```

---

## 2. Dashboard Integration (New Suggestion)

### Add Generated Campaign Suggestions to Dashboard

**File**: `src/components/Dashboard.jsx`

```javascript
import { generateTrendingCampaigns } from '../services/campaignGeneratorService';

export default function Dashboard() {
  const [suggestedCampaigns, setSuggestedCampaigns] = useState([]);

  // Generate on component mount
  useEffect(() => {
    const generateSuggestions = async () => {
      try {
        const campaigns = await generateTrendingCampaigns({
          companyType: 'IT company',
          workStyle: 'remote',
          employeeCount: 100
        });
        setSuggestedCampaigns(campaigns.slice(0, 3)); // Show top 3
      } catch (error) {
        console.error('Failed to generate suggestions:', error);
      }
    };

    generateSuggestions();
  }, []);

  return (
    <div>
      {/* Existing Dashboard Content */}

      {/* New: Suggested Campaigns Section */}
      <section className="bg-white dark:bg-gray-800 rounded-xl p-6">
        <h2 className="text-2xl font-bold mb-4">🤖 Trending Campaigns</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {suggestedCampaigns.map(campaign => (
            <div key={campaign.id} className="border rounded-lg p-4">
              <h3 className="font-bold">{campaign.badge} {campaign.title}</h3>
              <p className="text-sm text-gray-600">{campaign.description}</p>
              <button className="mt-2 text-blue-600">Learn More →</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
```

---

## 3. Admin Panel (New Module)

### Campaign Management Admin Interface

**File**: `src/components/admin/CampaignAdmin.jsx`

```javascript
import { generateTrendingCampaigns } from '../../services/campaignGeneratorService';

export default function CampaignAdmin() {
  const [companies, setCompanies] = useState([
    { name: 'IT company', type: 'IT company', workStyle: 'remote', size: 150 },
    { name: 'Healthcare Clinic', type: 'Healthcare', workStyle: 'on-site', size: 80 },
    { name: 'Finance Corp', type: 'Finance', workStyle: 'hybrid', size: 200 },
  ]);

  const handleGenerateForCompany = async (company) => {
    const campaigns = await generateTrendingCampaigns({
      companyType: company.type,
      workStyle: company.workStyle,
      employeeCount: company.size
    });

    // Save campaigns to database
    await saveCampaignsToDatabase(company.id, campaigns);
  };

  return (
    <div>
      <h1>Campaign Management</h1>
      <table>
        <thead>
          <tr>
            <th>Company</th>
            <th>Type</th>
            <th>Work Style</th>
            <th>Size</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {companies.map(company => (
            <tr key={company.id}>
              <td>{company.name}</td>
              <td>{company.type}</td>
              <td>{company.workStyle}</td>
              <td>{company.size}</td>
              <td>
                <button
                  onClick={() => handleGenerateForCompany(company)}
                  className="bg-green-600 text-white px-4 py-2 rounded"
                >
                  Generate Campaigns
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

---

## 4. Programmatic Usage

### Direct Service Calls

```javascript
import { 
  generateTrendingCampaigns,
  sortCampaigns,
  filterCampaigns,
  validateCampaign
} from 'services/campaignGeneratorService';

// Generate campaigns
const campaigns = await generateTrendingCampaigns({
  companyType: 'Startup',
  workStyle: 'hybrid',
  employeeCount: 50
});

// Filter by difficulty
const mediumCampaigns = filterCampaigns(campaigns, {
  difficulty: 'Medium'
});

// Sort by points
const sortedByPoints = sortCampaigns(mediumCampaigns, 'points');

// Validate before saving
if (validateCampaign(sortedByPoints[0])) {
  await saveToDB(sortedByPoints[0]);
}
```

---

## 5. Slack/Teams Integration (Advanced)

### Send Generated Campaigns to Chat

```javascript
import { generateTrendingCampaigns } from 'services/campaignGeneratorService';

async function sendCampaignsToSlack(company) {
  const campaigns = await generateTrendingCampaigns({
    companyType: company.type,
    workStyle: company.workStyle,
    employeeCount: company.size
  });

  const message = {
    text: `🤖 New Wellness Campaigns Generated for ${company.name}`,
    blocks: campaigns.map(campaign => ({
      type: 'section',
      text: {
        type: 'mrkdwn',
        text: `*${campaign.badge} ${campaign.title}*\n${campaign.description}\n\`${campaign.duration}\` • ${campaign.difficulty} • ${campaign.points} pts`
      }
    }))
  };

  // Send to Slack webhook
  await fetch(process.env.SLACK_WEBHOOK_URL, {
    method: 'POST',
    body: JSON.stringify(message)
  });
}
```

---

## 6. Email Campaign

### Generate and Email Campaign Ideas

```javascript
import { generateTrendingCampaigns } from 'services/campaignGeneratorService';
import { sendEmail } from 'services/emailService';

async function emailCampaignSuggestions(company) {
  const campaigns = await generateTrendingCampaigns({
    companyType: company.type,
    workStyle: company.workStyle,
    employeeCount: company.size
  });

  const emailBody = `
    <h2>New Wellness Campaigns for ${company.name}</h2>
    <p>We've generated 5 trending wellness campaigns tailored to your organization:</p>
    
    ${campaigns.map(c => `
      <div style="border: 1px solid #ddd; padding: 10px; margin: 10px 0;">
        <h3>${c.badge} ${c.title}</h3>
        <p>${c.description}</p>
        <p><strong>Goal:</strong> ${c.goal}</p>
        <p><strong>Duration:</strong> ${c.duration} | <strong>Points:</strong> ${c.points}</p>
      </div>
    `).join('')}

    <button>View All Campaigns</button>
  `;

  await sendEmail({
    to: company.contactEmail,
    subject: '🤖 New AI-Generated Wellness Campaigns',
    html: emailBody
  });
}
```

---

## 7. Mobile App Integration

### React Native Example

```javascript
import { generateTrendingCampaigns } from 'campaignGeneratorService';

export default function CampaignGeneratorScreen() {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const result = await generateTrendingCampaigns({
        companyType: 'IT company',
        workStyle: 'remote',
        employeeCount: 100
      });
      setCampaigns(result);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View>
      <TouchableOpacity onPress={handleGenerate} disabled={loading}>
        <Text>{loading ? 'Generating...' : 'Generate Campaigns'}</Text>
      </TouchableOpacity>

      <FlatList
        data={campaigns}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.badge} {item.title}</Text>
            <Text>{item.description}</Text>
            <Text>{item.duration}</Text>
          </View>
        )}
        keyExtractor={item => item.id}
      />
    </View>
  );
}
```

---

## 8. Backend API Integration

### Save Generated Campaigns to Database

```javascript
import { generateTrendingCampaigns } from 'services/campaignGeneratorService';

// Backend endpoint
app.post('/api/campaigns/generate', async (req, res) => {
  const { companyType, workStyle, employeeCount } = req.body;

  try {
    // Generate campaigns
    const campaigns = await generateTrendingCampaigns({
      companyType,
      workStyle,
      employeeCount
    });

    // Save to database
    const savedCampaigns = await Campaign.insertMany(
      campaigns.map(c => ({
        ...c,
        companyId: req.user.companyId,
        createdAt: new Date(),
        status: 'draft'
      }))
    );

    res.json({ success: true, campaigns: savedCampaigns });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

---

## 9. Analytics Tracking

### Track Campaign Generation

```javascript
import { generateTrendingCampaigns } from 'services/campaignGeneratorService';
import { trackEvent } from 'services/analyticsService';

async function generateAndTrack(companyType, workStyle, employeeCount) {
  // Track generation attempt
  trackEvent('campaign_generation_started', {
    companyType,
    workStyle,
    employeeCount
  });

  try {
    const campaigns = await generateTrendingCampaigns({
      companyType,
      workStyle,
      employeeCount
    });

    // Track success
    trackEvent('campaign_generation_success', {
      companyType,
      count: campaigns.length,
      duration: 'X seconds'
    });

    // Track each campaign type generated
    campaigns.forEach(c => {
      trackEvent('campaign_generated', {
        title: c.title,
        difficulty: c.difficulty,
        points: c.points,
        type: c.type
      });
    });

    return campaigns;
  } catch (error) {
    // Track failure
    trackEvent('campaign_generation_failed', {
      companyType,
      error: error.message
    });
    throw error;
  }
}
```

---

## 10. Customization Hook

### Hook for Campaign Generation

```javascript
import { generateTrendingCampaigns, sortCampaigns } from 'services/campaignGeneratorService';

function useGenerateCampaigns() {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const generate = async (config) => {
    setLoading(true);
    setError(null);
    try {
      const result = await generateTrendingCampaigns(config);
      const sorted = sortCampaigns(result, config.sortBy || 'points');
      setCampaigns(sorted);
      return sorted;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setCampaigns([]);
    setError(null);
  };

  return { campaigns, loading, error, generate, reset };
}

// Usage
function MyComponent() {
  const { campaigns, loading, generate } = useGenerateCampaigns();

  const handleClick = () => {
    generate({
      companyType: 'IT company',
      workStyle: 'remote',
      employeeCount: 100,
      sortBy: 'difficulty'
    });
  };

  return (
    <div>
      <button onClick={handleClick} disabled={loading}>
        {loading ? 'Generating...' : 'Generate'}
      </button>
      {/* Display campaigns */}
    </div>
  );
}
```

---

## 11. Testing

### Unit Tests

```javascript
import { 
  generateTrendingCampaigns,
  validateCampaign,
  filterCampaigns,
  sortCampaigns
} from 'services/campaignGeneratorService';

describe('campaignGeneratorService', () => {
  test('generates 5 campaigns', async () => {
    const campaigns = await generateTrendingCampaigns({
      companyType: 'IT company',
      workStyle: 'remote',
      employeeCount: 100
    });
    expect(campaigns).toHaveLength(5);
  });

  test('validates campaign structure', () => {
    const campaign = {
      title: 'Test',
      description: 'Test description',
      goal: 'Test goal',
      duration: '7 days'
    };
    expect(validateCampaign(campaign)).toBe(true);
  });

  test('filters campaigns by difficulty', () => {
    const campaigns = [
      { difficulty: 'Easy' },
      { difficulty: 'Medium' },
      { difficulty: 'Hard' }
    ];
    const filtered = filterCampaigns(campaigns, { difficulty: 'Easy' });
    expect(filtered).toHaveLength(1);
  });

  test('sorts campaigns by points', () => {
    const campaigns = [
      { title: 'A', points: 100 },
      { title: 'B', points: 300 },
      { title: 'C', points: 200 }
    ];
    const sorted = sortCampaigns(campaigns, 'points');
    expect(sorted[0].title).toBe('B');
  });
});
```

---

## 12. Error Handling

### Comprehensive Error Handling

```javascript
import { generateTrendingCampaigns } from 'services/campaignGeneratorService';

async function safeGenerateCampaigns(config) {
  try {
    // Validate config
    if (!config.companyType || !config.workStyle) {
      throw new Error('Invalid configuration: missing required fields');
    }

    // Validate employee count
    if (config.employeeCount < 10 || config.employeeCount > 10000) {
      throw new Error('Employee count must be between 10 and 10,000');
    }

    // Generate with timeout
    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Generation timeout')), 30000)
    );

    const campaigns = await Promise.race([
      generateTrendingCampaigns(config),
      timeoutPromise
    ]);

    // Validate results
    if (!Array.isArray(campaigns) || campaigns.length === 0) {
      throw new Error('No campaigns were generated');
    }

    return campaigns;
  } catch (error) {
    console.error('Campaign generation error:', error);
    
    // Handle specific errors
    if (error.message.includes('API')) {
      return generateMockCampaigns(config); // Fallback
    }

    throw error;
  }
}
```

---

## Summary

The AI Campaign Generator can be integrated into:
- ✅ Campaigns Page (Already done)
- 🎯 Dashboard (suggested campaigns)
- 🔧 Admin Panel (multi-company management)
- 💬 Slack/Teams (automated sharing)
- 📧 Email (campaign notifications)
- 📱 Mobile Apps (React Native)
- 🗄️ Backend APIs (database integration)
- 📊 Analytics (tracking and insights)
- 🧪 Tests (quality assurance)

Each integration follows the same core pattern:
1. Import the service
2. Call `generateTrendingCampaigns()`
3. Handle results or fallback to mock data
4. Display/save/share campaigns

Good luck with your integration! 🚀
