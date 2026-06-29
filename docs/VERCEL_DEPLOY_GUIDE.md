# 🚀 VS Code Commands & Vercel Deployment Guide

## ✅ Step-by-Step Commands

### Step 1: Extract ZIP & Navigate to Project

**Open Terminal in VS Code** (Ctrl+` or Cmd+`)

```bash
# Navigate to where you downloaded the ZIP
cd ~/Downloads

# Extract
unzip DoctorTulasi-WellnessWebsite.zip

# Navigate to your actual project folder
cd /path/to/your/project
```

**Replace `/path/to/your/project` with your actual project path**

Examples:
```bash
# Mac
cd ~/Documents/my-project

# Windows
cd C:\Users\YourName\Documents\my-project

# Linux
cd ~/projects/my-project
```

---

### Step 2: Copy Files to Your Project

**Option A: Automated (Easiest)**

```bash
# Copy the setup script
cp ~/Downloads/DoctorTulasi-WellnessWebsite/setup/install.sh ./

# Run it
bash install.sh

# When prompted, enter your project path
```

**Option B: Manual Copy Commands**

```bash
# Create directories
mkdir -p src/features/home/sections
mkdir -p src/features/nav
mkdir -p src/components/ui

# Copy components
cp ~/Downloads/DoctorTulasi-WellnessWebsite/components/sections/Hero.tsx src/features/home/sections/
cp ~/Downloads/DoctorTulasi-WellnessWebsite/components/sections/Services.tsx src/features/home/sections/
cp ~/Downloads/DoctorTulasi-WellnessWebsite/components/sections/Programs.tsx src/features/home/sections/
cp ~/Downloads/DoctorTulasi-WellnessWebsite/components/sections/Testimonials.tsx src/features/home/sections/
cp ~/Downloads/DoctorTulasi-WellnessWebsite/components/sections/About.tsx src/features/home/sections/
cp ~/Downloads/DoctorTulasi-WellnessWebsite/components/sections/CallToAction.tsx src/features/home/sections/

# Copy nav
cp ~/Downloads/DoctorTulasi-WellnessWebsite/components/nav/Nav.tsx src/features/nav/

# Copy UI
cp ~/Downloads/DoctorTulasi-WellnessWebsite/components/ui/button.tsx src/components/ui/
cp ~/Downloads/DoctorTulasi-WellnessWebsite/components/ui/input.tsx src/components/ui/

# Copy styles
cp ~/Downloads/DoctorTulasi-WellnessWebsite/styles/styles.css src/

# Copy routes
cp ~/Downloads/DoctorTulasi-WellnessWebsite/routes/index.tsx src/routes/
```

---

### Step 3: Edit Files in VS Code

Open VS Code:
```bash
code .
```

**Edit `src/routes/__root.tsx`**

Find this line:
```tsx
import { Nav } from "@/features/nav/Nav";
```

If not there, add it at the top with other imports.

Find `function RootComponent()` and look for:
```tsx
return (
  <QueryClientProvider client={queryClient}>
    {/* Add this line below: */}
    <Nav />
    {isChrome ? <Nav /> : null}
    <Outlet />
    ...
  </QueryClientProvider>
);
```

Should look like:
```tsx
return (
  <QueryClientProvider client={queryClient}>
    <Nav />
    <Outlet />
    {isChrome ? <FloatingDesktopCtas /> : null}
    {isChrome ? <MobileFloatingNav /> : null}
    <Toaster richColors position="top-center" />
  </QueryClientProvider>
);
```

---

### Step 4: Test Locally

**In VS Code Terminal:**

```bash
# Install dependencies (if needed)
bun install

# Start development server
bun run dev
```

**Expected output:**
```
✓ ready in 1234ms
  ➜  Local:   http://localhost:5173/
  ➜  press h + enter to show help
```

Open browser:
```
http://localhost:5173
```

✅ You should see the new modern website!

Press `Ctrl+C` to stop the server.

---

### Step 5: Build for Production

```bash
# Build for production
bun run build

# This creates an optimized build
# Output: .output/public/
```

Expected output:
```
✓ built successfully
✓ 234 modules
```

---

## 🚀 Deploy to Vercel

### Option 1: Deploy from GitHub (Recommended)

**Step 1: Push to GitHub**

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Add modern wellness website design"

# Add remote (replace with your repo URL)
git remote add origin https://github.com/yourusername/your-repo.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Step 2: Deploy to Vercel**

```bash
# Install Vercel CLI
npm i -g vercel

# OR use bun
bun add -g vercel

# Deploy
vercel
```

When prompted:
```
? Set up and deploy "~/path/to/project"? (Y/n) → Y
? Which scope do you want to deploy to? → Select your account
? Link to existing project? (y/N) → N
? What's your project's name? → dr-tulasi-wellness
? In which directory is your code? → ./
? Want to modify these settings? (y/N) → N
```

