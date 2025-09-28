// components/Community/CommunityView.jsx
import React from 'react';
import { Plus } from 'lucide-react';
import ActivityPost from './ActivityPost';
import ChallengeCard from './ChallengeCard';

const CommunityView = () => {
  const activityFeed = [
    {
      id: 1,
      user: "Sarah Johnson",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      action: "completed a workout",
      details: "Push Day - 45 minutes, 320 calories burned",
      time: "2 hours ago",
      likes: 12,
      comments: 3
    },
    {
      id: 2,
      user: "Mike Chen",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      action: "reached a milestone",
      details: "Lost 5kg! Halfway to my goal 🎯",
      time: "4 hours ago",
      likes: 24,
      comments: 8
    },
    {
      id: 3,
      user: "Emma Davis",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      action: "shared a recipe",
      details: "High-protein overnight oats - perfect post-workout meal!",
      time: "6 hours ago",
      likes: 18,
      comments: 5
    }
  ];

  const challenges = [
    {
      id: 1,
      title: "30-Day Plank Challenge",
      participants: 156,
      timeLeft: "12 days left",
      progress: 60,
      joined: true
    },
    {
      id: 2,
      title: "10K Steps Daily",
      participants: 89,
      timeLeft: "5 days left",
      progress: 80,
      joined: false
    },
    {
      id: 3,
      title: "Hydration Hero",
      participants: 203,
      timeLeft: "18 days left",
      progress: 45,
      joined: true
    },
    {
      id: 4,
      title: "Strength Building",
      participants: 67,
      timeLeft: "25 days left",
      progress: 30,
      joined: false
    }
  ];

  const friends = [
    { id: 1, name: "Sarah Johnson", status: "Just finished a workout!", online: true },
    { id: 2, name: "Mike Chen", status: "On a 5-day streak!", online: true },
    { id: 3, name: "Emma Davis", status: "Trying new recipes", online: false },
    { id: 4, name: "John Smith", status: "Rest day today", online: false }
  ];

  const leaderboard = [
    { rank: 1, name: "You", points: 850, badge: "🥇" },
    { rank: 2, name: "Sarah Johnson", points: 820, badge: "🥈" },
    { rank: 3, name: "Mike Chen", points: 795, badge: "🥉" },
    { rank: 4, name: "Emma Davis", points: 760, badge: "" },
    { rank: 5, name: "John Smith", points: 720, badge: "" }
  ];

  const handleShareProgress = () => {
    console.log('Share progress clicked');
  };

  const handleLike = (postId) => {
    console.log('Like post:', postId);
  };

  const handleComment = (postId) => {
    console.log('Comment on post:', postId);
  };

  const handleShare = (postId) => {
    console.log('Share post:', postId);
  };

  const handleJoinChallenge = (challenge) => {
    console.log('Join challenge:', challenge);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Community</h2>
        <button 
          onClick={handleShareProgress}
          className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg hover:shadow-md transition-all"
        >
          <Plus className="w-4 h-4 inline mr-2" />
          Share Progress
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Activity Feed */}
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Activity Feed</h3>
            <div className="space-y-6">
              {activityFeed.map((post) => (
                <ActivityPost 
                  key={post.id}
                  post={post}
                  onLike={handleLike}
                  onComment={handleComment}
                  onShare={handleShare}
                />
              ))}
            </div>
          </div>

          {/* Challenges */}
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Community Challenges</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {challenges.map((challenge) => (
                <ChallengeCard 
                  key={challenge.id}
                  challenge={challenge}
                  onJoinChallenge={handleJoinChallenge}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Friends */}
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Friends</h3>
            <div className="space-y-3">
              {friends.map((friend) => (
                <div key={friend.id} className="flex items-center space-x-3">
                  <div className="relative">
                    <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
                    {friend.online && (
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{friend.name}</p>
                    <p className="text-sm text-gray-600">{friend.status}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 py-2 px-4 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 transition-colors">
              Find Friends
            </button>
          </div>

          {/* Leaderboard */}
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Leaderboard</h3>
            <div className="space-y-3">
              {leaderboard.map((user) => (
                <div key={user.rank} className={`flex items-center justify-between p-2 rounded-lg ${
                  user.name === 'You' ? 'bg-purple-50 border border-purple-200' : ''
                }`}>
                  <div className="flex items-center space-x-3">
                    <span className="w-6 text-sm font-medium text-gray-600">#{user.rank}</span>
                    <span className="text-sm font-medium text-gray-900">{user.name}</span>
                    <span className="text-sm">{user.badge}</span>
                  </div>
                  <span className="text-sm font-medium text-purple-600">{user.points}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunityView;