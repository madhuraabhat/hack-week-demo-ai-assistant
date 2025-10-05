// Component to render individual chat messages with markdown support
import React from 'react';
import ReactMarkdown from 'react-markdown';

export const ChatMessage = ({ message, isUser }) => {
  // Pre-process message to ensure proper markdown formatting
  const processedMessage = isUser ? message : message
    .replace(/###\s*/g, '\n### ') // Ensure ### has space after it
    .replace(/##\s*/g, '\n## ')   // Ensure ## has space after it
    .replace(/(\d+)\.\s+/g, '\n$1. ') // Ensure numbered lists have newlines
    .replace(/-\s+/g, '\n- ')     // Ensure bullet points have newlines
    .trim();

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div
        className={`max-w-[80%] rounded-lg px-4 py-3 ${
          isUser
            ? 'bg-blue-600 text-white'
            : 'bg-white text-gray-800 shadow-sm border border-gray-200'
        }`}
      >
        {isUser ? (
          <p className="text-sm whitespace-pre-wrap">{message}</p>
        ) : (
          <div className="prose prose-sm max-w-none prose-headings:mt-4 prose-headings:mb-2 prose-p:my-2 prose-ul:my-2 prose-ol:my-2 prose-li:my-1">
            <ReactMarkdown
              components={{
                h1: ({ children }) => <h1 className="text-lg font-bold text-gray-900 mt-4 mb-2 first:mt-0">{children}</h1>,
                h2: ({ children }) => <h2 className="text-base font-semibold text-gray-900 mt-4 mb-2 first:mt-0">{children}</h2>,
                h3: ({ children }) => <h3 className="text-sm font-semibold text-gray-800 mt-3 mb-1.5 first:mt-0">{children}</h3>,
                p: ({ children }) => <p className="text-sm text-gray-800 my-2 leading-relaxed">{children}</p>,
                ul: ({ children }) => <ul className="list-disc pl-5 my-3 space-y-1.5">{children}</ul>,
                ol: ({ children }) => <ol className="list-decimal pl-5 my-3 space-y-1.5">{children}</ol>,
                li: ({ children }) => <li className="text-sm text-gray-800 leading-relaxed">{children}</li>,
                strong: ({ children }) => <strong className="font-semibold text-gray-900">{children}</strong>,
                code: ({ children }) => (
                  <code className="bg-gray-100 text-blue-600 px-1.5 py-0.5 rounded text-xs font-mono">
                    {children}
                  </code>
                ),
                br: () => <br className="my-1" />,
              }}
            >
              {processedMessage}
            </ReactMarkdown>
          </div>
        )}
      </div>
    </div>
  );
};