✅ Deployed! You'll get a URL like:
```
https://dr-tulasi-wellness.vercel.app
```

---

### Option 2: Direct Vercel Deploy

**Step 1: Connect GitHub to Vercel**

1. Go to https://vercel.com
2. Sign up/login
3. Click "New Project"
4. Connect your GitHub account
5. Select your repository
6. Click "Deploy"

That's it! Vercel auto-deploys on every push.

---

## 📋 Complete Command Sequence (Copy & Paste)

**For Mac/Linux:**

```bash
# 1. Navigate to project
cd /path/to/your/project

# 2. Copy files (automated)
bash ~/Downloads/DoctorTulasi-WellnessWebsite/setup/install.sh

# 3. Test locally
bun run dev
# Open http://localhost:5173 in browser
# Press Ctrl+C to stop

# 4. Build
bun run build

# 5. Push to GitHub
git add .
git commit -m "Add modern wellness website"
git push

# 6. Deploy to Vercel (one-time setup)
npm i -g vercel
vercel
```

**For Windows (PowerShell):**

```powershell
# 1. Navigate to project
cd C:\Users\YourName\Documents\my-project

# 2. Test locally
bun run dev
# Open http://localhost:5173 in browser
# Press Ctrl+C to stop

# 3. Build
bun run build

# 4. Push to GitHub
git add .
git commit -m "Add modern wellness website"
git push

# 5. Deploy to Vercel
npm install -g vercel
vercel
```

---

## ✅ Quick Verification Checklist

After each step, verify:

**After Step 3 (Edit Files):**
```bash
# Check files exist
ls -la src/features/home/sections/
ls -la src/features/nav/
ls -la src/components/ui/
```

Should show all `.tsx` files.

**After Step 4 (Test):**
- ✅ Website loads at `http://localhost:5173`
- ✅ Navigation menu appears at top
- ✅ Hero section shows
- ✅ Services cards visible
- ✅ No red errors in terminal

**After Step 5 (Build):**
```bash
# Check build succeeded
ls -la .output/
```

Should have `public` folder.

**After Step 6 (Deploy):**
```bash
# Check Vercel URL
vercel --prod
```

Will show your live URL.

---

## 🔧 Troubleshooting

### Error: "Cannot find module"
```bash
# Clear cache and reinstall
rm -rf node_modules .output
bun install
bun run build
```

### Error: "Port 5173 already in use"
```bash
# Use different port
bun run dev -- --port 3000
# Then visit http://localhost:3000
```

### Error: "Git not configured"
```bash
# Configure git first
git config --global user.name "Your Name"
git config --global user.email "your@email.com"
```

### Error: "Vercel not found"
```bash
# Install Vercel CLI
npm install -g vercel
# or
bun add -g vercel
```

### Website looks broken after deploy
```bash
# Redeploy
vercel --prod
```

---

## 📊 Expected Timeline

| Step | Time | Command |
|------|------|---------|
| Extract & Copy | 2 min | `bash setup/install.sh` |
| Edit Files | 3 min | Edit `__root.tsx` in VS Code |
| Test Locally | 2 min | `bun run dev` |
| Build | 1 min | `bun run build` |
| Push to GitHub | 1 min | `git push` |
| Deploy to Vercel | 2 min | `vercel` |
| **TOTAL** | **~11 minutes** | |

---

## 🎯 Final Commands (Copy & Paste)

### Start to Finish:

```bash
# Navigate to project
cd /path/to/your/project

# Copy setup script
cp ~/Downloads/DoctorTulasi-WellnessWebsite/setup/install.sh ./

# Run installer
bash install.sh

# (Manually update src/routes/__root.tsx in VS Code)

# Test
bun run dev
# Visit http://localhost:5173
# Press Ctrl+C to stop

# Build
bun run build

# Deploy
git add .
git commit -m "Add wellness website"
git push

# For first time Vercel deploy
vercel --prod
```

---

## ✨ Your Website is Live!

After deploying, you'll get:

```
✓ Deployed to https://your-domain.vercel.app
✓ Auto-deploys on every git push
✓ Free SSL certificate
✓ Global CDN
✓ Production analytics
```

---

## 📞 Need Help?

**Check these files in the ZIP:**
- `docs/README.md` - Quick overview
- `docs/IMPLEMENTATION_GUIDE.md` - Detailed guide
- `docs/IMPORT_TO_VSCODE.md` - VS Code help

---

## 🎉 You're Done!

Your modern wellness website is:
- ✅ Built locally
- ✅ Deployed to Vercel
- ✅ Live on the internet
- ✅ Auto-updating with every git push

**Congratulations!** 🚀🧘‍♀️✨
