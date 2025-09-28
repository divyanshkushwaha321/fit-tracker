// components/Goals/GoalCard.jsx
import React from 'react';

const GoalCard = ({ goal, onUpdateGoal }) => {
  const getTypeColor = (type) => {
    switch (type) {
      case 'Weight Loss': return 'bg-blue-100 text-blue-800';
      case 'Cardio': return 'bg-green-100 text-green-800';
      case 'Strength': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="border border-gray-200 rounded-lg p-4">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h4 className="font-medium text-gray-900">{goal.title}</h4>
          <p className="text-sm text-gray-600">{goal.current}</p>
        </div>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(goal.type)}`}>
          {goal.type}
        </span>
      </div>
      <div className="mb-2">
        <div className="flex justify-between items-center mb-1">
          <span className="text-sm text-gray-600">Progress</span>
          <span className="text-sm font-medium text-gray-900">{goal.progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full" 
            style={{ width: `${goal.progress}%` }}
          ></div>
        </div>
      </div>
      <p className="text-sm text-gray-500">Target: {goal.target}</p>
    </div>
  );
};

export default GoalCard;