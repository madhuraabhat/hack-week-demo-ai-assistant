# 🔒 Environment Variables & Security Best Practices

## ✅ What We've Set Up For You

Your project is now properly configured to keep sensitive credentials safe!

### Files Created

1. **`.gitignore`** - Tells Git which files to ignore
2. **`.env.example`** - Template file (safe to commit)
3. **`.env.local`** - Your actual credentials (NEVER commit this!)

---

## 🛡️ How It Works

### The `.gitignore` File

The `.gitignore` file tells Git to **ignore** certain files. Here's what it includes:

```gitignore
# Environment variables (NEVER commit these!)
.env
.env.local
.env.*.local
.env.development.local
.env.test.local
.env.production.local
```

This means:
- ✅ `.env.local` will **NOT** be tracked by Git
- ✅ Even if you run `git add .`, it will be skipped
- ✅ Your API keys stay on your machine only

### The `.env.example` File

This is a **template** file that shows:
- What environment variables are needed
- What format they should be in
- **WITHOUT** the actual sensitive values

**This file is SAFE to commit** because it has placeholder values like:
```bash
AZURE_OPENAI_KEY=your-api-key-here
```

### The `.env.local` File

This contains your **actual credentials** and should:
- ❌ **NEVER** be committed to Git
- ❌ **NEVER** be shared publicly
- ✅ Only exist on your local machine
- ✅ Be backed up securely (password manager, encrypted storage)

---

## 📋 Correct Workflow

### For You (Project Owner)

**You already have `.env.local` with real credentials:**

1. ✅ Keep using `.env.local` - it's already ignored by Git
2. ✅ The `.gitignore` file now protects it
3. ✅ Commit `.env.example` so others know what's needed
4. ✅ Never manually add `.env.local` to Git

**To verify it's protected:**
```bash
# This should return nothing (file is ignored)
git status | Select-String ".env.local"

# This should also return nothing
git ls-files .env.local
```

### For Team Members (New Setup)

When someone clones your repo, they should:

1. **Copy the example file:**
   ```bash
   Copy-Item .env.example .env.local
   ```

2. **Edit `.env.local` with their credentials:**
   ```bash
   AZURE_OPENAI_KEY=their-actual-key
   AZURE_OPENAI_ENDPOINT=their-actual-endpoint
   AZURE_OPENAI_DEPLOYMENT=gpt-4o
   ```

3. **Never commit `.env.local`** - it's automatically ignored

---

## 🚨 Common Mistakes to Avoid

### ❌ DON'T DO THIS:

```bash
# Don't force add ignored files
git add -f .env.local

# Don't commit credentials in other files
# Bad: hardcoding in source code
const apiKey = "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";

# Don't rename to bypass .gitignore
Rename-Item .env.local .env.production
```

### ✅ DO THIS INSTEAD:

```bash
# Check what will be committed before committing
git status

# Verify .env.local is ignored
git check-ignore .env.local
# Should output: .env.local

# Use environment variables everywhere
const apiKey = process.env.AZURE_OPENAI_KEY;
```

---

## 🔍 How to Check If You're Protected

