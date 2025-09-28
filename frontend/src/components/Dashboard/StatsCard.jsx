// components/Dashboard/StatsCard.jsx
import React from 'react';

const StatsCard = ({ title, value, subtitle, icon: Icon, iconColor, iconBgColor }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          <p className={`text-xs ${subtitle.includes('↗') ? 'text-green-600' : subtitle.includes('↘') ? 'text-green-600' : 'text-blue-600'}`}>
            {subtitle}
          </p>
        </div>
        <div className={`w-12 h-12 ${iconBgColor} rounded-full flex items-center justify-center`}>
          <Icon className={`w-6 h-6 ${iconColor}`} />
        </div>
      </div>
    </div>
  );
};

export default StatsCard;