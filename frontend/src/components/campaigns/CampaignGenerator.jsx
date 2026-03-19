// src/components/campaigns/CampaignGenerator.jsx
// Component to generate trending wellness campaigns using AI

import React, { useState } from 'react';
import { generateTrendingCampaigns, sortCampaigns } from '../../services/campaignGeneratorService';

export default function CampaignGenerator({ onCampaignsGenerated, isOpen, onClose }) {
  const [companyType, setCompanyType] = useState('IT company');
  const [workStyle, setWorkStyle] = useState('remote');
  const [employeeCount, setEmployeeCount] = useState(100);
  const [generatedCampaigns, setGeneratedCampaigns] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [sortBy, setSortBy] = useState('points');
  const [selectedCampaigns, setSelectedCampaigns] = useState(new Set());

  const companyTypes = [
    'IT company',
    'Healthcare',
    'Finance',
    'Startup',
    'Manufacturing',
    'Retail',
    'Education',
    'Non-profit',
  ];

  const workStyles = ['sedentary', 'remote', 'hybrid', 'on-site'];

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      const campaigns = await generateTrendingCampaigns({
        companyType,
        workStyle,
        employeeCount: parseInt(employeeCount) || 100,
      });
      setGeneratedCampaigns(sortCampaigns(campaigns, sortBy));
      setSelectedCampaigns(new Set());
    } catch (err) {
      setError('Failed to generate campaigns. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectCampaign = (index) => {
    const newSelected = new Set(selectedCampaigns);
    if (newSelected.has(index)) {
      newSelected.delete(index);
    } else {
      newSelected.add(index);
    }
    setSelectedCampaigns(newSelected);
  };

  const handleAddSelected = () => {
    const selected = Array.from(selectedCampaigns).map(i => generatedCampaigns[i]);
    if (onCampaignsGenerated) {
      onCampaignsGenerated(selected);
    }
    onClose?.();
  };

  const handleSortChange = (newSort) => {
    setSortBy(newSort);
    setGeneratedCampaigns(sortCampaigns(generatedCampaigns, newSort));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-gray-900 rounded-2xl shadow-2xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 p-6 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-white">🤖 AI Campaign Generator</h2>
            <p className="text-blue-100 text-sm mt-1">
              Generate trending wellness campaigns tailored to your company
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="p-6">
          {/* Input Section */}
          {generatedCampaigns.length === 0 && (
            <div className="bg-gray-800 rounded-xl p-6 mb-6 border border-gray-700">
              <h3 className="text-lg font-semibold text-white mb-4">📋 Campaign Preferences</h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                {/* Company Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Company Type
                  </label>
                  <select
                    value={companyType}
                    onChange={e => setCompanyType(e.target.value)}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
                  >
                    {companyTypes.map(type => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Work Style */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Work Style
                  </label>
                  <select
                    value={workStyle}
                    onChange={e => setWorkStyle(e.target.value)}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
                  >
                    {workStyles.map(style => (
                      <option key={style} value={style}>
                        {style.charAt(0).toUpperCase() + style.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Employee Count */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Employee Count
                  </label>
                  <input
                    type="number"
                    value={employeeCount}
                    onChange={e => setEmployeeCount(e.target.value)}
                    min="10"
                    max="10000"
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              {error && (
                <div className="bg-red-900/30 border border-red-600 rounded-lg p-3 mb-4 text-red-200 text-sm">
                  {error}
                </div>
              )}

              <button
                onClick={handleGenerate}
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <span className="animate-spin">⚙️</span>
                    Generating Campaigns...
                  </>
                ) : (
                  <>
                    <span>✨</span>
                    Generate 5 Trending Campaigns
                  </>
                )}
              </button>
            </div>
          )}

          {/* Generated Campaigns Display */}
          {generatedCampaigns.length > 0 && (
            <div>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-white">
                  ✨ Generated Campaigns ({generatedCampaigns.length})
                </h3>

                {/* Sort Options */}
                <div className="flex gap-2">
                  <select
                    value={sortBy}
                    onChange={e => handleSortChange(e.target.value)}
                    className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-1 text-sm text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="points">Sort by Points</option>
                    <option value="difficulty">Sort by Difficulty</option>
                    <option value="duration">Sort by Duration</option>
                    <option value="alphabetical">Sort A-Z</option>
                  </select>
                </div>
              </div>

              {/* Campaign Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {generatedCampaigns.map((campaign, index) => (
                  <div
                    key={index}
                    onClick={() => handleSelectCampaign(index)}
                    className={`cursor-pointer p-4 rounded-xl border-2 transition-all ${
                      selectedCampaigns.has(index)
                        ? 'border-blue-500 bg-blue-900/30 shadow-lg shadow-blue-500/50'
                        : 'border-gray-700 bg-gray-800 hover:border-gray-600'
                    }`}
                  >
                    {/* Checkbox */}
                    <div className="flex items-start gap-3 mb-3">
                      <input
                        type="checkbox"
                        checked={selectedCampaigns.has(index)}
                        onChange={() => handleSelectCampaign(index)}
                        className="mt-1 w-5 h-5 accent-blue-500"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-2xl">{campaign.badge}</span>
                          <h4 className="text-lg font-bold text-white">{campaign.title}</h4>
                        </div>
                        <p className="text-gray-300 text-sm mb-3">{campaign.description}</p>
                      </div>
                    </div>

                    {/* Campaign Details */}
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">Goal:</span>
                        <span className="text-green-400 font-semibold">{campaign.goal}</span>
                      </div>

                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">Duration:</span>
                        <span className="text-blue-400 font-semibold">{campaign.duration}</span>
                      </div>

                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">Difficulty:</span>
                        <span
                          className={`font-semibold px-2 py-1 rounded text-xs ${
                            campaign.difficulty === 'Easy'
                              ? 'bg-green-900/50 text-green-300'
                              : campaign.difficulty === 'Medium'
                                ? 'bg-yellow-900/50 text-yellow-300'
                                : 'bg-red-900/50 text-red-300'
                          }`}
                        >
                          {campaign.difficulty}
                        </span>
                      </div>

                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">Points:</span>
                        <span className="text-purple-400 font-semibold">{campaign.points} pts</span>
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-gray-700">
                        <span className="text-xs bg-gray-700 text-gray-200 px-2 py-1 rounded">
                          {campaign.type}
                        </span>
                        {campaign.leaderboard && (
                          <span className="text-xs bg-blue-900/50 text-blue-300 px-2 py-1 rounded">
                            🏅 Leaderboard
                          </span>
                        )}
                        {campaign.social_sharing && (
                          <span className="text-xs bg-purple-900/50 text-purple-300 px-2 py-1 rounded">
                            📱 Social Sharing
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 sticky bottom-0 bg-gray-900 p-4 border-t border-gray-800 rounded-b-xl">
                <button
                  onClick={() => {
                    setGeneratedCampaigns([]);
                    setSelectedCampaigns(new Set());
                  }}
                  className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
                >
                  ← Generate Again
                </button>

                <button
                  onClick={handleAddSelected}
                  disabled={selectedCampaigns.size === 0}
                  className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-lg transition-all flex items-center justify-center gap-2"
                >
                  ✓ Add {selectedCampaigns.size > 0 ? selectedCampaigns.size : ''} Selected Campaigns
                </button>

                <button
                  onClick={onClose}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