### Check 1: Is .gitignore working?
```bash
git check-ignore .env.local
```
**Expected output:** `.env.local` (means it's ignored ✅)

### Check 2: Is the file tracked?
```bash
git ls-files .env.local
```
**Expected output:** Nothing (means it's not tracked ✅)

### Check 3: What will be committed?
```bash
git status
```
**Expected:** `.env.local` should NOT appear in the list

---

## 📤 What Files SHOULD Be Committed?

### ✅ Safe to Commit:
- `.gitignore` - Protects sensitive files
- `.env.example` - Template with placeholders
- Source code files (.jsx, .js, etc.)
- Documentation files (.md)
- Configuration files (vite.config.js, package.json)

### ❌ NEVER Commit:
- `.env.local` - Contains real credentials
- `node_modules/` - Dependencies (can be reinstalled)
- Build outputs (`dist/`, `build/`)
- Log files
- OS-specific files (.DS_Store, Thumbs.db)

---

## 🔄 Updating Environment Variables

### Adding New Variables

1. **Add to `.env.example`** (with placeholder):
   ```bash
   NEW_API_KEY=your-key-here
   ```

2. **Add to your `.env.local`** (with real value):
   ```bash
   NEW_API_KEY=actual-secret-key
   ```

3. **Commit only `.env.example`:**
   ```bash
   git add .env.example
   git commit -m "Add NEW_API_KEY to environment variables"
   ```

4. **Notify team members** to update their `.env.local`

---

## 🚀 Production Deployment

For production, **don't use `.env.local`**. Instead:

### Option 1: Hosting Platform Environment Variables

**Vercel:**
```bash
# Set in Vercel dashboard:
Settings → Environment Variables → Add
```

**Netlify:**
```bash
# Set in Netlify dashboard:
Site settings → Build & deploy → Environment → Edit variables
```

**Azure:**
```bash
# Set in Azure portal:
Configuration → Application settings → New application setting
```

### Option 2: CI/CD Secrets

**GitHub Actions:**
```yaml
# .github/workflows/deploy.yml
env:
  AZURE_OPENAI_KEY: ${{ secrets.AZURE_OPENAI_KEY }}
```

Add secrets in: Repository Settings → Secrets and variables → Actions

---

## 🔐 Additional Security Tips

### 1. Use Different Credentials Per Environment

```bash
# Development (.env.local)
AZURE_OPENAI_KEY=dev-key-with-limited-quota

# Production (Platform environment variables)
AZURE_OPENAI_KEY=prod-key-with-full-access
```

### 2. Rotate Keys Regularly

- Change API keys every 90 days
- Immediately rotate if exposed
- Use Azure Key Vault for production

### 3. Monitor Usage

- Set up usage alerts in Azure portal
- Monitor for unexpected spikes
- Review access logs regularly

### 4. Limit Permissions

- Use keys with minimum required permissions
- Set spending limits
- Enable IP restrictions if possible

---

## 📝 Quick Reference

| File | Purpose | Commit? |
|------|---------|---------|
| `.env.local` | Real credentials | ❌ Never |
| `.env.example` | Template | ✅ Yes |
| `.gitignore` | Protect sensitive files | ✅ Yes |
| Source code | Application logic | ✅ Yes |
| `node_modules/` | Dependencies | ❌ Never |

---

## ❓ FAQ

### Q: I already committed `.env.local` by accident. What do I do?

**A:** Remove it from Git history:
```bash
# Remove from Git but keep local file
git rm --cached .env.local

# Commit the removal
git commit -m "Remove .env.local from tracking"

# For extra security, rotate your API keys
# (The old keys might be in Git history)
```

### Q: Can I share my credentials with my team?

**A:** Use a secure method:
- ✅ Password manager (1Password, LastPass)
- ✅ Encrypted messaging (Signal)
- ✅ Secure credential sharing tool
- ❌ Email, Slack, Discord
- ❌ Committing to Git

### Q: What if I need different values for dev vs production?

**A:** Use multiple environment files:
```bash
.env.development.local  # Local development
.env.staging.local      # Staging environment
.env.production         # Production (on hosting platform)
```

All of these are ignored by `.gitignore`!

---

## ✅ Checklist

- [x] `.gitignore` file created and contains `.env.local`
- [x] `.env.example` created with placeholder values
- [x] `.env.local` contains actual credentials (not committed)
- [ ] Verified `.env.local` is ignored: `git check-ignore .env.local`
- [ ] Team knows to copy `.env.example` to `.env.local`
- [ ] Production uses platform environment variables
- [ ] API keys are monitored for usage
- [ ] Credentials are backed up securely

---

## 🎯 Summary

**The correct practice is:**

1. ✅ **Use `.gitignore`** to automatically exclude `.env.local`
2. ✅ **Commit `.env.example`** so others know what's needed
3. ✅ **Keep `.env.local` local** - it should only exist on your machine
4. ✅ **Use platform environment variables** for production
5. ✅ **Never hardcode credentials** in source code
6. ✅ **Regularly rotate keys** and monitor usage

**You're now protected!** Your `.env.local` file cannot be committed to Git as long as `.gitignore` is in place. 🎉

---

**Need help?** Check the main documentation or verify your setup with the commands above.
