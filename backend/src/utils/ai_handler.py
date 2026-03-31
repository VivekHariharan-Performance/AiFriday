def analyze_nutrition_data(user_input):
    # Placeholder function for analyzing nutrition data using AI algorithms
    # This function will take user input and return recommendations based on nutritional analysis
    recommendations = "Based on your input, here are some nutrition recommendations."
    return recommendations

def get_nutritional_info(food_item):
    # Placeholder function for fetching nutritional information for a specific food item
    # This function will return a dictionary with nutritional values
    nutritional_info = {
        "calories": 100,
        "protein": 5,
        "carbohydrates": 20,
        "fats": 2
    }
    return nutritional_info

def generate_meal_plan(user_preferences):
    # Placeholder function for generating a meal plan based on user preferences
    # This function will return a list of meal suggestions
    meal_plan = ["Grilled chicken salad", "Quinoa and black bean bowl", "Fruit smoothie"]
    return meal_plan

def get_nutrition_tips():
    # Function to get nutrition tips
    tips = [
        "Drink plenty of water throughout the day",
        "Include fruits and vegetables in every meal",
        "Choose whole grains over refined grains",
        "Eat lean proteins",
        "Limit processed foods and added sugars"
    ]
    return tips

def get_personalized_suggestions():
    # Function to get personalized suggestions
    suggestions = [
        "Try a Mediterranean diet for better heart health",
        "Increase your fiber intake gradually",
        "Don't skip breakfast - it's important for metabolism",
        "Eat smaller, more frequent meals",
        "Plan your meals in advance"
    ]
    return suggestions

