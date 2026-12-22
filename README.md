# Premium Developer Portfolio (Nuxt 4 + Vuetify 3 + Nuxt Content)

A clean, professional, and premium portfolio template built with **Nuxt.js** (Nuxt 4 structure) and **Vuetify 3**. It utilizes **Nuxt Content** (v2) for a Git-backed content management system (CMS) workflow, allowing you to update your site's data without any database or backend server.

## Features

- 🌟 **Premium Aesthetic**: Responsive layout utilizing deep slate backgrounds, custom glassmorphism panels, glowing radial gradients, and smooth slide-in hover transitions.
- 🌓 **Dark & Light Themes**: State-synchronized theme management saved in `localStorage` and synchronized with the browser's system settings.
- 📂 **Git-Backed CMS (Nuxt Content)**: Manage your biography, skills progress bars, projects, and work history using plain Markdown and JSON files in your Git repository.
- 📱 **Fully Responsive Layout**: Adapts cleanly to mobile, tablet, and widescreen monitors using Vuetify's layout grid.
- ⚡ **SEO Optimized & Fast**: Optimized metadata headers, standard semantic HTML, pre-connected Google fonts, and high-performance static builds.

---

## How to Update Your Portfolio Data (Git CMS Workflow)

Because this template uses Nuxt Content, you do **not** need a backend or database. Your Git repository *is* your database. When you modify files in the `content/` folder and push to Git, your hosting provider (like Vercel, Netlify, or GitHub Pages) will automatically rebuild and deploy your updated portfolio.

### 1. Update General Information & Skills
Modify [content/general.json](file:///Users/mac/MyFolder/Personal%20/Portfolio/content/general.json) to update your personal details:
```json
{
  "name": "Your Name",
  "title": "Your Job Title",
  "bio": "Your short biography...",
  "email": "your.email@example.com",
  "github": "https://github.com/yourusername",
  "skills": [
    {
      "category": "Frontend",
      "items": [
        { "name": "Nuxt.js", "level": 95 },
        { "name": "TypeScript", "level": 90 }
      ]
    }
  ]
}
```

### 2. Add / Edit a Project Case Study
Add a new markdown file under `content/projects/` (e.g. `my-awesome-app.md`). Add frontmatter metadata at the top between `---` lines, followed by your project write-up:
```markdown
---
title: "My Awesome App"
description: "A short, catchy summary of what the project does."
image: "https://images.unsplash.com/... (image url)"
tags: ["Vue", "Vuetify", "Firebase"]
liveUrl: "https://my-app.com"
sourceUrl: "https://github.com/myusername/my-app"
order: 3
---

## Project Overview
Your detailed case study overview...

### Key Features
- Feature A
- Feature B

## Technical Challenge & Solution
What went wrong and how you solved it.
```

### 3. Add / Edit Work Experience
Add a new markdown file under `content/experience/` (e.g. `senior-dev.md`):
```markdown
---
role: "Senior Full-Stack Engineer"
company: "Awesome Tech Corp"
period: "2024 - Present"
location: "San Francisco, CA"
order: 1
---
- Lead development of high-performance user interfaces...
- Reduced page load times by 40% using code splitting...
- Mentored junior engineers in Vue best practices.
```

---

## Folder Structure

```text
├── app/                  # Main Nuxt 4 Source directory
│   ├── assets/           # Fonts, global CSS stylesheets
│   │   └── css/main.css  # Global variable definitions & glassmorphism styles
│   ├── components/       # Auto-imported Vue components
│   │   ├── AppHeader.vue # Glassmorphic nav bar & theme toggle
│   │   └── AppFooter.vue # Footer containing copyright & socials
│   ├── pages/            # View pages and routing
│   │   ├── index.vue     # Landing page (Hero, Projects, Experience, Skills, Contact)
│   │   └── projects/
│   │       └── [slug].vue# Dynamic detailed Case Study viewer
│   └── app.vue           # Core App shell (app container, global theme controller)
├── content/              # Git-backed database (Nuxt Content folder)
│   ├── general.json      # Biography, contact info, and skills list
│   ├── projects/         # Case studies markdown (.md) files
│   └── experience/       # Professional experiences markdown (.md) files
├── nuxt.config.ts        # Nuxt config (Vuetify theme definitions & CDN assets)
├── package.json          # Dependency configurations & npm run scripts
└── tsconfig.json         # TypeScript configurations
```

---

## Development Setup

### Install Dependencies
```bash
npm install
```

### Run Local Development Server
Launch the local Hot Module Replacement (HMR) environment:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view your portfolio. Modifying markdown or JSON files under `content/` will hot-reload your changes in the browser instantly.

### Build for Production (Static Generation)
Build the production-ready static assets (HTML/CSS/JS bundles):
```bash
npm run generate
```
The output will be compiled into the `.output/public/` directory, ready to be hosted on Vercel, Netlify, GitHub Pages, or any static provider.
