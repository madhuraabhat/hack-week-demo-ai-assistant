# Viva Insights AI Assistant - Setup Documentation

## Overview

This document explains how the AI assistant was built for the Viva Insights application. The assistant helps users understand and navigate the Copilot dashboard, reports, metrics, and features through natural language conversations.

## Architecture

### Technology Stack

- **Frontend Framework**: React 18.2.0
- **AI SDK**: Vercel AI SDK v3.4 (not v5 as specified)
- **Azure OpenAI**: GPT-4o model via openai-edge
- **Markdown Rendering**: react-markdown 9.0.1
- **Routing**: react-router-dom 6.26.0
- **Build Tool**: Vite 4.0.0
- **Styling**: TailwindCSS 3.0.0

### Component Structure

```
src/
├── components/
│   ├── ChatMessage.jsx       # Individual message display with markdown
│   ├── ChatInterface.jsx     # Main chat UI (input, messages, streaming)
│   └── ChatSidecar.jsx       # Floating sidecar panel
├── api/
│   └── chat.js              # Azure OpenAI API handler (reference)
├── ChatPage.jsx             # Full-screen chat page
├── IndexPage.jsx            # Main dashboard (updated with chat integration)
└── main.jsx                 # App entry point with routing
vite-plugin-api.js           # Custom Vite plugin for API handling
```

## Implementation Details

### 1. Azure OpenAI Integration

#### Environment Variables (`.env.local`)
```bash
AZURE_OPENAI_KEY=<your-key>
AZURE_OPENAI_ENDPOINT=https://your-resource.cognitiveservices.azure.com/
AZURE_OPENAI_DEPLOYMENT=gpt-4o
```

#### API Configuration
- **Endpoint**: Azure Cognitive Services OpenAI endpoint
- **API Version**: 2024-08-01-preview
- **Model**: GPT-4o deployment
- **Streaming**: Enabled for real-time responses
- **Max Tokens**: 800 (concise responses)
- **Temperature**: 0.7 (balanced creativity)

### 2. Knowledge Base

The AI assistant has a comprehensive system prompt covering:

#### **Copilot Dashboard Metrics**
- Copilot adoption rate calculation
- Activation steps (licenses → assignments → active users)
- Dashboard tabs (Readiness, Adoption, Impact, Learning)

#### **Metric Definitions**
- Active Copilot users (28-day activity window)
- Licensed employees
- Teams/Outlook/Chat user counts

#### **Dashboard Features**
- Navigation via sidebar
- Report search functionality
- Tab-based views

#### **Value Propositions**
- Meetings: 3.8x faster summaries
- Emails: 64% less processing time
- Teams chat: 86% easier catch-up

### 3. Streaming Implementation

The chat uses **server-sent events (SSE)** for real-time streaming:

```javascript
// Frontend: ChatInterface.jsx
const response = await fetch('/api/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ messages: [...localMessages, userMessage] }),
});

const reader = response.body.getReader();
const decoder = new TextDecoder();
let accumulatedMessage = '';

while (true) {
  const { done, value } = await reader.read();
  if (done) break;
  
  const chunk = decoder.decode(value);
  // Parse and display streaming content
  accumulatedMessage += content;
  setStreamingMessage(accumulatedMessage);
}
```

### 4. Two-View Implementation

#### **Sidecar Panel** (`ChatSidecar.jsx`)
- Floating button in bottom-right corner
- Slides in as 384px (w-96) panel from right
- Overlays current view with z-index: 50
- Close button to dismiss
- Maintains chat state while open

#### **Full-Screen Page** (`ChatPage.jsx`)
- Dedicated route at `/chat`
- Full viewport height layout
- Back navigation to dashboard
- Optimal for extended conversations

### 5. Markdown Formatting

Uses `react-markdown` with custom component mapping:

```javascript
<ReactMarkdown
  components={{
    h1: ({ children }) => <h1 className="text-lg font-bold">{children}</h1>,
    h2: ({ children }) => <h2 className="text-base font-semibold">{children}</h2>,
    ul: ({ children }) => <ul className="list-disc pl-5 space-y-1">{children}</ul>,
    // ... more custom components
  }}
>
  {message}
</ReactMarkdown>
```

Supports:
- **Headings** (H1, H2, H3)
- **Lists** (ordered and unordered)
- **Bold/Italic** text
- **Inline code** blocks

### 6. API Middleware (Vite Plugin)

