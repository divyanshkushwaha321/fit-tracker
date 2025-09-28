// components/Goals/ReminderItem.jsx
import React from 'react';
import { Activity, Utensils, Weight, Flame } from 'lucide-react';

const ReminderItem = ({ reminder, onToggle }) => {
  const getIcon = (type) => {
    switch (type) {
      case 'workout': return Activity;
      case 'meal': return Utensils;
      case 'weight': return Weight;
      case 'water': return Flame;
      default: return Activity;
    }
  };

  const getIconColors = (type) => {
    switch (type) {
      case 'workout': return { bg: 'bg-purple-100', text: 'text-purple-600' };
      case 'meal': return { bg: 'bg-green-100', text: 'text-green-600' };
      case 'weight': return { bg: 'bg-blue-100', text: 'text-blue-600' };
      case 'water': return { bg: 'bg-cyan-100', text: 'text-cyan-600' };
      default: return { bg: 'bg-gray-100', text: 'text-gray-600' };
    }
  };

  const Icon = getIcon(reminder.type);
  const colors = getIconColors(reminder.type);

  return (
    <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
      <div className="flex items-center space-x-3">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${colors.bg}`}>
          <Icon className={`w-4 h-4 ${colors.text}`} />
        </div>
        <div>
          <p className="font-medium text-gray-900">{reminder.title}</p>
          <p className="text-sm text-gray-600">{reminder.time}</p>
        </div>
      </div>
      <label className="relative inline-flex items-center cursor-pointer">
        <input 
          type="checkbox" 
          className="sr-only peer" 
          checked={reminder.enabled}
          onChange={() => onToggle(reminder.id)}
        />
        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
      </label>
    </div>
  );
};

export default ReminderItem;