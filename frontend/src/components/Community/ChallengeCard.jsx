// components/Community/ChallengeCard.jsx
import React from 'react';

const ChallengeCard = ({ challenge, onJoinChallenge }) => {
  return (
    <div className="border border-gray-200 rounded-lg p-4">
      <h4 className="font-medium text-gray-900 mb-2">{challenge.title}</h4>
      <p className="text-sm text-gray-600 mb-2">{challenge.participants} participants</p>
      <div className="mb-3">
        <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
          <div 
            className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full" 
            style={{ width: `${challenge.progress}%` }}
          ></div>
        </div>
        <div className="flex justify-between text-xs text-gray-500">
          <span>{challenge.progress}% complete</span>
          <span>{challenge.timeLeft}</span>
        </div>
      </div>
      <button 
        onClick={() => onJoinChallenge(challenge)}
        className={`w-full py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
          challenge.joined 
            ? 'bg-green-100 text-green-800 hover:bg-green-200'
            : 'bg-purple-600 text-white hover:bg-purple-700'
        }`}
      >
        {challenge.joined ? 'Joined' : 'Join Challenge'}
      </button>
    </div>
  );
};

export default ChallengeCard;