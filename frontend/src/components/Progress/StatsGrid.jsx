// components/Progress/StatsGrid.jsx
import React from 'react';

const StatsGrid = ({ title, stats }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      <div className="space-y-4">
        {stats.map((stat, idx) => (
          <div key={idx} className={`flex justify-between items-center p-3 rounded-lg ${stat.bgColor}`}>
            <span className="text-gray-700">{stat.label}</span>
            <span className={`font-bold ${stat.textColor}`}>{stat.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsGrid;
