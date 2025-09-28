// components/Nutrition/NutritionView.jsx
import React from 'react';
import { Plus } from 'lucide-react';
import NutritionOverview from './NutritionOverview';
import MealLog from './MealLog';

const NutritionView = () => {
  const mockNutrition = {
    calories: "1,290",
    protein: "45g",
    carbs: "150g",
    fat: "35g"
  };

  const mockMeals = [
    { 
      type: "Breakfast", 
      items: ["Oatmeal with berries", "Greek yogurt"], 
      calories: 320, 
      time: "8:00 AM" 
    },
    { 
      type: "Lunch", 
      items: ["Grilled chicken salad", "Whole grain bread"], 
      calories: 450, 
      time: "1:00 PM" 
    },
    { 
      type: "Snack", 
      items: ["Apple with almond butter"], 
      calories: 180, 
      time: "3:30 PM" 
    },
    { 
      type: "Dinner", 
      items: ["Salmon with quinoa", "Steamed broccoli"], 
      calories: 520, 
      time: "7:00 PM" 
    }
  ];

  const dailyGoals = [
    { name: "Calories", current: 1290, goal: 2000, unit: "cal" },
    { name: "Water", current: 6, goal: 8, unit: "glasses" },
    { name: "Protein", current: 45, goal: 120, unit: "g" }
  ];

  const quickAddItems = ["Apple", "Banana", "Protein Shake", "Almonds", "Water"];

  const handleAddMeal = () => {
    console.log('Add meal clicked');
  };

  const handleEditMeal = (meal) => {
    console.log('Edit meal:', meal);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Nutrition</h2>
        <button 
          onClick={handleAddMeal}
          className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-4 py-2 rounded-lg hover:shadow-md transition-all"
        >
          <Plus className="w-4 h-4 inline mr-2" />
          Add Meal
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <NutritionOverview nutrition={mockNutrition} />
          <MealLog meals={mockMeals} onEditMeal={handleEditMeal} />
        </div>

        {/* Nutrition Goals & Quick Add */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Daily Goals</h3>
            <div className="space-y-4">
              {dailyGoals.map((goal, idx) => (
                <div key={idx}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-gray-700">{goal.name}</span>
                    <span className="text-sm text-gray-600">{goal.current}/{goal.goal} {goal.unit}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full" 
                      style={{ width: `${Math.min((goal.current / goal.goal) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Add</h3>
            <div className="space-y-2">
              {quickAddItems.map((item, idx) => (
                <button 
                  key={idx} 
                  className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  + {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NutritionView;