def analyze_food_health_score(product_data):
    """
    Analyze a food product and generate a comprehensive health score (0-100)
    and detailed nutritional insights.
    
    Parameters:
    product_data (dict): Contains product_name, ingredients, nutritional_values, additives
    
    Returns:
    dict: Health score, rating, summary, positives, concerns, and recommendation
    """
    product_name = product_data.get('product_name', 'Unknown Product')
    ingredients = product_data.get('ingredients', '')
    nutritional_values = product_data.get('nutritional_values', {})
    additives = product_data.get('additives', '')
    
    # Initialize score
    score = 50  # Start with baseline of 50
    concerns = []
    positives = []
    
    # Extract nutritional values
    calories = nutritional_values.get('calories')
    protein = nutritional_values.get('protein')
    carbs = nutritional_values.get('carbs')
    fats = nutritional_values.get('fats')
    sugar = nutritional_values.get('sugar')
    sodium = nutritional_values.get('sodium')
    
    # ===== SUGAR ANALYSIS =====
    if sugar is not None:
        if sugar <= 5:
            positives.append("Low sugar content")
            score += 10
        elif sugar <= 15:
            score += 5
        elif sugar >= 25:
            concerns.append("High sugar content - may contribute to health issues")
            score -= 15
        else:
            concerns.append("Moderate to high sugar levels")
            score -= 8
    
    # ===== SODIUM ANALYSIS =====
    if sodium is not None:
        if sodium <= 200:
            positives.append("Low sodium levels")
            score += 8
        elif sodium >= 600:
            concerns.append("High sodium content - exceeds recommended limits")
            score -= 12
        else:
            score -= 3
    
    # ===== FAT ANALYSIS =====
    if fats is not None:
        if fats <= 3:
            positives.append("Low fat content")
            score += 7
        elif fats >= 15:
            concerns.append("High fat content - may be high in saturated fats")
            score -= 10
    
    # ===== PROTEIN ANALYSIS =====
    if protein is not None:
        if protein >= 10:
            positives.append("Good protein content")
            score += 8
        elif protein >= 5:
            positives.append("Decent protein levels")
            score += 4
    
    # ===== CALORIES ANALYSIS =====
    if calories is not None:
        if calories <= 100:
            positives.append("Low calorie option")
            score += 5
        elif calories >= 400:
            concerns.append("High calories per serving")
            score -= 5
    
    # ===== INGREDIENT QUALITY ANALYSIS =====
    ingredients_lower = ingredients.lower()
    
    # Positive ingredients
    good_ingredients = ['whole grain', 'whole wheat', 'natural', 'organic', 'fiber', 'vitamin', 'mineral']
    good_count = sum(1 for ing in good_ingredients if ing in ingredients_lower)
    if good_count > 0:
        positives.append("Contains natural and whole grain ingredients")
        score += 8
    
    # Negative ingredients
    bad_ingredients = ['refined', 'artificial', 'processed', 'hydrogenated', 'corn syrup', 'bleached']
    bad_count = sum(1 for ing in bad_ingredients if ing in ingredients_lower)
    if bad_count > 0:
        concerns.append("Contains refined or processed ingredients")
        score -= 10
    
    # ===== ADDITIVES ANALYSIS =====
    additives_lower = additives.lower()
    
    harmful_additives = ['bha', 'bht', 'tbhq', 'msg', 'artificial colors', 'artificial flavors', 'high fructose']
    additive_count = sum(1 for additive in harmful_additives if additive in additives_lower)
    
    if additive_count > 0:
        concerns.append(f"Contains {additive_count} potentially harmful additives or preservatives")
        score -= (additive_count * 5)
    elif additives_lower and additives != '':
        concerns.append("Contains additives or preservatives")
        score -= 3
    
    # ===== PROCESSING LEVEL ANALYSIS =====
    # If we have many artificial/refined ingredients, it's highly processed
    if bad_count >= 2 or additive_count >= 2:
        concerns.append("Product is highly processed")
        score -= 5
    elif bad_count == 1 or additive_count == 1:
        concerns.append("Product is moderately processed")
        score -= 2
    else:
        positives.append("Minimally processed product")
        score += 5
    
    # ===== CARBS ANALYSIS =====
    if carbs is not None:
        if carbs >= 40:
            concerns.append("High carbohydrate content")
            score -= 5
        elif carbs >= 20:
            score -= 2
    
    # Clamp score between 0 and 100
    score = max(0, min(100, score))
    
    # Determine rating based on score
    if score >= 90:
        rating = "Excellent"
    elif score >= 70:
        rating = "Good"
    elif score >= 50:
        rating = "Moderate"
    elif score >= 30:
        rating = "Poor"
    else:
        rating = "Very Poor"
    
    # Generate summary based on rating and concerns
    if rating == "Excellent":
        summary = f"{product_name} is a very healthy choice with minimal processing and excellent nutritional profile. Great for regular consumption."
    elif rating == "Good":
        summary = f"{product_name} is generally healthy with mostly positive nutritional aspects. Suitable for regular consumption with variety."
    elif rating == "Moderate":
        summary = f"{product_name} has both positive and concerning aspects. It's okay for occasional consumption as part of a balanced diet."
    elif rating == "Poor":
        summary = f"{product_name} has multiple health concerns including high levels of problematic nutrients or additives. Limit consumption."
    else:  # Very Poor
        summary = f"{product_name} is highly processed with significant health concerns. Consider avoiding or limiting consumption."
    
    # Generate recommendation
    if rating == "Excellent":
        recommendation = "You can enjoy this product regularly as part of a healthy diet. It's a nutritious choice!"
    elif rating == "Good":
        recommendation = "This is a good choice for regular consumption. Include it in your balanced diet."
    elif rating == "Moderate":
        recommendation = "Consume occasionally as part of a varied diet. Balance with healthier alternatives when possible."
    elif rating == "Poor":
        recommendation = "Consider limiting your consumption. Look for healthier alternatives with better nutritional profiles."
    else:  # Very Poor
        recommendation = "It's best to avoid this product or consume very rarely. Seek healthier alternatives."
    
    # Ensure we have at least some items in positives
    if not positives:
        positives = ["Product information recorded"]
    
    # Ensure we have some concerns to report
    if not concerns:
        concerns = ["No major concerns identified"]
    
    return {
        "product_name": product_name,
        "health_score": score,
        "rating": rating,
        "summary": summary,
        "positives": positives,
        "concerns": concerns,
        "recommendation": recommendation
    }


# ==================== SMART RECIPE BUILDER ====================

import random
import math

