// utils/helpers.js - Utility functions
export const formatDate = (date) => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  }).format(new Date(date));
};

export const formatTime = (time) => {
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  }).format(new Date(`2000-01-01 ${time}`));
};

export const calculateCaloriesBurned = (duration, intensity = 'moderate') => {
  const baseRate = {
    low: 4,
    moderate: 6,
    high: 8
  };
  
  return Math.round(duration * baseRate[intensity]);
};

export const getProgressPercentage = (current, goal) => {
  return Math.min(Math.round((current / goal) * 100), 100);
};

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password) => {
  return password.length >= 6;
};