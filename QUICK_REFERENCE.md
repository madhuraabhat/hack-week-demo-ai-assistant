# 🤖 AI Assistant - Quick Reference Card

## 🚀 Launch Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 🔑 Environment Setup

File: `.env.local`
```bash
AZURE_OPENAI_KEY=<your-key>
AZURE_OPENAI_ENDPOINT=https://<resource>.cognitiveservices.azure.com/
AZURE_OPENAI_DEPLOYMENT=gpt-4o
```

## 📍 Access Points

| Mode | Location | Description |
|------|----------|-------------|
| **Sidecar** | Blue button (bottom-right) | Quick questions, stays on page |
| **Full-screen** | "AI Assistant" button (top-right) | Extended conversations |

## 💬 Sample Questions

```
✓ What is the Copilot adoption rate?
✓ How do I navigate the dashboard?
✓ Explain the activation steps
✓ What reports are available?
✓ How can Copilot help with meetings?
✓ What does active users mean?
```

## 📁 Key Files

```
src/
├── components/
│   ├── ChatMessage.jsx       ← Message display
│   ├── ChatInterface.jsx     ← Main UI
│   └── ChatSidecar.jsx       ← Sidecar panel
├── ChatPage.jsx              ← Full-screen page
└── main.jsx                  ← Router setup

vite-plugin-api.js            ← API middleware
.env.local                    ← Azure credentials
```

## 🎯 What It Knows

- ✅ Dashboard metrics & calculations
- ✅ Feature navigation
- ✅ Report descriptions
- ✅ Metric definitions
- ✅ Value propositions

## 🔧 Tech Stack

- React 18.2.0
- Vercel AI SDK 3.4.0
- openai-edge 1.2.2
- react-markdown 9.0.1
- react-router-dom 6.26.0
- Azure OpenAI (GPT-4o)

## 🎨 Features

| Feature | Status |
|---------|--------|
| Streaming responses | ✅ |
| Markdown formatting | ✅ |
| Sidecar panel | ✅ |
| Full-screen mode | ✅ |
| Conversation memory | ✅ |
| Azure OpenAI | ✅ |

## 🐛 Quick Troubleshooting

| Issue | Fix |
|-------|-----|
| Chat not loading | Check `.env.local` credentials |
| No streaming | Restart dev server |
| API errors | Verify Azure endpoint/key |
| Markdown broken | Check `react-markdown` installed |

## 📖 Documentation

- `AI_ASSISTANT_SETUP.md` - Full technical docs
- `README_AI_ASSISTANT.md` - Quick start guide
- `IMPLEMENTATION_SUMMARY.md` - What was built

## 🚨 Important Notes

⚠️ **Development Only**: Vite plugin works in dev mode  
⚠️ **Production**: Use serverless functions or backend  
⚠️ **Security**: Never commit `.env.local` to Git  
⚠️ **Cost**: Monitor Azure OpenAI usage

## 📊 Response Format

Responses include:
- 📝 Headings (organized sections)
- 📋 Lists (clear steps)
- **Bold** text (emphasis)
- `Code` formatting (metric names)

## 🎬 Demo Flow

1. Open app → `http://localhost:5174`
2. Click blue chat button (sidecar)
3. Try: "What is the Copilot adoption rate?"
4. Watch streaming response with markdown
5. Click X to close
6. Click "AI Assistant" button (full-screen)
7. Have extended conversation
8. Click "Back to Dashboard"

## ✨ Best Practices

✓ Use **sidecar** for quick lookups  
✓ Use **full-screen** for learning  
✓ Start with suggested questions  
✓ Be specific in your questions  
✓ Review responses for accuracy  

---

**Need Help?** Check `AI_ASSISTANT_SETUP.md`  
**Ready to Deploy?** See production section in docs  
**Want to Customize?** See customization guide in docs