# Comprehensive recipe knowledge base
RECIPE_DATABASE = [
    # ---- Egg-based ----
    {
        "recipe_name": "Spinach & Egg Scramble",
        "key_ingredients": ["eggs", "spinach"],
        "optional_ingredients": ["salt", "pepper", "butter", "garlic"],
        "diet": ["Veg", "No restriction"],
        "goal": ["High Protein", "Low Calorie", "Balanced"],
        "time_minutes": 8,
        "difficulty": "Easy",
        "steps": [
            "Heat a non-stick pan over medium heat with a little butter or oil",
            "Add chopped spinach and sauté for 1 minute until wilted",
            "Crack eggs into the pan and scramble gently",
            "Season with salt and pepper",
            "Serve hot — optionally on toast"
        ],
        "nutrition_highlights": ["High in protein", "Rich in iron from spinach", "Low calorie"],
        "why_this_recipe": "Quick, protein-packed breakfast that uses your ingredients perfectly"
    },
    {
        "recipe_name": "Egg & Veggie Toast",
        "key_ingredients": ["eggs", "bread"],
        "optional_ingredients": ["butter", "tomato", "salt", "pepper"],
        "diet": ["Veg", "No restriction"],
        "goal": ["Balanced", "High Protein"],
        "time_minutes": 10,
        "difficulty": "Easy",
        "steps": [
            "Toast the bread slices until golden",
            "Fry or poach eggs in a non-stick pan",
            "Place eggs on toast",
            "Season with salt, pepper, and optional sliced tomato",
            "Serve immediately"
        ],
        "nutrition_highlights": ["Good balance of carbs and protein", "Quick energy boost", "Filling meal"],
        "why_this_recipe": "A classic, simple meal that's both filling and nutritious"
    },
    {
        "recipe_name": "Veggie Omelette",
        "key_ingredients": ["eggs", "onion"],
        "optional_ingredients": ["bell pepper", "tomato", "cheese", "salt", "pepper", "oil"],
        "diet": ["Veg", "No restriction"],
        "goal": ["High Protein", "Low Calorie", "Balanced"],
        "time_minutes": 12,
        "difficulty": "Easy",
        "steps": [
            "Beat eggs in a bowl with salt and pepper",
            "Dice onion and any available vegetables",
            "Heat oil in a non-stick pan over medium heat",
            "Sauté veggies for 2 minutes",
            "Pour beaten eggs over the veggies",
            "Cook on low heat until set, fold in half",
            "Serve with toast if available"
        ],
        "nutrition_highlights": ["High protein", "Loaded with vitamins", "Low carb option"],
        "why_this_recipe": "Versatile, high-protein meal you can customize with what you have"
    },
    # ---- Rice-based ----
    {
        "recipe_name": "Quick Veggie Fried Rice",
        "key_ingredients": ["rice"],
        "optional_ingredients": ["onion", "garlic", "carrot", "soy sauce", "oil", "eggs", "peas"],
        "diet": ["Veg", "Vegan", "No restriction"],
        "goal": ["Balanced"],
        "time_minutes": 15,
        "difficulty": "Easy",
        "steps": [
            "Use leftover or pre-cooked rice (day-old rice works best)",
            "Heat oil in a wok or large pan over high heat",
            "Add diced onion, garlic, and any chopped veggies — stir‑fry 2 min",
            "Push veggies to the side, scramble an egg if using",
            "Add rice and toss everything together",
            "Season with soy sauce and a pinch of salt",
            "Stir‑fry for 2–3 more minutes and serve hot"
        ],
        "nutrition_highlights": ["Good source of carbohydrates", "Fiber from vegetables", "Balanced macros"],
        "why_this_recipe": "Uses leftover rice brilliantly — filling and customizable"
    },
    {
        "recipe_name": "One-Pot Lemon Rice",
        "key_ingredients": ["rice", "lemon"],
        "optional_ingredients": ["turmeric", "peanuts", "curry leaves", "mustard seeds", "oil", "salt"],
        "diet": ["Veg", "Vegan", "No restriction"],
        "goal": ["Balanced", "Low Calorie"],
        "time_minutes": 20,
        "difficulty": "Easy",
        "steps": [
            "Cook rice and let it cool slightly",
            "Heat oil, add mustard seeds and peanuts — let them splutter",
            "Add turmeric and cooked rice, mix well",
            "Squeeze fresh lemon juice over the rice",
            "Season with salt and toss gently",
            "Garnish with curry leaves and serve"
        ],
        "nutrition_highlights": ["Vitamin C from lemon", "Healthy fats from peanuts", "Light and digestible"],
        "why_this_recipe": "A tangy, light meal that's easy on the stomach and full of flavor"
    },
    # ---- Chicken-based ----
    {
        "recipe_name": "Simple Grilled Chicken Breast",
        "key_ingredients": ["chicken"],
        "optional_ingredients": ["lemon", "garlic", "olive oil", "salt", "pepper", "herbs"],
        "diet": ["No restriction"],
        "goal": ["High Protein", "Low Calorie"],
        "time_minutes": 20,
        "difficulty": "Easy",
        "steps": [
            "Season chicken breast with salt, pepper, and a squeeze of lemon",
            "Add minced garlic and a drizzle of olive oil",
            "Let it marinate for 5 minutes",
            "Heat a grill pan or skillet over medium-high heat",
            "Cook chicken for 5–6 minutes per side until fully cooked",
            "Let it rest for 2 minutes before slicing",
            "Serve with a side salad or steamed veggies"
        ],
        "nutrition_highlights": ["Very high protein", "Low fat", "Minimal carbs"],
        "why_this_recipe": "The gold standard for high-protein, clean eating — simple and effective"
    },
    {
        "recipe_name": "Chicken Stir-Fry",
        "key_ingredients": ["chicken", "onion"],
        "optional_ingredients": ["bell pepper", "soy sauce", "garlic", "ginger", "oil", "rice"],
        "diet": ["No restriction"],
        "goal": ["High Protein", "Balanced"],
        "time_minutes": 18,
        "difficulty": "Easy",
        "steps": [
            "Cut chicken into bite-sized strips",
            "Slice onion and any available vegetables",
            "Heat oil in a wok or large pan over high heat",
            "Add chicken strips — cook 4–5 minutes until golden",
            "Add onion and veggies, stir-fry for 2–3 minutes",
            "Season with soy sauce, salt, and pepper",
            "Serve over rice if available"
        ],
        "nutrition_highlights": ["High protein", "Rich in vitamins from vegetables", "Balanced meal option"],
        "why_this_recipe": "Fast, flexible, and packed with protein — perfect weeknight dinner"
    },
    {
        "recipe_name": "Chicken Salad Bowl",
        "key_ingredients": ["chicken", "lettuce"],
        "optional_ingredients": ["tomato", "cucumber", "lemon", "olive oil", "salt", "pepper"],
        "diet": ["No restriction"],
        "goal": ["Low Calorie", "High Protein"],
        "time_minutes": 15,
        "difficulty": "Easy",
        "steps": [
            "Grill or pan-sear chicken breast with salt and pepper",
            "Let chicken rest, then slice into strips",
            "Chop lettuce, tomato, and cucumber",
            "Arrange greens in a bowl, top with chicken",
            "Drizzle with lemon juice and olive oil",
            "Season to taste and serve"
        ],
        "nutrition_highlights": ["Very low calorie", "High protein", "Loaded with fiber and vitamins"],
        "why_this_recipe": "Light yet satisfying — ideal for calorie-conscious protein lovers"
    },
    # ---- Oats-based ----
    {
        "recipe_name": "Overnight Oats",
        "key_ingredients": ["oats", "milk"],
        "optional_ingredients": ["honey", "banana", "berries", "chia seeds", "nuts"],
        "diet": ["Veg", "No restriction"],
        "goal": ["Balanced", "High Protein"],
        "time_minutes": 5,
        "difficulty": "Easy",
        "steps": [
            "Combine oats and milk in a jar or container (1:1 ratio)",
            "Add a drizzle of honey if desired",
            "Stir well, cover, and refrigerate overnight",
            "In the morning, top with sliced banana, berries, or nuts",
            "Enjoy cold or microwave for 1 minute if you prefer warm"
        ],
        "nutrition_highlights": ["Rich in fiber", "Sustained energy release", "Heart-healthy whole grains"],
        "why_this_recipe": "Zero morning effort — prep tonight, eat a healthy breakfast tomorrow"
    },
    {
        "recipe_name": "Savory Oats Porridge",
        "key_ingredients": ["oats"],
        "optional_ingredients": ["onion", "tomato", "spinach", "turmeric", "salt", "pepper", "oil"],
        "diet": ["Veg", "Vegan", "No restriction"],
        "goal": ["Low Calorie", "Balanced"],
        "time_minutes": 12,
        "difficulty": "Easy",
        "steps": [
            "Heat oil in a pan, sauté chopped onion until soft",
            "Add diced tomato and spinach, cook 2 minutes",
            "Add oats and 1.5 cups water",
            "Season with turmeric, salt, and pepper",
            "Cook for 3–4 minutes, stirring occasionally",
            "Serve hot — great for a savory breakfast"
        ],
        "nutrition_highlights": ["High fiber", "Low calorie", "Good source of iron"],
        "why_this_recipe": "A warm, savory twist on oats — filling without the calories"
    },
    # ---- Bread/Toast-based ----
    {
        "recipe_name": "Avocado Toast",
        "key_ingredients": ["bread", "avocado"],
        "optional_ingredients": ["lemon", "salt", "pepper", "chili flakes", "eggs"],
        "diet": ["Veg", "Vegan", "No restriction"],
        "goal": ["Balanced", "High Protein"],
        "time_minutes": 7,
        "difficulty": "Easy",
        "steps": [
            "Toast bread slices until golden and crisp",
            "Mash avocado in a bowl with a fork",
            "Add a squeeze of lemon, salt, and pepper",
            "Spread avocado generously on toast",
            "Top with chili flakes or a poached egg if desired"
        ],
        "nutrition_highlights": ["Healthy monounsaturated fats", "Good source of fiber", "Heart-healthy"],
        "why_this_recipe": "Trendy for a reason — healthy fats, fiber, and incredibly satisfying"
    },
    {
        "recipe_name": "Peanut Butter Banana Toast",
        "key_ingredients": ["bread", "banana"],
        "optional_ingredients": ["peanut butter", "honey", "cinnamon", "chia seeds"],
        "diet": ["Veg", "Vegan", "No restriction"],
        "goal": ["Balanced", "High Protein"],
        "time_minutes": 5,
        "difficulty": "Easy",
        "steps": [
            "Toast bread until golden",
            "Spread peanut butter evenly on toast",
            "Slice banana and arrange on top",
            "Drizzle with honey and sprinkle cinnamon",
            "Add chia seeds for extra nutrition"
        ],
        "nutrition_highlights": ["Good protein from peanut butter", "Natural energy from banana", "Healthy fats"],
        "why_this_recipe": "Sweet, filling, and packed with energy — perfect pre-workout snack"
    },
    # ---- Pasta-based ----
    {
        "recipe_name": "Garlic Butter Pasta",
        "key_ingredients": ["pasta"],
        "optional_ingredients": ["garlic", "butter", "olive oil", "chili flakes", "parsley", "cheese"],
        "diet": ["Veg", "No restriction"],
        "goal": ["Balanced"],
        "time_minutes": 18,
        "difficulty": "Easy",
        "steps": [
            "Boil pasta in salted water until al dente, reserve 1/2 cup pasta water",
            "In a pan, melt butter with minced garlic over low heat",
            "Add chili flakes and cook until fragrant (1 minute)",
            "Toss in cooked pasta with a splash of pasta water",
            "Mix well until the sauce coats the pasta",
            "Garnish with parsley and grated cheese"
        ],
        "nutrition_highlights": ["Quick energy from carbs", "Flavorful with minimal ingredients", "Comfort food"],
        "why_this_recipe": "Restaurant-quality taste with pantry staples — ready in under 20 min"
    },
    {
        "recipe_name": "Pasta with Tomato & Spinach",
        "key_ingredients": ["pasta", "tomato", "spinach"],
        "optional_ingredients": ["garlic", "olive oil", "salt", "pepper", "cheese", "basil"],
        "diet": ["Veg", "Vegan", "No restriction"],
        "goal": ["Balanced", "Low Calorie"],
        "time_minutes": 20,
        "difficulty": "Easy",
        "steps": [
            "Cook pasta according to package directions",
            "Heat olive oil, sauté garlic for 30 seconds",
            "Add diced tomatoes, cook until softened (3 min)",
            "Stir in spinach and let it wilt",
            "Season with salt, pepper, and basil",
            "Toss in drained pasta and mix well",
            "Top with cheese if desired"
        ],
        "nutrition_highlights": ["Iron from spinach", "Lycopene from tomatoes", "Balanced macro profile"],
        "why_this_recipe": "Colorful, nutritious, and light — a healthier pasta option"
    },
    # ---- Yogurt-based ----
    {
        "recipe_name": "Greek Yogurt Parfait",
        "key_ingredients": ["yogurt"],
        "optional_ingredients": ["granola", "honey", "berries", "banana", "nuts", "chia seeds"],
        "diet": ["Veg", "No restriction"],
        "goal": ["High Protein", "Balanced"],
        "time_minutes": 5,
        "difficulty": "Easy",
        "steps": [
            "Add a layer of yogurt in a glass or bowl",
            "Top with granola or oats",
            "Add a layer of sliced fruits",
            "Repeat layers",
            "Drizzle with honey and sprinkle nuts on top"
        ],
        "nutrition_highlights": ["Very high in protein", "Probiotics for gut health", "Rich in calcium"],
        "why_this_recipe": "Beautiful, delicious, and incredibly healthy — great for any time of day"
    },
    # ---- Potato-based ----
    {
        "recipe_name": "Masala Mashed Potatoes",
        "key_ingredients": ["potato"],
        "optional_ingredients": ["butter", "milk", "salt", "pepper", "turmeric", "cumin", "green chili"],
        "diet": ["Veg", "No restriction"],
        "goal": ["Balanced"],
        "time_minutes": 20,
        "difficulty": "Easy",
        "steps": [
            "Boil potatoes until soft, drain and peel",
            "Mash potatoes with a fork or masher",
            "Add butter, a splash of milk, and seasonings",
            "Mix in turmeric and cumin for an Indian twist",
            "Heat a pan, temper with cumin seeds and green chili",
            "Pour over mashed potatoes and serve"
        ],
        "nutrition_highlights": ["Good source of potassium", "Energy-dense", "Comfort food with spice benefits"],
        "why_this_recipe": "A healthier, spiced twist on classic mashed potatoes"
    },
    # ---- Dal/Lentil-based ----
    {
        "recipe_name": "Simple Yellow Dal",
        "key_ingredients": ["lentils"],
        "optional_ingredients": ["turmeric", "onion", "tomato", "garlic", "cumin", "salt", "oil", "cilantro"],
        "diet": ["Veg", "Vegan", "No restriction"],
        "goal": ["High Protein", "Low Calorie", "Balanced"],
        "time_minutes": 25,
        "difficulty": "Easy",
        "steps": [
            "Wash lentils and boil with turmeric and salt until soft",
            "In a separate pan, heat oil and add cumin seeds",
            "Add chopped onion and garlic — sauté until golden",
            "Add diced tomato and cook until mushy",
            "Pour this tempering into the cooked dal",
            "Simmer for 5 minutes, garnish with cilantro",
            "Serve with rice or bread"
        ],
        "nutrition_highlights": ["Excellent plant protein", "High in fiber", "Rich in iron and folate"],
        "why_this_recipe": "A protein powerhouse — staple comfort food that's incredibly nutritious"
    },
    # ---- Salad ----
    {
        "recipe_name": "Fresh Garden Salad",
        "key_ingredients": ["lettuce", "tomato", "cucumber"],
        "optional_ingredients": ["onion", "lemon", "olive oil", "salt", "pepper", "feta cheese"],
        "diet": ["Veg", "Vegan", "No restriction"],
        "goal": ["Low Calorie", "Balanced"],
        "time_minutes": 8,
        "difficulty": "Easy",
        "steps": [
            "Wash and chop lettuce, tomato, and cucumber",
            "Slice onion into thin rings",
            "Toss all vegetables in a bowl",
            "Drizzle with olive oil and lemon juice",
            "Season with salt and pepper",
            "Add crumbled feta if desired"
        ],
        "nutrition_highlights": ["Very low calorie", "High in vitamins A, C, K", "Hydrating"],
        "why_this_recipe": "The ultimate low-calorie meal — refreshing, crisp, and vitamin-rich"
    },
    # ---- Smoothie ----
    {
        "recipe_name": "Power Protein Smoothie",
        "key_ingredients": ["banana", "milk"],
        "optional_ingredients": ["peanut butter", "honey", "oats", "cocoa powder", "protein powder"],
        "diet": ["Veg", "No restriction"],
        "goal": ["High Protein", "Balanced"],
        "time_minutes": 5,
        "difficulty": "Easy",
        "steps": [
            "Peel and break banana into chunks",
            "Add banana and milk to a blender",
            "Add a spoonful of peanut butter and honey",
            "Blend until smooth and creamy",
            "Pour into a glass and enjoy immediately"
        ],
        "nutrition_highlights": ["High protein", "Natural energy from banana", "Good post-workout recovery"],
        "why_this_recipe": "Liquid nutrition that tastes like a milkshake — perfect post-workout"
    },
    {
        "recipe_name": "Green Detox Smoothie",
        "key_ingredients": ["spinach", "banana"],
        "optional_ingredients": ["milk", "honey", "ginger", "lemon", "chia seeds"],
        "diet": ["Veg", "Vegan", "No restriction"],
        "goal": ["Low Calorie", "Balanced"],
        "time_minutes": 5,
        "difficulty": "Easy",
        "steps": [
            "Add spinach and banana to a blender",
            "Pour in milk or water",
            "Add a squeeze of lemon and honey",
            "Blend until smooth",
            "Serve immediately for maximum nutrition"
        ],
        "nutrition_highlights": ["Packed with iron and vitamins", "Natural detox", "Low calorie"],
        "why_this_recipe": "Don't let the green color fool you — it's sweet, refreshing, and detoxifying"
    },
    # ---- Paneer/Tofu ----
    {
        "recipe_name": "Pan-Seared Paneer Cubes",
        "key_ingredients": ["paneer"],
        "optional_ingredients": ["oil", "salt", "pepper", "turmeric", "chili powder", "lemon"],
        "diet": ["Veg", "No restriction"],
        "goal": ["High Protein", "Low Calorie"],
        "time_minutes": 10,
        "difficulty": "Easy",
        "steps": [
            "Cut paneer into cubes",
            "Season with turmeric, chili powder, salt, and pepper",
            "Heat oil in a non-stick pan over medium heat",
            "Pan-sear paneer cubes until golden on all sides",
            "Squeeze lemon over the top",
            "Serve as a snack or add to any meal"
        ],
        "nutrition_highlights": ["Very high protein", "Rich in calcium", "Low carb"],
        "why_this_recipe": "Crispy, golden, and packed with protein — versatile and delicious"
    },
]

