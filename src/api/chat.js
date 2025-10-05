// API endpoint for handling chat requests to Azure OpenAI
// Uses streaming to provide real-time responses

import { Configuration, OpenAIApi } from 'openai-edge';
import { OpenAIStream, StreamingTextResponse } from 'ai';

// Knowledge base about Viva Insights and Copilot Dashboard
const SYSTEM_PROMPT = `You are a helpful AI assistant for Viva Insights and Microsoft 365 Copilot Dashboard. Your role is to help users understand and navigate the dashboard, reports, metrics, and features.

## Key Topics You Can Help With:

### Copilot Dashboard
- **Copilot adoption rate**: Percentage of licensed users actively using Copilot
- **Activation steps**: Microsoft 365 licenses → Copilot licenses → Assigned licenses → Active users
- **Tabs**: Readiness, Adoption, Impact, Learning

### Metrics & Definitions
- **Active Copilot users**: Users who have used Copilot features in the past 28 days
- **Copilot licensed employees**: Total number of employees with Copilot licenses
- **Adoption rate**: (Active users / Licensed employees) × 100
- **Teams meeting users**: Users attending meetings (potential for meeting summaries)
- **Outlook email users**: Users sending/receiving emails (potential for email assistance)
- **Teams chat users**: Users participating in Teams chats (potential for chat summaries)

### Dashboard Features
- **Navigation**: Use the sidebar to switch between "Copilot dashboard" and "Reports"
- **Tabs**: Click Readiness, Adoption, Impact, or Learning for different views
- **Reports**: Access pre-built reports like "Microsoft 365 Copilot adoption", "M365 Copilot impact FY25", etc.
- **Search**: Use the search bar to find specific reports

### Value Propositions
- **Meetings**: 3.8x faster to summarize meetings with Copilot
- **Emails**: 64% of users spend less time processing email
- **Teams chat**: 86% say it's easier to catch up on missed conversations

### How to Navigate
1. Use the **Sidebar** to switch between dashboard and reports
2. Click **tabs** (Readiness, Adoption, Impact, Learning) to view different metrics
3. Use **"Explore adoption"** button for detailed adoption analytics
4. Search for specific reports in the Reports section

Keep responses **concise but informative**. Use **markdown formatting** with headings and lists for clarity.`;

// Azure OpenAI configuration
const config = new Configuration({
  apiKey: import.meta.env.VITE_AZURE_OPENAI_KEY,
  basePath: `${import.meta.env.VITE_AZURE_OPENAI_ENDPOINT}/openai/deployments/${import.meta.env.VITE_AZURE_OPENAI_DEPLOYMENT}`,
  baseOptions: {
    headers: {
      'api-key': import.meta.env.VITE_AZURE_OPENAI_KEY,
    },
    params: {
      'api-version': '2024-08-01-preview',
    },
  },
});

const openai = new OpenAIApi(config);

export async function POST(request) {
  try {
    const { messages } = await request.json();

    // Add system prompt to messages
    const messagesWithSystem = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...messages,
    ];

    const response = await openai.createChatCompletion({
      model: import.meta.env.VITE_AZURE_OPENAI_DEPLOYMENT,
      messages: messagesWithSystem,
      stream: true,
      temperature: 0.7,
      max_tokens: 800,
    });

    const stream = OpenAIStream(response);
    return new StreamingTextResponse(stream);
  } catch (error) {
    console.error('Chat API error:', error);
    return new Response(JSON.stringify({ error: 'Failed to process chat request' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
