import React, { useState } from 'react';
import { generateRecipes } from '../services/recipeBuilderService';

const GOALS = ['High Protein', 'Low Calorie', 'Balanced'];
const TIME_OPTIONS = ['<10 min', '10-20 min', '20+ min'];
const DIET_OPTIONS = ['No restriction', 'Veg', 'Vegan'];

const SmartRecipeBuilder = () => {
  const [ingredients, setIngredients] = useState([{ name: '', quantity: '', unit: 'pcs' }]);
  const [goal, setGoal] = useState('Balanced');
  const [timePref, setTimePref] = useState('10-20 min');
  const [diet, setDiet] = useState('No restriction');
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [expandedRecipe, setExpandedRecipe] = useState(null);

  const addIngredient = () => {
    setIngredients(prev => [...prev, { name: '', quantity: '', unit: 'pcs' }]);
  };

  const removeIngredient = (index) => {
    setIngredients(prev => prev.filter((_, i) => i !== index));
  };

  const updateIngredient = (index, field, value) => {
    setIngredients(prev => prev.map((ing, i) => i === index ? { ...ing, [field]: value } : ing));
  };

  const handleGenerate = async () => {
    const validIngredients = ingredients.filter(i => i.name.trim());
    if (validIngredients.length === 0) {
      setError('Please add at least one ingredient');
      return;
    }

    setLoading(true);
    setError(null);
    setRecipes([]);
    setExpandedRecipe(null);

    try {
      const result = await generateRecipes({
        ingredients: validIngredients.map(i => ({
          name: i.name.trim(),
          quantity: i.quantity ? Number(i.quantity) : 1,
          unit: i.unit
        })),
        goal,
        time_preference: timePref,
        diet,
      });
      setRecipes(result.recipes || []);
      if (result.recipes?.length > 0) setExpandedRecipe(0);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 85) return '#10b981';
    if (score >= 70) return '#3b82f6';
    if (score >= 55) return '#f59e0b';
    return '#f97316';
  };

  const getScoreBg = (score) => {
    if (score >= 85) return 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400';
    if (score >= 70) return 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400';
    if (score >= 55) return 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400';
    return 'bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400';
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-card border-b border-white/20 dark:border-white/5 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <span>🍳</span> Smart Recipe Builder
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Tell us what you have — we'll create healthy recipes for you
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* ===== Left Panel: Input Form ===== */}
          <div className="lg:col-span-1">
            <div className="glass-card rounded-2xl p-6 sticky top-24 space-y-6">

              {/* Ingredients */}
              <div>
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  🥕 Your Ingredients
                </h2>
                <div className="space-y-2">
                  {ingredients.map((ing, idx) => (
                    <div key={idx} className="flex gap-2 items-center">
                      <input
                        type="text"
                        value={ing.name}
                        onChange={(e) => updateIngredient(idx, 'name', e.target.value)}
                        placeholder="e.g. Eggs, Spinach"
                        className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                      />
                      <input
                        type="number"
                        value={ing.quantity}
                        onChange={(e) => updateIngredient(idx, 'quantity', e.target.value)}
                        placeholder="Qty"
                        className="w-16 px-2 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm text-center focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                      />
                      <select
                        value={ing.unit}
                        onChange={(e) => updateIngredient(idx, 'unit', e.target.value)}
                        className="w-20 px-1 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                      >
                        <option value="pcs">pcs</option>
                        <option value="cup">cup</option>
                        <option value="g">g</option>
                        <option value="ml">ml</option>
                        <option value="tbsp">tbsp</option>
                        <option value="tsp">tsp</option>
                        <option value="slices">slices</option>
                      </select>
                      {ingredients.length > 1 && (
                        <button onClick={() => removeIngredient(idx)} className="text-red-400 hover:text-red-600 text-lg font-bold">
                          ×
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                <button
                  onClick={addIngredient}
                  className="mt-2 text-sm text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 font-medium flex items-center gap-1"
                >
                  <span className="text-lg">+</span> Add ingredient
                </button>
              </div>

              {/* Goal */}
              <div>
                <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">🎯 Goal</h3>
                <div className="flex flex-wrap gap-2">
                  {GOALS.map(g => (
                    <button
                      key={g}
                      onClick={() => setGoal(g)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                        goal === g
                          ? 'bg-emerald-500 text-white shadow-md'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              {/* Time */}
              <div>
                <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">⏱ Time</h3>
                <div className="flex flex-wrap gap-2">
                  {TIME_OPTIONS.map(t => (
                    <button
                      key={t}
                      onClick={() => setTimePref(t)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                        timePref === t
                          ? 'bg-blue-500 text-white shadow-md'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Diet */}
              <div>
                <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">🥗 Diet</h3>
                <div className="flex flex-wrap gap-2">
                  {DIET_OPTIONS.map(d => (
                    <button
                      key={d}
                      onClick={() => setDiet(d)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                        diet === d
                          ? 'bg-purple-500 text-white shadow-md'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              {/* Error */}
              {error && (
                <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                  <p className="text-sm text-red-700 dark:text-red-400">{error}</p>
                </div>
              )}

              {/* Generate Button */}
              <button
                onClick={handleGenerate}
                disabled={loading}
                className="w-full py-3 px-4 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 disabled:from-gray-400 disabled:to-gray-400 text-white font-bold rounded-xl transition-all text-base shadow-lg"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="animate-spin inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full"></span>
                    Cooking up ideas...
                  </span>
                ) : (
                  '🍳 Generate Recipes'
                )}
              </button>
            </div>
          </div>

          {/* ===== Right Panel: Results ===== */}
          <div className="lg:col-span-2">
            {/* Empty state */}
            {!loading && recipes.length === 0 && !error && (
              <div className="glass-card rounded-2xl p-12 text-center">
                <div className="text-6xl mb-4">🧑‍🍳</div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  Ready to Cook Something Healthy?
                </h3>
                <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
                  Add the ingredients you have on hand, set your preferences, and we'll
                  suggest 2–3 delicious, healthy recipes you can make right now.
                </p>
                <div className="mt-8 grid grid-cols-3 gap-4 max-w-sm mx-auto">
                  {['🥚 Eggs', '🍗 Chicken', '🥬 Spinach'].map(item => (
                    <div key={item} className="px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg text-sm text-gray-600 dark:text-gray-300">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Loading */}
            {loading && (
              <div className="glass-card rounded-2xl p-12 flex items-center justify-center min-h-96">
                <div className="text-center">
                  <div className="text-5xl mb-4 animate-bounce">🍳</div>
                  <p className="text-gray-700 dark:text-gray-300 font-semibold text-lg">
                    Cooking up recipes for you...
                  </p>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                    Matching your ingredients and preferences
                  </p>
                </div>
              </div>
            )}

            {/* Recipe Cards */}
            {!loading && recipes.length > 0 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                    🍽 {recipes.length} Recipe{recipes.length > 1 ? 's' : ''} Found
                  </h2>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    Based on your ingredients & preferences
                  </span>
                </div>

                {recipes.map((recipe, idx) => (
                  <div
                    key={idx}
                    className={`glass-card rounded-2xl overflow-hidden transition-all duration-300 ${
                      expandedRecipe === idx ? 'ring-2 ring-emerald-400' : ''
                    }`}
                  >
                    {/* Card Header */}
                    <button
                      onClick={() => setExpandedRecipe(expandedRecipe === idx ? null : idx)}
                      className="w-full p-6 text-left"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                              {recipe.recipe_name}
                            </h3>
                            <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${getScoreBg(recipe.health_score)}`}>
                              {recipe.health_score}/100
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-400 italic">
                            "{recipe.why_this_recipe}"
                          </p>
                          <div className="flex items-center gap-4 mt-3 text-sm">
                            <span className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                              ⏱ {recipe.prep_time}
                            </span>
                            <span className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                              📊 {recipe.difficulty}
                            </span>
                            <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                              ✓ {recipe.ingredients_used.length} ingredient{recipe.ingredients_used.length !== 1 ? 's' : ''} matched
                            </span>
                          </div>
                        </div>

                        {/* Health Score Circle */}
                        <div className="flex-shrink-0 ml-4">
                          <div className="relative w-16 h-16">
                            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 60 60">
                              <circle cx="30" cy="30" r="26" fill="none" stroke="#e5e7eb" strokeWidth="4" className="dark:stroke-gray-700" />
                              <circle
                                cx="30" cy="30" r="26" fill="none"
                                stroke={getScoreColor(recipe.health_score)}
                                strokeWidth="4"
                                strokeDasharray={`${(recipe.health_score / 100) * 163.4} 163.4`}
                              />
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center">
                              <span className="text-sm font-bold text-gray-900 dark:text-white">{recipe.health_score}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </button>

                    {/* Expanded Details */}
                    {expandedRecipe === idx && (
                      <div className="px-6 pb-6 border-t border-gray-200 dark:border-gray-700 pt-5 space-y-5">
                        {/* Nutrition Highlights */}
                        <div className="flex flex-wrap gap-2">
                          {recipe.nutrition_highlights.map((nh, i) => (
                            <span key={i} className="px-3 py-1.5 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-semibold">
                              ✦ {nh}
                            </span>
                          ))}
                        </div>

                        {/* Ingredients */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-1">
                              <span className="text-green-500">✓</span> Ingredients You Have
                            </h4>
                            <div className="flex flex-wrap gap-1.5">
                              {recipe.ingredients_used.map((ing, i) => (
                                <span key={i} className="px-2.5 py-1 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-lg text-xs font-medium border border-green-200 dark:border-green-800">
                                  {ing}
                                </span>
                              ))}
                              {recipe.ingredients_used.length === 0 && (
                                <span className="text-xs text-gray-400">—</span>
                              )}
                            </div>
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-1">
                              <span className="text-orange-500">○</span> Optional / Extra
                            </h4>
                            <div className="flex flex-wrap gap-1.5">
                              {(recipe.optional_ingredients || []).map((ing, i) => (
                                <span key={i} className="px-2.5 py-1 bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400 rounded-lg text-xs font-medium border border-orange-200 dark:border-orange-800">
                                  {ing}
                                </span>
                              ))}
                            </div>
                            {recipe.missing_ingredients?.length > 0 && (
                              <div className="mt-2 flex flex-wrap gap-1.5">
                                {recipe.missing_ingredients.map((ing, i) => (
                                  <span key={i} className="px-2.5 py-1 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg text-xs font-medium border border-red-200 dark:border-red-800">
                                    Need: {ing}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Steps */}
                        <div>
                          <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-1">
                            📝 Steps
                          </h4>
                          <ol className="space-y-2">
                            {recipe.steps.map((step, i) => (
                              <li key={i} className="flex gap-3 text-sm text-gray-700 dark:text-gray-300">
                                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 flex items-center justify-center text-xs font-bold">
                                  {i + 1}
                                </span>
                                <span className="pt-0.5">{step}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default SmartRecipeBuilder;
