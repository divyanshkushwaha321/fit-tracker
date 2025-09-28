// components/Workouts/WorkoutsView.jsx
import React, { useState } from 'react';
import { Plus, Search, Filter, Activity, Timer } from 'lucide-react';
import WorkoutCard from './WorkoutCard';

const WorkoutsView = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const mockWorkouts = [
    { id: 1, name: "Push Day", exercises: 8, duration: "45 min", calories: 320, date: "Today" },
    { id: 2, name: "Leg Day", exercises: 6, duration: "60 min", calories: 450, date: "Yesterday" },
    { id: 3, name: "Cardio", exercises: 3, duration: "30 min", calories: 280, date: "2 days ago" }
  ];

  const workoutTemplates = [
    { 
      name: "Push Day", 
      exercises: ["Bench Press", "Shoulder Press", "Tricep Dips"], 
      duration: "45 min", 
      difficulty: "Intermediate" 
    },
    { 
      name: "Pull Day", 
      exercises: ["Pull-ups", "Rows", "Bicep Curls"], 
      duration: "50 min", 
      difficulty: "Intermediate" 
    },
    { 
      name: "Leg Day", 
      exercises: ["Squats", "Deadlifts", "Lunges"], 
      duration: "60 min", 
      difficulty: "Advanced" 
    },
    { 
      name: "Cardio HIIT", 
      exercises: ["Burpees", "Mountain Climbers", "Jump Squats"], 
      duration: "30 min", 
      difficulty: "Beginner" 
    }
  ];

  const handleStartWorkout = (workout) => {
    console.log('Starting workout:', workout);
    // Add logic to start workout
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Workouts</h2>
        <div className="flex space-x-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search workouts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
          <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            <Filter className="w-4 h-4" />
            <span>Filter</span>
          </button>
          <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg hover:shadow-md transition-all">
            <Plus className="w-4 h-4 inline mr-2" />
            New Workout
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pre-defined Workouts */}
        <div className="lg:col-span-2">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Workouts</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {workoutTemplates.map((workout, idx) => (
              <WorkoutCard 
                key={idx} 
                workout={workout} 
                onStartWorkout={handleStartWorkout}
              />
            ))}
          </div>
        </div>

        {/* Workout History */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-4">
            <div className="space-y-4">
              {mockWorkouts.map((workout) => (
                <div key={workout.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                      <Activity className="w-4 h-4 text-purple-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">{workout.name}</p>
                      <p className="text-xs text-gray-600">{workout.date}</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600">{workout.calories} cal</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkoutsView;