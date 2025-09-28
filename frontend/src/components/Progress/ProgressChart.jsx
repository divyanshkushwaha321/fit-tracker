// components/Progress/ProgressChart.jsx
import React from 'react';
import { BarChart3, TrendingUp } from 'lucide-react';

const ProgressChart = ({ title, type = 'weight', data = [] }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center mb-4">
        <div className="text-center text-gray-500">
          {type === 'weight' ? (
            <BarChart3 className="w-12 h-12 mx-auto mb-2 opacity-50" />
          ) : (
            <TrendingUp className="w-12 h-12 mx-auto mb-2 opacity-50" />
          )}
          <p>{title} chart would be displayed here</p>
        </div>
      </div>
      
      {type === 'weight' && (
        <div className="flex justify-between items-center">
          <div className="text-center">
            <p className="text-sm text-gray-600">Current</p>
            <p className="text-xl font-bold text-gray-900">72.5 kg</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600">Goal</p>
            <p className="text-xl font-bold text-gray-900">70.0 kg</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600">Change</p>
            <p className="text-xl font-bold text-green-600">-2.5 kg</p>
          </div>
        </div>
      )}
      
      {type === 'calories' && (
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-green-50 rounded-lg">
            <p className="text-sm text-gray-600">Avg Intake</p>
            <p className="text-lg font-bold text-green-600">1,850 cal</p>
          </div>
          <div className="text-center p-3 bg-orange-50 rounded-lg">
            <p className="text-sm text-gray-600">Avg Burned</p>
            <p className="text-lg font-bold text-orange-600">380 cal</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProgressChart;
