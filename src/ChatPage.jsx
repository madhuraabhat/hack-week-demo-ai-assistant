// Full-screen chat page component
import React from 'react';
import { ChatInterface } from './components/ChatInterface';
import { useNavigate } from 'react-router-dom';

export default function ChatPage() {
  const navigate = useNavigate();

  return (
    <div className="h-screen flex flex-col">
      {/* Navigation bar */}
      <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center shadow-sm">
        <button
          onClick={() => navigate('/')}
          className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span className="text-sm font-medium">Back to Dashboard</span>
        </button>
      </div>

      {/* Chat interface */}
      <ChatInterface isFullScreen={true} />
    </div>
  );
}
