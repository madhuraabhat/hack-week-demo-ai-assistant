# AI Assistant - Quick Start Guide

## 🚀 Quick Start (5 minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Environment
Create `.env.local` in project root:
```bash
AZURE_OPENAI_KEY=<your-key>
AZURE_OPENAI_ENDPOINT=https://<your-resource>.cognitiveservices.azure.com/
AZURE_OPENAI_DEPLOYMENT=gpt-4o
```

### 3. Start App
```bash
npm run dev
```

### 4. Try the AI Assistant
- **Sidecar**: Click blue chat button (bottom-right)
- **Full-screen**: Click "AI Assistant" button (top-right)

## 📋 What the AI Can Help With

- ✅ Explain Copilot dashboard metrics
- ✅ Define terms (adoption rate, active users, etc.)
- ✅ Guide navigation and features
- ✅ Describe available reports
- ✅ Explain value propositions

## 🎯 Try These Questions

```
"What is the Copilot adoption rate?"
"How do I navigate the dashboard?"
"Explain the activation steps"
"What reports are available?"
```

## 📁 Key Files Created

```
src/
├── components/
│   ├── ChatMessage.jsx       # Message display with markdown
│   ├── ChatInterface.jsx     # Main chat UI
│   └── ChatSidecar.jsx       # Floating panel
├── ChatPage.jsx              # Full-screen chat
└── main.jsx                  # Updated with routing

vite-plugin-api.js            # API middleware
AI_ASSISTANT_SETUP.md         # Full documentation
```

## 🔧 Tech Stack

- **AI**: Vercel AI SDK v3.4 + openai-edge
- **Backend**: Azure OpenAI (GPT-4o)
- **Frontend**: React + React Router
- **Styling**: TailwindCSS
- **Features**: Streaming responses, markdown formatting

## 📖 Full Documentation

See `AI_ASSISTANT_SETUP.md` for:
- Complete architecture details
- API implementation
- Customization guide
- Troubleshooting
- Production deployment

---

## ⚠️ Important Notes

1. **API Key Security**: Never commit `.env.local` to Git
2. **Development Only**: Vite plugin works in dev; use serverless functions for production
3. **Streaming**: Responses appear word-by-word in real-time
4. **Markdown**: Responses formatted with headings, lists, bold text

## 🐛 Common Issues

**Chat not working?**
- Check `.env.local` has correct Azure credentials
- Restart dev server
- Check browser console for errors

**Markdown not rendering?**
- Verify `react-markdown` is installed
- Check TailwindCSS isn't conflicting

**API errors?**
- Verify Azure OpenAI endpoint and key
- Check deployment name matches
- Test with simple question first

## 💡 Tips

- Use **sidecar** for quick questions while browsing
- Use **full-screen** for longer conversations
- Responses are **concise** with markdown formatting
- AI has knowledge of your **entire dashboard**

---

Need help? Check `AI_ASSISTANT_SETUP.md` for detailed documentation!