Custom Vite plugin (`vite-plugin-api.js`) handles `/api/chat` endpoint:

```javascript
export default function apiPlugin() {
  return {
    name: 'api-plugin',
    configureServer(server) {
      server.middlewares.use('/api/chat', async (req, res) => {
        // Load .env.local
        // Parse request body
        // Call Azure OpenAI
        // Stream response back to client
      });
    },
  };
}
```

**Why a custom plugin?**
- Vite doesn't support API routes out-of-the-box like Next.js
- Avoids need for separate backend server
- Reads `.env.local` directly during development
- Handles streaming responses properly

## Setup Instructions

### Prerequisites
- Node.js 16+ installed
- Azure OpenAI resource with GPT-4o deployment
- Valid Azure OpenAI API key

### Step 1: Install Dependencies

```bash
npm install
```

**Key packages installed:**
- `ai@3.4.0` - Vercel AI SDK for streaming
- `openai-edge@1.2.2` - Edge-compatible OpenAI client
- `react-markdown@9.0.1` - Markdown rendering
- `react-router-dom@6.26.0` - Client-side routing

### Step 2: Configure Environment Variables

Create `.env.local` in project root:

```bash
AZURE_OPENAI_KEY=<your-api-key>
AZURE_OPENAI_ENDPOINT=https://<your-resource>.cognitiveservices.azure.com/
AZURE_OPENAI_DEPLOYMENT=gpt-4o
```

### Step 3: Start Development Server

```bash
npm run dev
```

The app will open at `http://localhost:5173`

### Step 4: Test the AI Assistant

#### **Sidecar Panel:**
1. Click the floating blue chat button (bottom-right)
2. Panel slides in from right side
3. Try sample questions or type your own
4. Click X to close panel

#### **Full-Screen Chat:**
1. Click "AI Assistant" button in top-right corner
2. Opens dedicated `/chat` page
3. Use "Back to Dashboard" to return

## Usage Examples

### Sample Questions

```
✓ "What is the Copilot adoption rate?"
✓ "How do I navigate the dashboard?"
✓ "Explain the activation steps"
✓ "What reports are available?"
✓ "What metrics are shown on the dashboard?"
✓ "How can Copilot help with meetings?"
```

### Expected Response Format

```markdown
## Copilot Adoption Rate

The **Copilot adoption rate** shows the percentage of licensed users actively using Copilot.

### Calculation
- **Formula**: (Active users / Licensed employees) × 100
- **Current rate**: 64% in your dashboard

### What counts as "active"?
- Users who used Copilot features in the **past 28 days**
```

## Key Features

### ✅ Real-Time Streaming
- Responses appear word-by-word as they're generated
- Provides immediate feedback
- Better user experience for longer responses

### ✅ Markdown Formatting
- Headings organize information
- Lists make steps clear
- Bold text emphasizes key points
- Inline code for metric names

### ✅ Context-Aware
- Knows about your dashboard structure
- Understands metric definitions
- Can explain navigation steps
- References actual data from your app

### ✅ Conversation Memory
- Maintains chat history in current session
- Can reference previous questions
- Builds on context from earlier messages

### ✅ Dual Access Modes
- **Sidecar**: Quick questions while viewing dashboard
- **Full-screen**: Extended conversations and detailed help

## Troubleshooting

### Issue: "Failed to process chat request"

**Cause**: Azure OpenAI credentials invalid or endpoint unreachable

**Solution**:
1. Verify `.env.local` has correct values
2. Check API key hasn't expired
3. Ensure deployment name matches your Azure resource
4. Test endpoint manually with curl

### Issue: Chat button not appearing

**Cause**: Component not imported or routing issue

**Solution**:
1. Check `IndexPage.jsx` imports `ChatSidecar`
2. Verify `react-router-dom` is installed
3. Check browser console for errors

### Issue: Markdown not rendering

**Cause**: `react-markdown` not installed or CSS conflict

**Solution**:
1. Run `npm install react-markdown@9.0.1`
2. Check TailwindCSS typography plugin
3. Verify custom component mappings in `ChatMessage.jsx`

### Issue: Streaming not working

**Cause**: Vite plugin not loaded or API endpoint issue

**Solution**:
1. Verify `vite-plugin-api.js` exists
2. Check `vite.config.js` includes the plugin
3. Restart dev server (`npm run dev`)
4. Check network tab for `/api/chat` requests

## Production Deployment

### Build for Production

```bash
npm run build
```

### Environment Variables in Production

