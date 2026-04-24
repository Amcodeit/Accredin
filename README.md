# Accredian Enterprise – Landing Page Clone

A production-quality clone of the [Accredian Enterprise](https://enterprise.accredian.com/) landing page, built with **Next.js 16** (App Router) and **Tailwind CSS v4**.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=nextdotjs)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=flat-square&logo=tailwindcss)
![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)

---

## ✨ Features

- **13 Fully Responsive Sections** — Hero, Stats, Clients, Accredian Edge, Domain Expertise, Course Segmentation, Who Should Join, CAT Framework, How It Works, FAQs, Testimonials, Footer
- **Smooth Animations** — Scroll-triggered fade/slide/scale animations via Intersection Observer
- **Animated Counters** — Stats section with ease-out cubic count-up effect
- **Logo Marquee** — CSS-only infinite scrolling client logos
- **Testimonial Carousel** — Auto-scrolling cards with manual navigation
- **FAQ Accordion** — Category tabs + expandable questions
- **Lead Capture Modal** (Bonus) — Full form with validation + API integration
- **API Route** (Bonus) — `POST /api/leads` endpoint for lead storage
- **Sticky Navbar** — Active section highlighting + smooth scroll navigation
- **Mobile-First Responsive Design** — Tested at 375px, 768px, 1440px
- **SEO Optimized** — Meta tags, Open Graph, Twitter cards, semantic HTML

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd accredian-enterprise

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

### Deploy to Vercel

```bash
npx vercel
```

Or connect your GitHub repository to [Vercel Dashboard](https://vercel.com/dashboard) for automatic deployments.

---

## 🏗️ Approach Taken

### Architecture
- **Next.js App Router** — Leverages React Server Components for SEO and performance
- **Component-Based Design** — 14 reusable components, each handling one visual section
- **Centralized Data** — All content lives in `src/lib/data.js` for easy editing
- **Custom Hooks** — `useInView` (scroll animations) and `useCountUp` (number counters)

### Design Decisions
1. **Tailwind CSS v4** — Used the new `@theme inline` directive for custom design tokens (colors, fonts, animations)
2. **No Image Dependencies** — Instead of copying Accredian's proprietary images, built a mock dashboard visualization in the hero section using pure CSS/JSX
3. **In-Memory API** — Lead capture uses server-side in-memory storage (easily swappable with a database)
4. **Accessibility** — All interactive elements have `aria-labels`, keyboard navigation support, and proper semantic HTML

### Project Structure
```
src/
├── app/
│   ├── api/leads/route.js    # Lead capture API endpoint
│   ├── globals.css           # Design system + Tailwind config
│   ├── layout.js             # Root layout with SEO metadata
│   └── page.js               # Main page composing all sections
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── Stats.jsx
│   ├── Clients.jsx
│   ├── AccredianEdge.jsx
│   ├── DomainExpertise.jsx
│   ├── CourseSegmentation.jsx
│   ├── WhoShouldJoin.jsx
│   ├── CATFramework.jsx
│   ├── HowWeDeliver.jsx
│   ├── FAQs.jsx
│   ├── Testimonials.jsx
│   ├── Footer.jsx
│   └── LeadCaptureModal.jsx
└── lib/
    ├── data.js               # All content/text data
    ├── useInView.js          # Intersection Observer hook
    └── useCountUp.js         # Animated counter hook
```

---

## 🤖 AI Usage Explanation

AI tools were used extensively during development:

### Where AI Helped
- **Antigravity (Claude)** — Used for:
  - Scaffolding the initial project structure and component architecture
  - Generating all component code with Tailwind CSS styling
  - Creating the design system (color palette, animations, typography)
  - Writing custom hooks (`useInView`, `useCountUp`)
  - Building the lead capture API route
  - Content generation for FAQ answers, testimonial quotes, and domain descriptions
  - Debugging CSS @import ordering issues with Tailwind v4
  - Generating this README

### What Was Modified/Improved Manually
- Reviewed and approved the implementation plan before code generation
- Provided feedback on open questions (Git setup, branding preferences)
- Content direction and section priorities based on the reference site
- Final deployment and GitHub push will be done manually

---

## 🔮 Improvements With More Time

1. **Database Integration** — Replace in-memory storage with MongoDB/Supabase for persistent lead data
2. **Real Client Logos** — Replace text-based logo placeholders with actual SVG logos
3. **Page Transitions** — Add Framer Motion for smoother, physics-based animations
4. **Dark Mode** — Add a theme toggle with system preference detection
5. **Blog/Case Studies** — Add dynamic pages with content from a CMS
6. **Analytics** — Integrate Google Analytics or Mixpanel for user behavior tracking
7. **Testing** — Add Playwright/Cypress E2E tests and Jest unit tests for hooks
8. **i18n** — Multi-language support for global enterprise reach
9. **Performance** — Lazy load below-the-fold sections with `next/dynamic`
10. **Admin Dashboard** — Protected route to view and manage captured leads

---

## 📝 License

MIT © 2026
