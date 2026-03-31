from flask import Blueprint, jsonify, request
from models.nutrition import Nutrition
from utils.ai_handler import get_nutrition_tips, get_personalized_suggestions, analyze_food_health_score, generate_smart_recipes

api = Blueprint('api', __name__)

@api.route('/nutrition', methods=['GET'])
def get_nutrition():
    food_item = request.args.get('food_item')
    if not food_item:
        return jsonify({'error': 'Food item is required'}), 400
    
    mock_data = {
        'food_item': food_item,
        'calories': 200,
        'protein': 10,
        'carbohydrates': 30,
        'fats': 5
    }
    
    return jsonify(mock_data), 200

@api.route('/nutrition', methods=['POST'])
def add_nutrition():
    data = request.get_json()
    if not data or 'food_item' not in data:
        return jsonify({'error': 'Food item is required'}), 400
    
    nutrition = Nutrition(food_item=data['food_item'], calories=data.get('calories', 0),
                          protein=data.get('protein', 0), carbohydrates=data.get('carbohydrates', 0),
                          fats=data.get('fats', 0))
    
    return jsonify({'message': 'Nutrition data added', 'food_item': nutrition.food_item}), 201

@api.route('/tips', methods=['GET'])
def get_tips():
    tips = get_nutrition_tips()
    return jsonify({'tips': tips})

@api.route('/suggestions', methods=['GET'])
def get_suggestions():
    suggestions = get_personalized_suggestions()
    return jsonify({'suggestions': suggestions})

@api.route('/food-scan', methods=['POST'])
def food_scan():
    """
    Analyze a food product and return health score with detailed insights
    Expected JSON payload:
    {
        "product_name": "Product Name",
        "ingredients": "ingredient1, ingredient2, ...",
        "nutritional_values": {
            "calories": 100,
            "protein": 5,
            "carbs": 20,
            "fats": 2,
            "sugar": 5,
            "sodium": 100
        },
        "additives": "additive1, additive2, ..."
    }
    """
    data = request.get_json()
    
    if not data or 'product_name' not in data:
        return jsonify({'error': 'Product name is required'}), 400
    
    try:
        result = analyze_food_health_score(data)
        return jsonify(result), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500


