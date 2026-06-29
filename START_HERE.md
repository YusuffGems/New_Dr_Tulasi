# 🚀 START HERE - Complete Setup in 5 Minutes

Welcome! Your complete wellness website is ready. Follow these exact steps:

## 📥 Step 1: Extract ZIP (30 seconds)

1. Find the file: **`dr-tulasi-wellness-website-COMPLETE.zip`**
2. Right-click → **Extract** (Windows) or Double-click (Mac)
3. A folder `dr-tulasi-wellness-website` will appear

## 💻 Step 2: Open Terminal (15 seconds)

**Windows:**
1. Open PowerShell or CMD
2. Type: `cd Downloads\dr-tulasi-wellness-website` (or your folder path)
3. Press Enter

**Mac/Linux:**
1. Open Terminal
2. Type: `cd ~/Downloads/dr-tulasi-wellness-website` (or your folder path)
3. Press Enter

## 📦 Step 3: Install Dependencies (2 minutes)

Copy & paste this command:

```bash
npm install
```

**Wait for it to finish.** You'll see lots of text. That's normal! ✅

## ▶️ Step 4: Start the Website (30 seconds)

```bash
npm run dev
```

**Your website is now running!** 🎉

Look for this in the terminal:
```
✓ ready in 234ms

  ➜  Local:   http://localhost:5173/
```

## 🌐 Step 5: Open in Browser (10 seconds)

Copy this link and paste in your browser:

```
http://localhost:5173
```

**BOOM!** Your modern wellness website is live on your computer! 🧘‍♀️✨

---

## 📁 What's Inside?

```
dr-tulasi-wellness-website/
├── src/                    ← Edit your content here
│   ├── components/         
│   │   ├── sections/       ← Hero, Services, Programs, etc.
│   │   ├── nav/            ← Navigation menu
│   │   └── ui/             ← Buttons, inputs
│   └── styles.css          ← Colors and design
├── public/                 ← Images, favicon
├── index.html              ← Main HTML file
├── package.json            ← Dependencies
├── vite.config.ts          ← Build config
├── tailwind.config.js      ← Tailwind settings
├── README.md               ← Full documentation
├── QUICK_START.md          ← Common commands
├── INSTALLATION.md         ← Setup guide
└── docs/                   ← Detailed guides
```

---

## ✏️ Customize Your Website

### Change Contact Information

Edit `src/components/nav/Nav.tsx`:

Find these lines:
```tsx
<a href="tel:+91-99803-88882">Call</a>
<a href="mailto:tulasi.m.shetty@gmail.com">Email</a>
```

Replace with YOUR phone and email.

### Change Colors

Edit `src/styles.css`:

```css
:root {
  --sage: #0D8659;           /* Change these colors */
  --clay: #D85A30;
  --ivory: #FBFAF7;
  --charcoal: #2C2C2A;
}
```

Find color codes at: https://coolors.co

### Update Services

Edit `src/components/sections/Services.tsx`:

Find the `services` array and update it with YOUR services.

### Change Business Name

Edit `index.html` (line 8):
```html
<title>Dr. Tulasi Shetty — Yoga Therapy & Wellness</title>
```

Replace with your name.

---

## 🚢 Deploy to Internet (Easy!)

Once you're happy with your website:

### Deploy to Vercel (Free & Fast)

```bash
# Stop the dev server (Ctrl+C)

# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

Answer the questions and **your site is live!** 🚀

You'll get a URL like: `https://your-domain.vercel.app`

### How to Update Your Live Site

Make changes → Push to GitHub → Vercel auto-deploys!

```bash
git add .
git commit -m "Updated website"
git push
```

---

## 🆘 Quick Help

### Website won't start?
```bash
# Stop (Ctrl+C), then:
npm install
npm run dev
```

### Port 5173 in use?
```bash
npm run dev -- --port 3000
# Then visit http://localhost:3000
```

### Changes not showing?
```bash
# Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
```

### Want to stop the server?
Press `Ctrl+C` in the terminal.

---

## 📚 Need More Help?

- **QUICK_START.md** - Essential commands
- **README.md** - Complete guide
- **INSTALLATION.md** - Detailed setup
- **docs/VERCEL_DEPLOY_GUIDE.md** - Deployment steps

---

## ✅ Your Checklist

- [ ] Extracted ZIP
- [ ] Opened terminal in project folder
- [ ] Ran `npm install`
- [ ] Ran `npm run dev`
- [ ] Opened http://localhost:5173
- [ ] Website is displaying ✨
- [ ] (Optional) Updated contact info
- [ ] (Optional) Changed colors
- [ ] (Optional) Deployed to Vercel

---

## 🎉 Congratulations!

You now have a professional, modern wellness website!

**Next Steps:**
1. Customize the content
2. Add your images
3. Update testimonials
4. Deploy to Vercel
5. Share with the world! 🌍

---

## 💡 Pro Tips

✅ **Save often** - Your changes auto-reload
✅ **Use browser DevTools** - Right-click → Inspect
✅ **Test on mobile** - Responsive design works great
✅ **Keep terminal open** - Easier to see errors
✅ **Commit to GitHub** - So you have backups

---

## 🚀 Ready?

```bash
npm run dev
```

And start building! 

Happy coding! 🧘‍♀️✨

---

**Questions?** Check the README.md or INSTALLATION.md in this folder.
