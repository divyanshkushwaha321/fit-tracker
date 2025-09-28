// components/Nutrition/MealLog.jsx
import React from 'react';
import { Utensils } from 'lucide-react';

const MealLog = ({ meals, onEditMeal }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Today's Meals</h3>
      <div className="space-y-4">
        {meals.map((meal, idx) => (
          <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <Utensils className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900">{meal.type}</h4>
                <div className="text-sm text-gray-600">
                  {meal.items.map((item, i) => (
                    <span key={i}>{item}{i < meal.items.length - 1 ? ", " : ""}</span>
                  ))}
                </div>
                <p className="text-xs text-gray-500">{meal.time}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-medium text-gray-900">{meal.calories} cal</p>
              <button 
                onClick={() => onEditMeal(meal)}
                className="text-xs text-purple-600 hover:underline"
              >
                Edit
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MealLog;