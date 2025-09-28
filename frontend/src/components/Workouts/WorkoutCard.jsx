// components/Workouts/WorkoutCard.jsx
import React from 'react';
import { Timer } from 'lucide-react';

const WorkoutCard = ({ workout, onStartWorkout }) => {
  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <h4 className="text-lg font-semibold text-gray-900">{workout.name}</h4>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(workout.difficulty)}`}>
          {workout.difficulty}
        </span>
      </div>
      <div className="space-y-2 mb-4">
        {workout.exercises.slice(0, 2).map((exercise, i) => (
          <p key={i} className="text-sm text-gray-600">• {exercise}</p>
        ))}
        {workout.exercises.length > 2 && (
          <p className="text-sm text-gray-500">+ {workout.exercises.length - 2} more</p>
        )}
      </div>
      <div className="flex justify-between items-center">
        <span className="text-sm text-gray-600 flex items-center">
          <Timer className="w-4 h-4 mr-1" />
          {workout.duration}
        </span>
        <button 
          onClick={() => onStartWorkout(workout)}
          className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-purple-700 transition-colors"
        >
          Start Workout
        </button>
      </div>
    </div>
  );
};

export default WorkoutCard;