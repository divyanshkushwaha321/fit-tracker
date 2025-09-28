// components/Dashboard/Dashboard.jsx
import React from 'react';
import { Plus, Flame, Activity, Weight, Award, Dumbbell, Apple } from 'lucide-react';
import StatsCard from './StatsCard';

const Dashboard = () => {
  const mockWorkouts = [
    { id: 1, name: "Push Day", exercises: 8, duration: "45 min", calories: 320, date: "Today" },
    { id: 2, name: "Leg Day", exercises: 6, duration: "60 min", calories: 450, date: "Yesterday" },
    { id: 3, name: "Cardio", exercises: 3, duration: "30 min", calories: 280, date: "2 days ago" }
  ];

  const mockMeals = [
    { id: 1, type: "Breakfast", name: "Oatmeal with berries", calories: 320, time: "8:00 AM" },
    { id: 2, type: "Lunch", name: "Grilled chicken salad", calories: 450, time: "1:00 PM" },
    { id: 3, type: "Dinner", name: "Salmon with quinoa", calories: 520, time: "7:00 PM" }
  ];

  const statsData = [
    { title: "Today's Calories", value: "1,290", subtitle: "↗ 2,000 goal", icon: Flame, iconColor: "text-orange-600", iconBgColor: "bg-orange-100" },
    { title: "Workouts", value: "3", subtitle: "This week", icon: Activity, iconColor: "text-purple-600", iconBgColor: "bg-purple-100" },
    { title: "Weight", value: "72.5", subtitle: "↘ -0.5 kg", icon: Weight, iconColor: "text-blue-600", iconBgColor: "bg-blue-100" },
    { title: "Streak", value: "12", subtitle: "Days", icon: Award, iconColor: "text-yellow-600", iconBgColor: "bg-yellow-100" }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
        <div className="flex space-x-3">
          <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg hover:shadow-md transition-all">
            <Plus className="w-4 h-4 inline mr-2" />
            Log Workout
          </button>
          <button className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-4 py-2 rounded-lg hover:shadow-md transition-all">
            <Plus className="w-4 h-4 inline mr-2" />
            Log Meal
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsData.map((stat, idx) => (
          <StatsCard key={idx} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Workouts */}
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Workouts</h3>
            <button className="text-purple-600 text-sm hover:underline">View all</button>
          </div>
          <div className="space-y-3">
            {mockWorkouts.slice(0, 3).map((workout) => (
              <div key={workout.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <Dumbbell className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{workout.name}</p>
                    <p className="text-sm text-gray-600">{workout.exercises} exercises • {workout.duration}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{workout.calories} cal</p>
                  <p className="text-xs text-gray-500">{workout.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Today's Meals */}
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Today's Meals</h3>
            <button className="text-green-600 text-sm hover:underline">View all</button>
          </div>
          <div className="space-y-3">
            {mockMeals.map((meal) => (
              <div key={meal.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <Apple className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{meal.name}</p>
                    <p className="text-sm text-gray-600">{meal.type} • {meal.time}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{meal.calories} cal</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;