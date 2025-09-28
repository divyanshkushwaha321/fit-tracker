// components/Progress/MeasurementTracker.jsx
import React from 'react';

const MeasurementTracker = () => {
  const measurements = [
    { name: "Chest", current: "98 cm", change: "+2 cm" },
    { name: "Waist", current: "82 cm", change: "-3 cm" },
    { name: "Arms", current: "35 cm", change: "+1 cm" },
    { name: "Thighs", current: "58 cm", change: "0 cm" }
  ];

  const getChangeColor = (change) => {
    if (change.includes('+')) return 'text-green-600';
    if (change.includes('-')) return 'text-red-600';
    return 'text-gray-500';
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Body Measurements</h3>
      <div className="space-y-4">
        {measurements.map((measurement, idx) => (
          <div key={idx} className="flex justify-between items-center p-3 border border-gray-200 rounded-lg">
            <span className="text-gray-700">{measurement.name}</span>
            <div className="text-right">
              <span className="font-medium text-gray-900">{measurement.current}</span>
              <span className={`ml-2 text-sm ${getChangeColor(measurement.change)}`}>
                {measurement.change}
              </span>
            </div>
          </div>
        ))}
      </div>
      <button className="w-full mt-4 px-4 py-2 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 transition-colors">
        Update Measurements
      </button>
    </div>
  );
};

export default MeasurementTracker;