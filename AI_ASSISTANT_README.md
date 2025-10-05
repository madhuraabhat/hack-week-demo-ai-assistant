# 🤖 Viva Insights AI Assistant

An intelligent chatbot assistant for the Viva Insights application that helps users understand and navigate the Copilot dashboard, reports, metrics, and features.

## ✨ Features

- 💬 **Real-time Streaming Responses** - AI responses appear word-by-word as they're generated
- 📝 **Markdown Formatting** - Responses include headings, lists, bold text, and code formatting
- 🎯 **Two Access Modes** - Sidecar panel for quick questions + full-screen for extended conversations
- 🔒 **Secure Azure OpenAI Integration** - Uses your existing Azure credentials via .env.local
- 🧠 **Comprehensive Knowledge Base** - Understands dashboard metrics, navigation, reports, and features
- ⚡ **Fast & Responsive** - Built with React and optimized for performance

## 🚀 Quick Start

### Prerequisites
- Node.js 16 or higher
- Azure OpenAI resource with GPT-4o deployment
- Valid Azure OpenAI API key

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment**
   
   Your `.env.local` should already contain:
   ```bash
   AZURE_OPENAI_KEY=<your-key>
   AZURE_OPENAI_ENDPOINT=https://<your-resource>.cognitiveservices.azure.com/
   AZURE_OPENAI_DEPLOYMENT=gpt-4o
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   
   Navigate to `http://localhost:5174` (or the port shown in terminal)

## 💡 How to Use

### Sidecar Panel
1. Click the blue floating chat button in the bottom-right corner
2. Panel slides in from the right
3. Type your question and press Send
4. Watch the AI response stream in real-time
5. Click X to close the panel

### Full-Screen Mode
1. Click the "AI Assistant" button in the top-right corner
2. Opens a dedicated chat page
3. Have extended conversations
4. Click "Back to Dashboard" to return

### Example Questions

Try asking:
- "What is the Copilot adoption rate?"
- "How do I navigate the dashboard?"
- "Explain the activation steps"
- "What reports are available?"
- "How can Copilot help with meetings?"
- "What does active users mean?"

## 📖 Documentation

| Document | Description |
|----------|-------------|
| [AI_ASSISTANT_SETUP.md](./AI_ASSISTANT_SETUP.md) | Complete technical documentation and setup guide |
| [README_AI_ASSISTANT.md](./README_AI_ASSISTANT.md) | Quick start guide and tips |
| [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md) | What was built and how it works |
| [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) | Quick reference card for common tasks |
| [ARCHITECTURE.md](./ARCHITECTURE.md) | System architecture and data flow diagrams |
| [UI_GUIDE.md](./UI_GUIDE.md) | User interface design guide |
| [CHECKLIST.md](./CHECKLIST.md) | Implementation checklist and testing guide |

## 🏗️ Architecture

```
User Interface (React)
    ↓
ChatInterface Component
    ↓
POST /api/chat
    ↓
Vite Plugin Middleware
    ↓
Azure OpenAI (GPT-4o)
    ↓
Streaming Response ← Real-time
    ↓
Markdown Rendering
    ↓
User sees formatted response
```

## 🔧 Tech Stack

- **Frontend**: React 18.2.0, React Router 6.26.0
- **AI SDK**: Vercel AI SDK 3.4.0, openai-edge 1.2.2
- **Backend**: Azure OpenAI (GPT-4o)
- **Markdown**: react-markdown 9.0.1
- **Build**: Vite 4.0.0
- **Styling**: TailwindCSS 3.0.0

## 📁 Project Structure

```
src/
├── components/
│   ├── ChatMessage.jsx       # Message display with markdown
│   ├── ChatInterface.jsx     # Main chat UI
│   ├── ChatSidecar.jsx       # Floating sidecar panel
│   └── ...                   # Other components
├── ChatPage.jsx              # Full-screen chat page
├── CopilotDashboard.jsx      # Dashboard component
├── IndexPage.jsx             # Main page with sidecar
└── main.jsx                  # App entry with routing

vite-plugin-api.js            # Custom API middleware
vite.config.js                # Vite configuration
.env.local                    # Azure OpenAI credentials
```

