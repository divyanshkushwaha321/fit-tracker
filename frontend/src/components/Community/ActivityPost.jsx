// components/Community/ActivityPost.jsx
import React from 'react';
import { Heart, MessageCircle, Share2 } from 'lucide-react';

const ActivityPost = ({ post, onLike, onComment, onShare }) => {
  return (
    <div className="border-b border-gray-100 pb-6 last:border-b-0">
      <div className="flex items-start space-x-3">
        <img 
          src={post.avatar} 
          alt={post.user}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-1">
            <span className="font-medium text-gray-900">{post.user}</span>
            <span className="text-gray-600">{post.action}</span>
            <span className="text-sm text-gray-500">• {post.time}</span>
          </div>
          <p className="text-gray-700 mb-3">{post.details}</p>
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => onLike(post.id)}
              className="flex items-center space-x-1 text-gray-600 hover:text-red-600 transition-colors"
            >
              <Heart className="w-4 h-4" />
              <span className="text-sm">{post.likes}</span>
            </button>
            <button 
              onClick={() => onComment(post.id)}
              className="flex items-center space-x-1 text-gray-600 hover:text-blue-600 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="text-sm">{post.comments}</span>
            </button>
            <button 
              onClick={() => onShare(post.id)}
              className="flex items-center space-x-1 text-gray-600 hover:text-purple-600 transition-colors"
            >
              <Share2 className="w-4 h-4" />
              <span className="text-sm">Share</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityPost;
