# AI Assistant Architecture Diagram

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     Viva Insights App                            │
│                                                                   │
│  ┌────────────────┐                    ┌────────────────┐       │
│  │  IndexPage.jsx │                    │  ChatPage.jsx  │       │
│  │  (Dashboard)   │◄──────────────────►│  (Full-screen) │       │
│  │                │   React Router     │                │       │
│  └────────┬───────┘                    └───────┬────────┘       │
│           │                                    │                 │
│           │  ┌─────────────────────┐          │                 │
│           └─►│  ChatSidecar.jsx    │          │                 │
│              │  (Floating Button)  │          │                 │
│              └──────────┬──────────┘          │                 │
│                         │                     │                 │
│                         └─────────┬───────────┘                 │
│                                   │                             │
│                         ┌─────────▼──────────┐                  │
│                         │ ChatInterface.jsx  │                  │
│                         │  - Input handling  │                  │
│                         │  - Message display │                  │
│                         │  - Streaming logic │                  │
│                         └─────────┬──────────┘                  │
│                                   │                             │
│                                   │ Uses                        │
│                                   │                             │
│                         ┌─────────▼──────────┐                  │
│                         │  ChatMessage.jsx   │                  │
│                         │  - Markdown render │                  │
│                         │  - Styling         │                  │
│                         └────────────────────┘                  │
└───────────────────────────────┬─────────────────────────────────┘
                                │
                                │ POST /api/chat
                                │ { messages: [...] }
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Vite Dev Server                               │
│                                                                   │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  vite-plugin-api.js (Custom Middleware)                    │  │
│  │                                                             │  │
│  │  1. Receives POST /api/chat                                │  │
│  │  2. Reads .env.local credentials                           │  │
│  │  3. Adds system prompt to messages                         │  │
│  │  4. Calls Azure OpenAI                                     │  │
│  │  5. Streams response back to client                        │  │
│  └──────────────────────────┬────────────────────────────────┘  │
└─────────────────────────────┼───────────────────────────────────┘
                              │
                              │ HTTPS POST
                              │ Stream: true
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Azure OpenAI Service                          │
│                                                                   │
│  Endpoint: https://madhuraabhat-my-first-p-resource...          │
│  Deployment: gpt-4o                                              │
│  API Version: 2024-08-01-preview                                 │
│                                                                   │
│  ┌────────────────────────────────────────────────┐             │
│  │  System Prompt (Knowledge Base)                │             │
│  │  - Dashboard metrics                           │             │
│  │  - Navigation guides                           │             │
│  │  - Report descriptions                         │             │
│  │  - Value propositions                          │             │
│  └────────────────────────────────────────────────┘             │
│                                                                   │
│  ┌────────────────────────────────────────────────┐             │
│  │  GPT-4o Model                                  │             │
│  │  - Temperature: 0.7                            │             │
│  │  - Max tokens: 800                             │             │
│  │  - Streaming: enabled                          │             │
│  └────────────────────────────────────────────────┘             │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow

### User Asks Question

```
User Input
    │
    ▼
ChatInterface.jsx
    │
    ├─► Add to localMessages (state)
    │   
    ▼
POST /api/chat
    │
    └─► Body: { messages: [{role: 'user', content: '...'}, ...] }
```

### Streaming Response

```
Azure OpenAI
    │
    ├─► Generates tokens one-by-one
    │
    ▼
Vite Plugin
    │
    ├─► Parses SSE stream
    ├─► Formats as: 0:"content"\n
    │
    ▼
ChatInterface.jsx
    │
    ├─► Reads stream with ReadableStream API
    ├─► Accumulates message content
    ├─► Updates streamingMessage (state)
    │
    ▼
ChatMessage.jsx
    │
    ├─► Renders with ReactMarkdown
    ├─► Applies custom component styles
    │
    ▼
User sees formatted response in real-time
```

## Component Hierarchy

```
App (main.jsx)
│
├─► BrowserRouter
    │
    ├─► Route: "/" 
    │   └─► IndexPage.jsx
    │       ├─► Navbar
    │       ├─► Sidebar
    │       ├─► CopilotDashboard / Reports
    │       ├─► ChatSidecar.jsx
    │       │   └─► ChatInterface.jsx
    │       │       └─► ChatMessage.jsx (multiple)
    │       └─► Full-screen button
    │
    └─► Route: "/chat"
        └─► ChatPage.jsx
            ├─► Navigation bar
            └─► ChatInterface.jsx
                └─► ChatMessage.jsx (multiple)
```

## State Management

```
ChatInterface Component
│
├─► localMessages: Message[]
│   └─► Persisted conversation history
│
├─► streamingMessage: string
│   └─► Currently accumulating response
│
├─► isStreaming: boolean
│   └─► Loading state indicator
│
└─► messagesEndRef: RefObject
    └─► Auto-scroll target
```

## API Request/Response Format

### Request
```json
POST /api/chat
Content-Type: application/json

{
  "messages": [
    { "role": "user", "content": "What is the Copilot adoption rate?" }
  ]
}
```

### Response (Streaming)
```
Content-Type: text/event-stream

0:"##"
0:" Cop"
0:"ilot"
0:" Adopt"
0:"ion Rate\n\n"
0:"The **"
0:"Copilot"
0:" adoption"
...
```

## Environment Variables Flow

```
.env.local (Git ignored)
    │
    ├─► AZURE_OPENAI_KEY=...
    ├─► AZURE_OPENAI_ENDPOINT=...
    └─► AZURE_OPENAI_DEPLOYMENT=...
            │
            ▼
vite-plugin-api.js reads at runtime
            │
            ▼
Used to authenticate with Azure OpenAI
            │
            ▼
Never exposed to client-side code
```

## Deployment Architecture (Production)

```
Client Browser
    │
    ▼
Static Site (CDN)
    │
    ├─► React App Bundle
    │
    ▼
POST /api/chat
    │
    ▼
Serverless Function
(Vercel/Azure/Netlify)
    │
    ├─► Reads env vars from platform
    ├─► Adds system prompt
    │
    ▼
Azure OpenAI Service
    │
    ▼
Streams back to client
```

## Security Layers

```
┌──────────────────────────────────┐
│  Client (Browser)                │
│  - No API keys                   │
│  - Only sends messages           │
└────────────┬─────────────────────┘
             │
             ▼
┌──────────────────────────────────┐
│  Vite Plugin / Serverless        │
│  - Has API keys                  │
│  - Validates requests            │
│  - Rate limiting (optional)      │
└────────────┬─────────────────────┘
             │
             ▼
┌──────────────────────────────────┐
│  Azure OpenAI                    │
│  - Content filtering             │
│  - PII redaction                 │
│  - Usage monitoring              │
└──────────────────────────────────┘
```

## Package Dependencies

```
Application
│
├─► react (UI framework)
├─► react-dom (Rendering)
├─► react-router-dom (Routing)
│
├─► ai@3.4.0 (Streaming utilities)
├─► openai-edge (Azure OpenAI client)
│
├─► react-markdown (Markdown rendering)
│
└─► tailwindcss (Styling)
```

---

This architecture provides:
- ✅ Clean separation of concerns
- ✅ Secure API key handling
- ✅ Efficient streaming
- ✅ Scalable component structure
- ✅ Easy to test and maintain