## 🧠 Knowledge Base

The AI assistant can help with:

### Dashboard Metrics
- Copilot adoption rate calculation
- Active Copilot users definition
- Licensed employees count
- Activation funnel steps

### Features & Navigation
- Sidebar navigation
- Tab bar (Readiness, Adoption, Impact, Learning)
- Report search functionality
- "Explore adoption" button

### Reports
- Microsoft 365 Copilot adoption
- M365 Copilot impact FY25
- Sales agent adoption Contoso

### Value Propositions
- Meetings: 3.8x faster summaries
- Emails: 64% less processing time
- Teams chat: 86% easier catch-up

## 🔐 Security

- ✅ API keys stored in `.env.local` (not committed to Git)
- ✅ Keys only accessed server-side via Vite plugin
- ✅ Azure OpenAI content filtering enabled
- ✅ No sensitive data collected or stored

## 🐛 Troubleshooting

### Chat not working?
- Verify `.env.local` has correct Azure credentials
- Restart the dev server
- Check browser console for errors

### Markdown not rendering?
- Ensure `react-markdown` is installed
- Check TailwindCSS isn't conflicting

### API errors?
- Verify Azure OpenAI endpoint and key are correct
- Check deployment name matches your Azure resource
- Test endpoint accessibility

For more troubleshooting, see [AI_ASSISTANT_SETUP.md](./AI_ASSISTANT_SETUP.md#troubleshooting)

## 🚀 Production Deployment

The current implementation uses a Vite plugin for development. For production:

1. **Choose hosting approach:**
   - Serverless functions (Vercel, Netlify, Azure Functions)
   - Dedicated backend (Express.js, FastAPI)
   - Edge functions (Cloudflare Workers)

2. **Update API endpoint:**
   - Deploy `/api/chat` handler
   - Update fetch URL in `ChatInterface.jsx`

3. **Set environment variables:**
   - Configure in hosting platform
   - Never expose API keys client-side

See [AI_ASSISTANT_SETUP.md](./AI_ASSISTANT_SETUP.md#production-deployment) for detailed guide.

## 📊 Performance

- **First token**: ~500-1000ms
- **Full response**: ~2-4 seconds (800 max tokens)
- **Bundle size**: Minimal increase (~200KB with dependencies)
- **Streaming**: Reduces perceived latency

## 💰 Cost Considerations

Azure OpenAI pricing (approximate):
- GPT-4o: ~$0.03/1K input tokens, ~$0.06/1K output tokens
- 800 max tokens ≈ $0.05 per response
- Monitor usage in Azure portal

## 🧪 Testing

### Manual Testing Checklist
- [ ] Sidecar panel opens/closes correctly
- [ ] Full-screen navigation works
- [ ] Messages send successfully
- [ ] Streaming displays properly
- [ ] Markdown renders correctly
- [ ] Suggested questions work
- [ ] Error handling displays appropriately
- [ ] Auto-scroll functions

See [CHECKLIST.md](./CHECKLIST.md) for complete testing guide.

## 🎯 Future Enhancements

Potential additions:
- Chat history persistence (localStorage)
- Export conversation as PDF
- Voice input/output
- Multi-language support
- Feedback buttons (thumbs up/down)
- Suggested follow-up questions
- Analytics tracking

## 📝 License

This project is part of the Viva Insights application.

## 🤝 Support

For questions or issues:
1. Check the documentation files listed above
2. Review the troubleshooting section
3. Check browser console for errors
4. Verify Azure OpenAI service status

## 🎉 Credits

**Built with:**
- React and React Router
- Vercel AI SDK v3.4
- Azure OpenAI Service
- TailwindCSS
- Vite

**Built by:** GitHub Copilot  
**Date:** October 2025  
**Version:** 1.0.0

---

**Ready to start?** Run `npm run dev` and click the blue chat button! 💬