Set these environment variables in your hosting platform:
- `AZURE_OPENAI_KEY`
- `AZURE_OPENAI_ENDPOINT`
- `AZURE_OPENAI_DEPLOYMENT`

### API Handling in Production

The Vite plugin approach works for **development only**. For production:

**Option 1: Serverless Functions**
- Deploy `api/chat.js` as serverless function (Vercel, Netlify, Azure Functions)
- Update fetch URL in `ChatInterface.jsx`

**Option 2: Dedicated Backend**
- Create Express.js server with `/api/chat` endpoint
- Deploy backend separately
- Update frontend to call backend URL

**Option 3: Edge Functions**
- Use Vercel Edge Functions or Cloudflare Workers
- Handles streaming natively
- Low latency

## Security Considerations

### ⚠️ API Key Protection

**Current setup (development):**
- `.env.local` not committed to Git
- Vite plugin reads from server-side only

**Production:**
- Never expose Azure OpenAI key in client-side code
- Use backend/serverless functions to proxy requests
- Implement rate limiting
- Add authentication if needed

### Content Filtering

Azure OpenAI includes built-in content filtering:
- Harmful content detection
- PII redaction
- Configurable safety levels

### Rate Limiting

Consider implementing:
- Per-user message limits
- Cooldown between requests
- Cost monitoring alerts

## Customization Guide

### Update Knowledge Base

Edit system prompt in `vite-plugin-api.js`:

```javascript
const SYSTEM_PROMPT = `
Your custom knowledge here...
`;
```

### Change Styling

Modify Tailwind classes in components:
- `ChatMessage.jsx` - Message bubbles
- `ChatInterface.jsx` - Chat layout
- `ChatSidecar.jsx` - Panel size/position

### Add New Features

**Chat History Persistence:**
```javascript
// Save to localStorage
localStorage.setItem('chatHistory', JSON.stringify(messages));

// Load on mount
useEffect(() => {
  const saved = localStorage.getItem('chatHistory');
  if (saved) setLocalMessages(JSON.parse(saved));
}, []);
```

**Voice Input:**
```javascript
// Use Web Speech API
const recognition = new webkitSpeechRecognition();
recognition.onresult = (event) => {
  const transcript = event.results[0][0].transcript;
  // Send to chat
};
```

## Performance Optimization

### Current Optimizations
- ✅ Streaming reduces perceived latency
- ✅ Markdown parsed client-side
- ✅ Chat state managed locally (no server state)
- ✅ Lazy loading not needed (small bundle)

### Future Improvements
- Implement message pagination for long conversations
- Add response caching for common questions
- Optimize markdown rendering with memoization
- Use React.lazy() for ChatPage if bundle grows

## Cost Management

### Azure OpenAI Pricing
- GPT-4o: ~$0.03 per 1K input tokens, ~$0.06 per 1K output tokens
- 800 max tokens = ~$0.05 per response
- Monitor usage in Azure portal

### Optimization Tips
1. **Reduce max_tokens** to 500 if responses too long
2. **Cache common responses** on backend
3. **Implement user quotas** (e.g., 50 messages/day)
4. **Use cheaper models** for simple queries (GPT-3.5-turbo)

## Maintenance

### Regular Updates
- Update AI SDK: `npm update ai`
- Check Azure OpenAI API version for new features
- Review and update knowledge base monthly
- Monitor user feedback for improvements

### Monitoring
- Track error rates in browser console
- Monitor Azure OpenAI usage/costs
- Collect user satisfaction metrics
- Log common questions for knowledge base updates

## Support & Resources

### Documentation Links
- [Vercel AI SDK](https://sdk.vercel.ai/docs)
- [Azure OpenAI Service](https://learn.microsoft.com/en-us/azure/ai-services/openai/)
- [React Markdown](https://github.com/remarkjs/react-markdown)
- [Vite Plugin API](https://vitejs.dev/guide/api-plugin.html)

### Common Issues
- Check GitHub issues for known problems
- Azure status page for service outages
- Browser console for client-side errors
- Network tab for API failures

---

## Summary

The AI assistant provides users with instant, context-aware help for navigating the Viva Insights dashboard. By leveraging Azure OpenAI's GPT-4o model with streaming responses and markdown formatting, users get clear, structured answers to their questions in real-time through both a convenient sidecar panel and a dedicated full-screen experience.

**Built by**: Following the requirements specification
**Date**: October 2025
**Version**: 1.0.0