# Ingredient aliases for fuzzy matching
INGREDIENT_ALIASES = {
    'egg': 'eggs', 'eggs': 'eggs',
    'spinach': 'spinach', 'palak': 'spinach',
    'bread': 'bread', 'toast': 'bread', 'roti': 'bread', 'naan': 'bread',
    'rice': 'rice', 'chawal': 'rice', 'basmati': 'rice',
    'chicken': 'chicken', 'chicken breast': 'chicken', 'chicken thigh': 'chicken',
    'oats': 'oats', 'oatmeal': 'oats', 'rolled oats': 'oats',
    'milk': 'milk', 'dairy milk': 'milk', 'almond milk': 'milk',
    'pasta': 'pasta', 'spaghetti': 'pasta', 'penne': 'pasta', 'macaroni': 'pasta', 'noodles': 'pasta',
    'yogurt': 'yogurt', 'curd': 'yogurt', 'dahi': 'yogurt', 'greek yogurt': 'yogurt',
    'potato': 'potato', 'potatoes': 'potato', 'aloo': 'potato',
    'lentils': 'lentils', 'dal': 'lentils', 'toor dal': 'lentils', 'moong dal': 'lentils',
    'onion': 'onion', 'onions': 'onion', 'pyaaz': 'onion',
    'tomato': 'tomato', 'tomatoes': 'tomato', 'tamatar': 'tomato',
    'banana': 'banana', 'bananas': 'banana', 'kela': 'banana',
    'paneer': 'paneer', 'cottage cheese': 'paneer', 'tofu': 'paneer',
    'lettuce': 'lettuce', 'salad leaves': 'lettuce', 'greens': 'lettuce',
    'cucumber': 'cucumber', 'kheera': 'cucumber',
    'lemon': 'lemon', 'lime': 'lemon', 'nimbu': 'lemon',
    'avocado': 'avocado',
    'peanut butter': 'peanut butter',
    'cheese': 'cheese',
    'butter': 'butter', 'ghee': 'butter',
    'garlic': 'garlic', 'lehsun': 'garlic',
    'ginger': 'ginger', 'adrak': 'ginger',
    'bell pepper': 'bell pepper', 'capsicum': 'bell pepper', 'shimla mirch': 'bell pepper',
    'carrot': 'carrot', 'carrots': 'carrot', 'gajar': 'carrot',
}


