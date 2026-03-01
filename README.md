# Developer Portfolio

A modern, high-performance developer portfolio built with Next.js 15, React 19, Tailwind CSS 4, and shadcn/ui.

## Features

- ⚡ **Performance**: Built on Next.js App Router with Server Components
- 🎨 **Design**: Tailwind CSS 4 with a custom design system and dark mode support
- 📱 **Responsive**: Mobile-first approach for all screen sizes
- 🌐 **Internationalization**: Content management system for English and Thai
- 🔍 **SEO**: Optimized metadata, sitemap, JSON-LD, and Open Graph tags
- ♿ **Accessibility**: Keyboard navigation, ARIA labels, and semantic HTML

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or pnpm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/portfolio.git
   cd portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   pnpm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   # Populate .env.local with any necessary values
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm start`: Start production server
- `npm run lint`: Run ESLint checks
- `npm run format`: Fix linting issues automatically

## Content Management

### Adding Projects

To add a new project, edit `src/content/projects.ts` and add a new object to the `projects` array:

```typescript
{
  slug: "project-name",
  title: "Project Title",
  summary: "Short description...",
  role: "Lead Developer",
  techStack: ["React", "Next.js", "TypeScript"],
  tags: ["Web App", "Open Source"],
  period: "2024",
  problem: "Detailed problem statement...",
  solution: "How you solved it...",
  results: ["Metric 1", "Metric 2"],
  screenshots: ["/projects/demo-1.jpg"], // Place images in public/projects/
  links: {
    demo: "https://demo.com",
    github: "https://github.com/..."
  }
}
```

### Internationalization (EN/TH)

Content is managed in `src/content/site.ts`. The structure follows a dictionary pattern.

To switch languages, use the language toggle in the navigation bar. The preference is persisted in local storage.

## Deployment on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new).

1. Push your code to a GitHub repository.
2. Go to Vercel and "Import Project".
3. Select your repository.
4. Leave the build settings as default.
5. Click **Deploy**.

For more details, check out [Next.js Deployment Documentation](https://nextjs.org/docs/deployment).
