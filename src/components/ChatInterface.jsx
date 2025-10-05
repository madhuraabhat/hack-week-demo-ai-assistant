// Main chat interface component with input and message display
import React, { useState, useRef, useEffect } from 'react';
import { useChat } from 'ai/react';
import { ChatMessage } from './ChatMessage';

export const ChatInterface = ({ isFullScreen = false }) => {
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const [localMessages, setLocalMessages] = useState([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingMessage, setStreamingMessage] = useState('');

  // Scroll to bottom when new messages arrive
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [localMessages, streamingMessage]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const input = e.target.elements.message.value.trim();
    if (!input) return;

    // Add user message
    const userMessage = { role: 'user', content: input };
    setLocalMessages((prev) => [...prev, userMessage]);
    e.target.reset();

    // Start streaming
    setIsStreaming(true);
    setStreamingMessage('');

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...localMessages, userMessage],
        }),
      });

      if (!response.ok) throw new Error('Failed to get response');

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let accumulatedMessage = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('0:')) {
            const content = line.slice(3, -1); // Remove '0:"' and '"'
            accumulatedMessage += content;
            setStreamingMessage(accumulatedMessage);
          }
        }
      }

      // Add complete assistant message
      setLocalMessages((prev) => [
        ...prev,
        { role: 'assistant', content: accumulatedMessage },
      ]);
      setStreamingMessage('');
    } catch (error) {
      console.error('Chat error:', error);
      setLocalMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'Sorry, I encountered an error. Please try again.' },
      ]);
    } finally {
      setIsStreaming(false);
    }
  };

  return (
    <div className={`flex flex-col ${isFullScreen ? 'h-screen' : 'h-full'} bg-gray-50`}>
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-900">Viva Insights Assistant</h2>
        <p className="text-sm text-gray-600 mt-1">
          Ask me about Copilot dashboard, metrics, reports, and features
        </p>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        {localMessages.length === 0 && !streamingMessage && (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="bg-white rounded-full p-6 shadow-lg mb-4">
              <svg
                className="w-12 h-12 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Welcome! How can I help?</h3>
            <p className="text-sm text-gray-600 max-w-md mb-6">
              I can help you understand the Copilot dashboard, explain metrics, guide you through features, and answer questions about reports.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl">
              {[
                'What is the Copilot adoption rate?',
                'How do I navigate the dashboard?',
                'Explain the activation steps',
                'What reports are available?',
              ].map((suggestion, i) => (
                <button
                  key={i}
                  onClick={() => {
                    if (inputRef.current) {
                      inputRef.current.value = suggestion;
                      inputRef.current.form.requestSubmit();
                    }
                  }}
                  className="text-left px-4 py-3 bg-white border border-gray-200 rounded-lg hover:border-blue-400 hover:shadow-md transition-all text-sm text-gray-700"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        {localMessages.map((msg, index) => (
          <ChatMessage
            key={index}
            message={msg.content}
            isUser={msg.role === 'user'}
          />
        ))}

        {streamingMessage && (
          <ChatMessage message={streamingMessage} isUser={false} />
        )}

        {isStreaming && !streamingMessage && (
          <div className="flex justify-start mb-4">
            <div className="bg-white rounded-lg px-4 py-3 shadow-sm border border-gray-200">
              <div className="flex space-x-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="bg-white border-t border-gray-200 px-6 py-4">
        <form onSubmit={handleSubmit} className="flex gap-3">
          <input
            ref={inputRef}
            type="text"
            name="message"
            placeholder="Ask a question..."
            disabled={isStreaming}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
          />
          <button
            type="submit"
            disabled={isStreaming}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
};
