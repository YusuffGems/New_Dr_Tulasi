# 📦 Installation Guide

## Prerequisites

Ensure you have installed:
- **Node.js 18+** - Download from https://nodejs.org
- **npm** or **bun** or **yarn** - Comes with Node.js
- **Git** - Download from https://git-scm.com

## ✅ Verify Installation

```bash
node --version     # Should be v18+
npm --version      # Should be 9+
git --version      # Should work
```

## 🚀 Setup Steps

### Step 1: Extract ZIP
```bash
unzip dr-tulasi-wellness-website.zip
cd dr-tulasi-wellness-website
```

### Step 2: Install Dependencies
Choose ONE of the following:

**Option A: npm (Recommended)**
```bash
npm install
```

**Option B: Bun (Faster)**
```bash
bun install
```

**Option C: Yarn**
```bash
yarn install
```

### Step 3: Start Development Server
```bash
# npm
npm run dev

# or bun
bun run dev

# or yarn
yarn dev
```

Expected output:
```
✓ ready in 234ms

  ➜  Local:   http://localhost:5173/
  ➜  press h + enter to show help
```

### Step 4: Open Browser
Visit: **http://localhost:5173**

You should see the wellness website! 🎉

## 🏗️ Build for Production

```bash
# npm
npm run build

# or bun
bun run build

# or yarn
yarn build
```

Creates `dist/` folder with optimized files.

## 📤 Deploy

### Deploy to Vercel

1. Push to GitHub:
```bash
git add .
git commit -m "Initial commit"
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

2. Install Vercel CLI:
```bash
npm install -g vercel
```

3. Deploy:
```bash
vercel
```

4. Answer prompts and your site is live! 🚀

### Deploy to Netlify

1. Push to GitHub (see above)

2. Go to https://netlify.com

3. Click "New site from Git"

4. Connect your GitHub repo

5. Deploy automatically on every push

## 🆘 Troubleshooting

### "npm: command not found"
**Solution**: Install Node.js from https://nodejs.org

### "Port 5173 already in use"
**Solution**: 
```bash
npm run dev -- --port 3000
```

### "Module not found" errors
**Solution**:
```bash
rm -rf node_modules
npm install
```

### Website looks broken
**Solution**:
```bash
npm run build
npm run preview
```

### Styles not loading
**Solution**:
```bash
# Clear cache
rm -rf .vite
npm run dev
```

## ✅ Installation Complete!

Next steps:
1. Edit components in `src/`
2. Customize colors in `src/styles.css`
3. Update contact info
4. Deploy to Vercel

## 📚 Learn More

- **QUICK_START.md** - Quick commands
- **README.md** - Full documentation
- **docs/VERCEL_DEPLOY_GUIDE.md** - Deployment guide

Happy coding! 🧘‍♀️✨
