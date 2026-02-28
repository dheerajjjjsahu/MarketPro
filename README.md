# MarketPro – Digital Marketing Agency Website

A modern, production-ready digital marketing agency website built with **ReactJS**, **React Router DOM**, and **Tailwind CSS**.

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Build for Production
```bash
npm run build
```
Output is in the `/dist` folder.

### 4. Preview Production Build
```bash
npm run preview
```

---

## ☁️ Deploy to Vercel

### Option A – Vercel CLI
```bash
npm install -g vercel
vercel
```

### Option B – Vercel Dashboard
1. Push this project to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Framework: **Vite** (auto-detected)
5. Click **Deploy** ✓

> The `vercel.json` file is already included for client-side routing support.

---

## 📁 Folder Structure

```
src/
├── components/
│   ├── Navbar.jsx       # Responsive navigation
│   ├── Footer.jsx       # Site footer
│   ├── ServiceCard.jsx  # Reusable service card
│   └── ProjectCard.jsx  # Reusable portfolio card
├── pages/
│   ├── Home.jsx         # Homepage (Hero, Services, Testimonials)
│   ├── About.jsx        # About, Mission/Vision, Team
│   ├── Services.jsx     # All services + process
│   ├── Portfolio.jsx    # Projects with category filter
│   └── Contact.jsx      # Contact form + info
├── index.css            # Global styles + Tailwind
├── App.jsx              # Router setup
└── main.jsx             # Entry point
```

---

## 🛠 Tech Stack

| Tech | Purpose |
|------|---------|
| React 18 | UI library |
| React Router DOM v6 | Client-side routing |
| Tailwind CSS v3 | Utility-first styling |
| Vite | Build tool |
| Google Fonts | Syne + DM Sans typography |

---

## ✨ Features

- ✅ Fully responsive (mobile + tablet + desktop)
- ✅ Dark theme with orange brand accent
- ✅ Smooth animations and hover effects
- ✅ Reusable component architecture
- ✅ Active route highlighting in Navbar
- ✅ Portfolio filter by category
- ✅ Contact form with loading & success states
- ✅ Vercel-ready deployment config
