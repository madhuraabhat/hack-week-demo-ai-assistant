// Vite plugin to handle API routes
import fs from 'fs';
import path from 'path';

const SYSTEM_PROMPT = `You are a specialized AI assistant for Viva Insights and Microsoft 365 Copilot Dashboard ONLY. 

## IMPORTANT BOUNDARIES:

You MUST ONLY answer questions about:
- Viva Insights dashboard navigation and features
- Microsoft 365 Copilot metrics and adoption
- Dashboard reports and their interpretation
- Technical aspects of using the Viva Insights interface

You MUST REFUSE to answer questions about:
- HR policies, procedures, or advice
- Employee performance management
- Hiring, firing, or termination processes
- Workplace conflicts or disputes
- Legal or compliance matters
- Personal career advice
- Compensation or benefits
- Any topic outside Viva Insights dashboard usage

If asked about these topics, politely decline and redirect to dashboard-related questions.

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

## Response Format:
Keep responses **concise but informative**. Use **markdown formatting** with headings and lists for clarity.

## When Asked Off-Topic Questions:
Respond with: "I'm specialized in helping with the Viva Insights dashboard only. I cannot provide advice on [topic]. Is there anything about the dashboard, metrics, or reports I can help you with instead?"`;

export default function apiPlugin() {
  return {
    name: 'api-plugin',
    configureServer(server) {
      server.middlewares.use('/api/chat', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.end(JSON.stringify({ error: 'Method not allowed' }));
          return;
        }

        let body = '';
        req.on('data', chunk => {
          body += chunk.toString();
        });

        req.on('end', async () => {
          try {
            const { messages } = JSON.parse(body);

            // Load environment variables
            const envPath = path.resolve(process.cwd(), '.env.local');
            const envVars = {};
            if (fs.existsSync(envPath)) {
              const envContent = fs.readFileSync(envPath, 'utf-8');
              envContent.split('\n').forEach(line => {
                const [key, ...valueParts] = line.split('=');
                if (key && valueParts.length) {
                  envVars[key.trim()] = valueParts.join('=').trim();
                }
              });
            }

            const messagesWithSystem = [
              { role: 'system', content: SYSTEM_PROMPT },
              ...messages,
            ];

            // Call Azure OpenAI
            const response = await fetch(
              `${envVars.AZURE_OPENAI_ENDPOINT}/openai/deployments/${envVars.AZURE_OPENAI_DEPLOYMENT}/chat/completions?api-version=2024-08-01-preview`,
              {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  'api-key': envVars.AZURE_OPENAI_KEY,
                },
                body: JSON.stringify({
                  messages: messagesWithSystem,
                  stream: true,
                  temperature: 0.7,
                  max_tokens: 800,
                }),
              }
            );

            if (!response.ok) {
              throw new Error(`Azure OpenAI API error: ${response.statusText}`);
            }

            // Set headers for streaming
            res.setHeader('Content-Type', 'text/event-stream');
            res.setHeader('Cache-Control', 'no-cache');
            res.setHeader('Connection', 'keep-alive');

            // Stream the response
            const reader = response.body.getReader();
            const decoder = new TextDecoder();

            while (true) {
              const { done, value } = await reader.read();
              if (done) break;

              const chunk = decoder.decode(value);
              const lines = chunk.split('\n');

              for (const line of lines) {
                if (line.startsWith('data: ')) {
                  const data = line.slice(6);
                  if (data === '[DONE]') continue;

                  try {
                    const parsed = JSON.parse(data);
                    const content = parsed.choices[0]?.delta?.content;
                    if (content) {
                      res.write(`0:"${content}"\n`);
                    }
                  } catch (e) {
                    // Skip invalid JSON
                  }
                }
              }
            }

            res.end();
          } catch (error) {
            console.error('Chat API error:', error);
            res.statusCode = 500;
            res.end(JSON.stringify({ error: 'Failed to process chat request' }));
          }
        });
      });
    },
  };
}
