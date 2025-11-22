# Riajul Islam - Portfolio

A modern, responsive portfolio website built with Next.js 15, Tailwind CSS v4, and Framer Motion. Showcasing my work as a Frontend Developer with 3.5+ years of experience.

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-38B2AC?style=flat-square&logo=tailwind-css)
![Framer Motion](https://img.shields.io/badge/Framer%20Motion-11-FF0055?style=flat-square&logo=framer)

## Features

- **Modern Design** - Clean, professional UI with glassmorphism effects
- **Responsive** - Fully optimized for mobile, tablet, and desktop
- **Dark/Light Mode** - Theme toggle with smooth transitions
- **Animations** - Smooth scroll animations with Framer Motion
- **Performance Optimized** - Lazy loading, code splitting, and optimized assets
- **SEO Ready** - Meta tags, Open Graph, Twitter cards
- **Accessibility** - WCAG compliant with keyboard navigation and screen reader support
- **Custom Cursor** - Interactive cursor effects (desktop only)

## Tech Stack

- **Framework:** Next.js 15 (Pages Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** React Icons
- **Fonts:** Geist Sans & Geist Mono
- **Deployment:** Vercel

## Sections

1. **Hero** - Introduction with typing animation and parallax effects
2. **About** - Profile summary with statistics
3. **Skills** - Technical skills with categorized display
4. **Experience** - Work history timeline
5. **Projects** - Featured projects with case study modals
6. **Testimonials** - Client/colleague testimonials carousel
7. **GitHub Activity** - Real-time GitHub contribution stats
8. **Blog** - Articles and blog posts
9. **Contact** - Contact form with EmailJS integration

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone https://github.com/riajulislam17/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Configuration

### Personal Information

Edit `src/utils/constants.ts` to update:

- Personal details (name, email, phone, location)
- Social links (GitHub, LinkedIn, etc.)
- Work experience
- Projects and case studies
- Skills and technologies
- Testimonials
- Blog posts

### EmailJS Setup (Optional)

For contact form functionality:

1. Create an account at [EmailJS](https://www.emailjs.com/)
2. Create a service and email template
3. Add environment variables:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

### Theme Customization

Colors and theme variables are defined in `src/styles/globals.css`:

```css
:root {
  --primary: #8b5cf6;
  --secondary: #7c3aed;
  --accent: #3b82f6;
}
```

## Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx      # Navigation header
│   ├── Hero.tsx        # Hero section
│   ├── About.tsx       # About section
│   ├── Skills.tsx      # Skills display
│   ├── Experience.tsx  # Work experience
│   ├── Projects.tsx    # Projects showcase
│   ├── Testimonials.tsx # Testimonials carousel
│   ├── GitHubActivity.tsx # GitHub stats
│   ├── Blog.tsx        # Blog posts
│   ├── Contact.tsx     # Contact form
│   └── ...
├── context/            # React contexts
│   └── ThemeContext.tsx # Theme provider
├── hooks/              # Custom hooks
├── pages/              # Next.js pages
│   ├── _app.tsx       # App wrapper
│   ├── index.tsx      # Home page
│   └── 404.tsx        # 404 page
├── styles/
│   └── globals.css    # Global styles
└── utils/
    ├── constants.ts   # Site configuration
    └── types.ts       # TypeScript types
```

## Build

```bash
npm run build
```

## Deployment

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/riajulislam17/portfolio)

1. Push to GitHub
2. Import project to Vercel
3. Deploy automatically

### Other Platforms

Build and start:
```bash
npm run build
npm run start
```

## Performance

Lighthouse scores optimized for:
- Performance
- Accessibility
- Best Practices
- SEO

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

**MD. Riajul Islam**

- Email: riajul22.cse.bd@gmail.com
- LinkedIn: [riajulislam17](https://www.linkedin.com/in/riajulislam17)
- GitHub: [riajulislam17](https://github.com/riajulislam17)

---

Made with Next.js & Framer Motion
