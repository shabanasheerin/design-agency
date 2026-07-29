# PixelCraft Studio - Design Agency Homepage

A modern, responsive design agency homepage built with Next.js 13+ App Router.

## Tech Stack
- Next.js 16 (App Router)
- React 19
- Tailwind CSS v4

## Features
- Hero, Services, Portfolio, and Contact sections
- Fully responsive (mobile-friendly)
- Dark mode toggle
- SEO metadata
- Image optimization using next/image
- Contact form with validation and success message
- Hover animations on cards and buttons

## Setup Instructions

1. Install dependencies:
   ```
   npm install
   ```

2. Run the development server:
   ```
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Folder Structure

```
src/
├── app/
│   ├── layout.js       -> Root layout, includes dark mode toggle & metadata
│   ├── page.js         -> Homepage, stacks all 4 sections
│   └── globals.css     -> Global styles + dark mode variables
├── components/
│   ├── Hero.js
│   ├── Services.js
│   ├── Portfolio.js
│   ├── Contact.js
│   └── DarkModeToggle.js
public/
├── p1.jpg ... p6.png   -> Portfolio project images
```

## Assumptions / Additional Features
- Portfolio images are placeholder/stock images representing sample client projects.
- Contact form does not send real emails (frontend-only validation + success message), since no backend/email service was specified in the task.
- Dark mode toggle uses a manual class-based approach so it works independent of the OS/system theme setting.
