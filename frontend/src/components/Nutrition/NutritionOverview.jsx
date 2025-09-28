// components/Nutrition/NutritionOverview.jsx
import React from 'react';

const NutritionOverview = ({ nutrition }) => {
  const nutrients = [
    { label: "Calories", value: nutrition.calories, goal: "2,000", color: "orange" },
    { label: "Protein", value: nutrition.protein, goal: "120g", color: "blue" },
    { label: "Carbs", value: nutrition.carbs, goal: "250g", color: "green" },
    { label: "Fat", value: nutrition.fat, goal: "65g", color: "purple" }
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Today's Nutrition</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {nutrients.map((nutrient, idx) => (
          <div key={idx} className="text-center">
            <div className={`w-16 h-16 mx-auto mb-2 rounded-full bg-${nutrient.color}-100 flex items-center justify-center`}>
              <span className={`text-lg font-bold text-${nutrient.color}-600`}>{nutrient.value}</span>
            </div>
            <p className="text-sm font-medium text-gray-900">{nutrient.label}</p>
            <p className="text-xs text-gray-500">of {nutrient.goal}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NutritionOverview;