# Demo product database — maps common barcodes to product info for demo purposes
DEMO_PRODUCTS = {
    # Milk variants
    '4902505001710': {
        'product_name': 'Amul Taaza Toned Milk',
        'ingredients': 'Toned milk, vitamin A, vitamin D',
        'calories': 120, 'protein': 6.0, 'carbs': 10.0, 'fats': 3.0,
        'sugar': 10.0, 'sodium': 100, 'additives': '', 'brand': 'Amul',
    },
    '8901030793615': {
        'product_name': 'Mother Dairy Full Cream Milk',
        'ingredients': 'Full cream milk, vitamin A, vitamin D',
        'calories': 150, 'protein': 6.5, 'carbs': 10.0, 'fats': 6.0,
        'sugar': 10.0, 'sodium': 110, 'additives': '', 'brand': 'Mother Dairy',
    },
    # Biscuits
    '8901063083554': {
        'product_name': 'Parle-G Gold Biscuits',
        'ingredients': 'Wheat flour, sugar, edible vegetable oil, milk solids, invert syrup, leavening agents, salt',
        'calories': 460, 'protein': 6.5, 'carbs': 70.0, 'fats': 16.0,
        'sugar': 26.0, 'sodium': 340, 'additives': 'E500ii, E503ii', 'brand': 'Parle',
    },
    '7622210449283': {
        'product_name': 'Oreo Original Cookies',
        'ingredients': 'Wheat flour, sugar, palm oil, cocoa powder, high fructose corn syrup, leavening agents, salt, soy lecithin, vanillin',
        'calories': 480, 'protein': 4.5, 'carbs': 69.0, 'fats': 20.0,
        'sugar': 36.0, 'sodium': 430, 'additives': 'E322, E500ii, vanillin', 'brand': 'Cadbury Oreo',
    },
    # Chocolates
    '7622300489434': {
        'product_name': 'Cadbury Dairy Milk Chocolate',
        'ingredients': 'Sugar, cocoa butter, milk solids, cocoa solids, emulsifiers E442 E476, vegetable fat',
        'calories': 534, 'protein': 7.0, 'carbs': 57.0, 'fats': 30.0,
        'sugar': 54.0, 'sodium': 180, 'additives': 'E442, E476', 'brand': 'Cadbury',
    },
    '8000500310427': {
        'product_name': 'Ferrero Rocher',
        'ingredients': 'Milk chocolate, hazelnuts, sugar, palm oil, wheat flour, whey powder, cocoa, soy lecithin, vanillin',
        'calories': 576, 'protein': 8.0, 'carbs': 47.0, 'fats': 39.5,
        'sugar': 40.0, 'sodium': 80, 'additives': 'E322, vanillin', 'brand': 'Ferrero',
    },
    # Chicken / Meat
    '0021130099999': {
        'product_name': 'Fresh Chicken Breast',
        'ingredients': 'Chicken breast meat',
        'calories': 165, 'protein': 31.0, 'carbs': 0.0, 'fats': 3.6,
        'sugar': 0.0, 'sodium': 74, 'additives': '', 'brand': 'Fresh Farms',
    },
    '8901058853100': {
        'product_name': 'Licious Chicken Sausages',
        'ingredients': 'Chicken meat, water, salt, spices, sugar, preservatives, stabilisers, smoke flavouring',
        'calories': 250, 'protein': 12.0, 'carbs': 8.0, 'fats': 18.0,
        'sugar': 3.0, 'sodium': 820, 'additives': 'E250, E301, E451, smoke flavouring', 'brand': 'Licious',
    },
    # Beverages
    '5449000000996': {
        'product_name': 'Coca-Cola Classic',
        'ingredients': 'Carbonated water, sugar, caramel colour, phosphoric acid, natural flavours, caffeine',
        'calories': 139, 'protein': 0.0, 'carbs': 35.0, 'fats': 0.0,
        'sugar': 35.0, 'sodium': 45, 'additives': 'E150d, E338, caffeine', 'brand': 'Coca-Cola',
    },
    '8901262150019': {
        'product_name': 'Tropicana Orange Juice',
        'ingredients': '100% orange juice from concentrate, vitamin C',
        'calories': 110, 'protein': 2.0, 'carbs': 25.0, 'fats': 0.0,
        'sugar': 22.0, 'sodium': 0, 'additives': '', 'brand': 'Tropicana',
    },
    # Snacks
    '8901491101394': {
        'product_name': 'Lay\'s Classic Salted Chips',
        'ingredients': 'Potatoes, vegetable oil, salt',
        'calories': 536, 'protein': 6.0, 'carbs': 52.0, 'fats': 34.0,
        'sugar': 0.5, 'sodium': 600, 'additives': '', 'brand': 'Lay\'s',
    },
    '8901725183288': {
        'product_name': 'Maggi 2-Minute Noodles',
        'ingredients': 'Wheat flour, palm oil, salt, sugar, onion powder, spices, flavour enhancers E627 E631, garlic powder, turmeric',
        'calories': 390, 'protein': 8.5, 'carbs': 53.0, 'fats': 15.0,
        'sugar': 2.0, 'sodium': 1060, 'additives': 'E627, E631, E150c', 'brand': 'Nestle Maggi',
    },
    # Healthy items
    '8901030797903': {
        'product_name': 'Saffola Oats',
        'ingredients': '100% natural whole grain oats',
        'calories': 370, 'protein': 13.0, 'carbs': 62.0, 'fats': 7.0,
        'sugar': 1.0, 'sodium': 5, 'additives': '', 'brand': 'Saffola',
    },
    '0123456789012': {
        'product_name': 'Greek Yogurt Natural',
        'ingredients': 'Pasteurized milk, live active cultures (L. bulgaricus, S. thermophilus)',
        'calories': 100, 'protein': 17.0, 'carbs': 6.0, 'fats': 0.7,
        'sugar': 4.0, 'sodium': 60, 'additives': '', 'brand': 'Epigamia',
    },
}

# List for random fallback when scanned barcode isn't in the DB
import random
DEMO_PRODUCT_LIST = list(DEMO_PRODUCTS.values())


@api.route('/barcode-lookup', methods=['POST'])
def barcode_lookup():
    """
    Look up product information by barcode.
    Uses a built-in demo product database.
    """
    data = request.get_json()

    if not data or 'barcode' not in data:
        return jsonify({'error': 'Barcode is required'}), 400

    barcode = str(data.get('barcode', '')).strip()

    # Exact match in demo database
    if barcode in DEMO_PRODUCTS:
        product = DEMO_PRODUCTS[barcode].copy()
        product['barcode'] = barcode
        return jsonify(product), 200

    # For demo: return a random product so scans always show something
    product = random.choice(DEMO_PRODUCT_LIST).copy()
    product['barcode'] = barcode
    return jsonify(product), 200


@api.route('/recipe-builder', methods=['POST'])
def recipe_builder():
    """
    Generate smart recipes based on user's ingredients, goal, time, and diet.
    """
    data = request.get_json()

    if not data or not data.get('ingredients'):
        return jsonify({'error': 'At least one ingredient is required'}), 400

    try:
        result = generate_smart_recipes(data)
        return jsonify(result), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500