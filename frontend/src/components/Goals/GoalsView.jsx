// components/Goals/GoalsView.jsx
import React from 'react';
import { Plus, Award, Target } from 'lucide-react';
import GoalCard from './GoalCard';
import ReminderItem from './ReminderItem';

const GoalsView = () => {
  const activeGoals = [
    { 
      id: 1,
      title: "Lose 5kg", 
      progress: 50, 
      target: "March 2025", 
      type: "Weight Loss",
      current: "2.5kg lost"
    },
    { 
      id: 2,
      title: "Run 5K under 25 minutes", 
      progress: 75, 
      target: "February 2025", 
      type: "Cardio",
      current: "Current: 27 min"
    },
    { 
      id: 3,
      title: "Bench Press 80kg", 
      progress: 60, 
      target: "April 2025", 
      type: "Strength",
      current: "Current: 65kg"
    }
  ];

  const achievements = [
    { title: "7-day streak", description: "Completed workouts for 7 consecutive days", date: "2 days ago" },
    { title: "First 5K", description: "Completed your first 5K run", date: "1 week ago" },
    { title: "Consistency Champion", description: "Logged meals for 14 consecutive days", date: "2 weeks ago" }
  ];

  const reminders = [
    { id: 1, title: "Morning Workout", time: "07:00 AM", enabled: true, type: "workout" },
    { id: 2, title: "Lunch Log", time: "01:00 PM", enabled: true, type: "meal" },
    { id: 3, title: "Evening Weigh-in", time: "08:00 PM", enabled: false, type: "weight" },
    { id: 4, title: "Hydration Check", time: "Every 2 hours", enabled: true, type: "water" }
  ];

  const handleAddGoal = () => {
    console.log('Add goal clicked');
  };

  const handleUpdateGoal = (goal) => {
    console.log('Update goal:', goal);
  };

  const handleToggleReminder = (reminderId) => {
    console.log('Toggle reminder:', reminderId);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Goals & Reminders</h2>
        <button 
          onClick={handleAddGoal}
          className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg hover:shadow-md transition-all"
        >
          <Plus className="w-4 h-4 inline mr-2" />
          Add Goal
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Goals */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Active Goals</h3>
            <div className="space-y-4">
              {activeGoals.map((goal) => (
                <GoalCard 
                  key={goal.id} 
                  goal={goal} 
                  onUpdateGoal={handleUpdateGoal}
                />
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Achievements</h3>
            <div className="space-y-3">
              {achievements.map((achievement, idx) => (
                <div key={idx} className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg">
                  <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                    <Award className="w-5 h-5 text-yellow-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{achievement.title}</p>
                    <p className="text-sm text-gray-600">{achievement.description}</p>
                    <p className="text-xs text-gray-500">{achievement.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reminders & Settings */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Daily Reminders</h3>
            <div className="space-y-4">
              {reminders.map((reminder) => (
                <ReminderItem 
                  key={reminder.id}
                  reminder={reminder} 
                  onToggle={handleToggleReminder}
                />
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Motivation</h3>
            <div className="text-center p-6 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Keep Going!</h4>
              <p className="text-sm text-gray-600 mb-4">
                "Success is the sum of small efforts repeated day in and day out."
              </p>
              <div className="text-2xl font-bold text-purple-600">12</div>
              <p className="text-sm text-gray-600">Day Streak</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoalsView;