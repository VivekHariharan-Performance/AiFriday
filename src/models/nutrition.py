class Nutrition:
    def __init__(self, food_item, calories, protein, carbohydrates, fats):
        self.food_item = food_item
        self.calories = calories
        self.protein = protein
        self.carbohydrates = carbohydrates
        self.fats = fats

    def validate_nutrition(self):
        if self.calories < 0 or self.protein < 0 or self.carbohydrates < 0 or self.fats < 0:
            raise ValueError("Nutritional values cannot be negative.")

    def __str__(self):
        return f"{self.food_item}: {self.calories} calories, {self.protein}g protein, {self.carbohydrates}g carbohydrates, {self.fats}g fats"

    @classmethod
    def from_dict(cls, data):
        return cls(
            food_item=data.get('food_item'),
            calories=data.get('calories'),
            protein=data.get('protein'),
            carbohydrates=data.get('carbohydrates'),
            fats=data.get('fats')
        )