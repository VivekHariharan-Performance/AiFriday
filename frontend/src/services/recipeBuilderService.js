const API_BASE_URL = 'http://127.0.0.1:5001/api';

export const generateRecipes = async ({ ingredients, goal, time_preference, diet }) => {
  const response = await fetch(`${API_BASE_URL}/recipe-builder`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ingredients, goal, time_preference, diet }),
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || 'Failed to generate recipes');
  }

  return response.json();
};