def normalize_ingredient(name):
    """Normalize an ingredient name to its canonical form."""
    return INGREDIENT_ALIASES.get(name.lower().strip(), name.lower().strip())


def generate_smart_recipes(data):
    """
    Generate 2-3 healthy recipes based on user's ingredients, goal, time, and diet.
    """
    raw_ingredients = data.get('ingredients', [])
    goal = data.get('goal', 'Balanced')
    time_pref = data.get('time_preference', '20+ min')
    diet = data.get('diet', 'No restriction')

    # Normalize user ingredients
    user_ingredients = set()
    user_ingredient_details = {}
    for ing in raw_ingredients:
        name = ing.get('name', '')
        normalized = normalize_ingredient(name)
        user_ingredients.add(normalized)
        user_ingredient_details[normalized] = {
            'name': name,
            'quantity': ing.get('quantity', ''),
            'unit': ing.get('unit', '')
        }

    # Parse time preference to max minutes
    if '<10' in time_pref or 'under 10' in time_pref.lower():
        max_time = 10
    elif '10-20' in time_pref or '10 to 20' in time_pref.lower():
        max_time = 20
    else:
        max_time = 60

    # Score each recipe
    scored_recipes = []
    for recipe in RECIPE_DATABASE:
        score = 0

        # Diet filter — hard constraint
        if diet != 'No restriction' and diet not in recipe['diet']:
            continue

        # Time filter — hard constraint
        if recipe['time_minutes'] > max_time:
            continue

        # Ingredient match scoring
        recipe_key = set(normalize_ingredient(k) for k in recipe['key_ingredients'])
        matched = recipe_key.intersection(user_ingredients)
        match_ratio = len(matched) / len(recipe_key) if recipe_key else 0

        # Must match at least one key ingredient
        if len(matched) == 0:
            continue

        score += match_ratio * 50  # Up to 50 points for ingredient match

        # Bonus for matching ALL key ingredients
        if match_ratio == 1.0:
            score += 20

        # Goal match
        if goal in recipe['goal']:
            score += 15

        # Prefer faster recipes
        if recipe['time_minutes'] <= 10:
            score += 5
        elif recipe['time_minutes'] <= 15:
            score += 3

        scored_recipes.append((score, recipe, matched))

    # Sort by score descending, take top 3
    scored_recipes.sort(key=lambda x: -x[0])
    top_recipes = scored_recipes[:3]

    # If we don't have enough matches, add some universal fallbacks
    if len(top_recipes) < 2:
        for recipe in RECIPE_DATABASE:
            if len(top_recipes) >= 3:
                break
            if any(r[1]['recipe_name'] == recipe['recipe_name'] for r in top_recipes):
                continue
            if diet != 'No restriction' and diet not in recipe['diet']:
                continue
            if recipe['time_minutes'] <= max_time:
                recipe_key = set(normalize_ingredient(k) for k in recipe['key_ingredients'])
                matched = recipe_key.intersection(user_ingredients)
                top_recipes.append((10, recipe, matched))

    # Build response
    results = []
    for score_val, recipe, matched in top_recipes:
        # Determine health score based on goal alignment and recipe characteristics
        health_score = 70  # base
        if goal in recipe['goal']:
            health_score += 10
        if recipe['time_minutes'] <= 15:
            health_score += 5
        if 'High Protein' in recipe['goal']:
            health_score += 3
        if 'Low Calorie' in recipe['goal']:
            health_score += 4
        # Add some randomness for variety
        health_score = min(98, max(55, health_score + random.randint(-5, 5)))

        # Determine ingredients used vs missing
        recipe_key = set(normalize_ingredient(k) for k in recipe['key_ingredients'])
        used = [user_ingredient_details.get(m, {'name': m})['name'] for m in matched]
        missing = [k for k in recipe['key_ingredients'] if normalize_ingredient(k) not in matched]

        prep_time = f"{recipe['time_minutes']} min"

        results.append({
            "recipe_name": recipe['recipe_name'],
            "health_score": health_score,
            "prep_time": prep_time,
            "difficulty": recipe['difficulty'],
            "ingredients_used": used,
            "missing_ingredients": missing,
            "optional_ingredients": recipe.get('optional_ingredients', []),
            "steps": recipe['steps'],
            "nutrition_highlights": recipe['nutrition_highlights'],
            "why_this_recipe": recipe['why_this_recipe']
        })

    if not results:
        # Absolute fallback — return a couple of simple recipes
        fallbacks = [r for r in RECIPE_DATABASE if diet == 'No restriction' or diet in r['diet']]
        random.shuffle(fallbacks)
        for recipe in fallbacks[:2]:
            results.append({
                "recipe_name": recipe['recipe_name'],
                "health_score": random.randint(65, 85),
                "prep_time": f"{recipe['time_minutes']} min",
                "difficulty": recipe['difficulty'],
                "ingredients_used": [],
                "missing_ingredients": recipe['key_ingredients'],
                "optional_ingredients": recipe.get('optional_ingredients', []),
                "steps": recipe['steps'],
                "nutrition_highlights": recipe['nutrition_highlights'],
                "why_this_recipe": recipe['why_this_recipe']
            })

    return {"recipes": results, "total": len(results)}