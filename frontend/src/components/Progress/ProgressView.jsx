// components/Progress/ProgressView.jsx
import React, { useState } from 'react';
import ProgressChart from './ProgressChart';
import StatsGrid from './StatsGrid';
import MeasurementTracker from './MeasurementTracker';

const ProgressView = () => {
  const [timeRange, setTimeRange] = useState('Week');

  const workoutStats = [
    { label: "Total Workouts", value: "24", bgColor: "bg-purple-50", textColor: "text-purple-600" },
    { label: "Calories Burned", value: "8,450", bgColor: "bg-blue-50", textColor: "text-blue-600" },
    { label: "Active Days", value: "18/30", bgColor: "bg-green-50", textColor: "text-green-600" },
    { label: "Avg Duration", value: "45 min", bgColor: "bg-orange-50", textColor: "text-orange-600" }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Progress</h2>
        <div className="flex space-x-2">
          {['Week', 'Month', 'Year'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                timeRange === range 
                  ? 'bg-purple-100 text-purple-700' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ProgressChart title="Weight Progress" type="weight" />
        <StatsGrid title="Workout Stats" stats={workoutStats} />
        <ProgressChart title="Calorie Balance" type="calories" />
        <MeasurementTracker />
      </div>
    </div>
  );
};

export default ProgressView;
