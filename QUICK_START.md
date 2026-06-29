# 🚀 Quick Start Guide

## 1️⃣ Install & Run (30 seconds)

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open browser: **http://localhost:5173**

## 2️⃣ Make Changes

Edit files in `src/`:
- **Components**: `src/components/sections/`
- **Styles**: `src/styles.css`
- **App**: `src/App.tsx`

Changes auto-reload in browser!

## 3️⃣ Build for Production

```bash
npm run build
```

Creates `dist/` folder ready to deploy.

## 4️⃣ Deploy to Vercel (1 minute)

```bash
npm i -g vercel
vercel
```

Answer the prompts and your site is live!

---

## 📁 File Structure

```
src/
├── components/
│   ├── sections/     ← Edit content here
│   ├── nav/          ← Navigation
│   └── ui/           ← Buttons, inputs
├── App.tsx           ← Main component
├── main.tsx          ← Entry point
└── styles.css        ← Design tokens

public/              ← Favicon, images
index.html           ← HTML template
package.json         ← Dependencies
```

## ✏️ Common Edits

### Update Contact Info
Edit `src/components/nav/Nav.tsx`:
```tsx
<a href="tel:+YOUR-PHONE">Call</a>
<a href="mailto:YOUR-EMAIL">Email</a>
```

### Add Testimonials
Edit `src/components/sections/Testimonials.tsx`:
```tsx
const testimonials = [
  // Add your testimonials here
];
```

### Change Colors
Edit `src/styles.css`:
```css
:root {
  --sage: oklch(0.50 0.095 170);  /* Primary color */
}
```

### Add Services
Edit `src/components/sections/Services.tsx`:
```tsx
const services = [
  // Add your services here
];
```

## 🎨 Color Customization

Open `src/styles.css` and modify `:root`:

```css
:root {
  --sage: #0D8659;           /* Primary green */
  --clay: #D85A30;           /* Accent orange */
  --ivory: #FBFAF7;          /* Background */
  --charcoal: #2C2C2A;       /* Text color */
}
```

## 📱 Responsive Design

All components are responsive by default (mobile-first).

Test on mobile:
```bash
# Get your local IP
ipconfig getifaddr en0  # Mac
# or
hostname -I  # Linux

# Open in mobile browser:
http://192.168.1.X:5173
```

## 🔧 Environment Variables

Create `.env.local`:
```
VITE_API_URL=http://localhost:3000
VITE_PHONE=+91-99803-88882
VITE_EMAIL=tulasi.m.shetty@gmail.com
```

## 📦 Dependencies

Pre-installed:
- React 19
- Tailwind CSS
- Lucide Icons
- React Hook Form

No additional packages needed!

## 🐛 Troubleshooting

**Port already in use?**
```bash
npm run dev -- --port 3000
```

**Styles not working?**
```bash
# Clear cache
rm -rf node_modules .vite
npm install
npm run dev
```

**Build failing?**
```bash
npm run build -- --debug
```

## 📚 Full Documentation

- **README.md** - Complete overview
- **docs/GUIDE.md** - Detailed guide
- **docs/VERCEL_DEPLOY_GUIDE.md** - Deployment
- **docs/COMPONENT_INVENTORY.md** - Components reference

## 🚀 Deploy Checklist

- [ ] Edited contact info
- [ ] Customized colors (optional)
- [ ] Tested locally: `npm run dev`
- [ ] Built: `npm run build`
- [ ] No build errors
- [ ] Deployed: `vercel`

## ✨ You're Ready!

Your modern wellness website is ready to launch.

**Next Step**: `npm run dev` 🎉
