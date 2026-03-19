const apiUrl = 'http://localhost:3000/api';

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('nutrition-form');
    const resultDiv = document.getElementById('result');
    const tipsContainer = document.getElementById('tips-container');
    const suggestionsContainer = document.getElementById('suggestions-container');

    // Load tips and suggestions on page load
    loadTips();
    loadSuggestions();

    // Handle form submission
    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        try {
            const response = await fetch(`${apiUrl}/nutrition`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const result = await response.json();
            displayResult(result);
            form.reset();
        } catch (error) {
            console.error('Error:', error);
            resultDiv.innerHTML = '<p style="color: red;">An error occurred while adding nutrition data.</p>';
        }
    });

    function displayResult(result) {
        resultDiv.innerHTML = `
            <h2>Nutrition Data Added</h2>
            <p><strong>Food Item:</strong> ${result.food_item}</p>
            <p><strong>Message:</strong> ${result.message}</p>
        `;
    }

    async function loadTips() {
        try {
            const response = await fetch(`${apiUrl}/tips`);
            if (!response.ok) {
                throw new Error('Failed to fetch tips');
            }

            const data = await response.json();
            tipsContainer.innerHTML = data.tips.map(tip => `<li>${tip}</li>`).join('');
        } catch (error) {
            console.error('Error loading tips:', error);
            tipsContainer.innerHTML = '<p style="color: red;">Failed to load tips.</p>';
        }
    }

    async function loadSuggestions() {
        try {
            const response = await fetch(`${apiUrl}/suggestions`);
            if (!response.ok) {
                throw new Error('Failed to fetch suggestions');
            }

            const data = await response.json();
            suggestionsContainer.innerHTML = data.suggestions.map(suggestion => `<li>${suggestion}</li>`).join('');
        } catch (error) {
            console.error('Error loading suggestions:', error);
            suggestionsContainer.innerHTML = '<p style="color: red;">Failed to load suggestions.</p>';
        }
    }
});