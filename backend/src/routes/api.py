from flask import Blueprint, jsonify, request
from models.nutrition import Nutrition
from utils.ai_handler import get_nutrition_tips, get_personalized_suggestions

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