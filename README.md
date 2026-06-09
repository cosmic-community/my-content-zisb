# My Content

![App Preview](https://imgix.cosmicjs.com/6e4c8f40-63ce-11f1-ac8c-330ac011d850-autopilot-photo-1467232004584-a241de8bcf5d-1780987369005.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern content management website powered by [Cosmic](https://www.cosmicjs.com). My Content displays your pages, blog posts, and site settings in a fully responsive, SEO-friendly experience built with Next.js 16 and Tailwind CSS.

## Features

- 🏠 **Dynamic Homepage** with hero section pulled from your site settings
- 📄 **Pages** rendered from your Cosmic `pages` content type with hero images and SEO descriptions
- 📝 **Blog** with a listing page and individual post pages, including authors, excerpts, and featured images
- ⚙️ **Site Settings** integration for site title, tagline, logo, contact email, social links, and footer
- 🎨 **Modern, responsive design** with Tailwind CSS and Inter font
- ⚡ **Server-side rendering** for fast loads and great SEO
- 🖼️ **Optimized images** via imgix
- 🔍 **Per-page SEO metadata** generated from your Cosmic content

## Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a27b5b37da35436b10e90a1&clone_repository=6a27b6867da35436b10e90ba)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a headless CMS backend with pages, blog posts, and site settings.
>
> User instructions: A front end and backend based ecommerce or CMS sites."

### Code Generation Prompt

> Build a Next.js application for a content management system called "My Content". The content is managed in Cosmic CMS with the following object types: pages, blog-posts, site-settings. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: A front end and backend based ecommerce or CMS sites.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic SDK](https://www.cosmicjs.com/docs)

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) or Node.js 18+
- A [Cosmic](https://www.cosmicjs.com) account with a bucket containing `pages`, `blog-posts`, and `site-settings` object types

### Installation

1. Clone the repository
2. Install dependencies:

```bash
bun install
```

3. Set up your environment variables (these are provided automatically when cloning in Cosmic):

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all blog posts with depth for connected objects
const { objects: posts } = await cosmic.objects
  .find({ type: 'blog-posts' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch a single page by slug
const { object: page } = await cosmic.objects
  .findOne({ type: 'pages', slug: 'about' })
  .depth(1)
```

## Cosmic CMS Integration

This application reads content directly from your Cosmic bucket:

- **Pages** (`pages`) — headline, content, hero_image, seo_description, published
- **Blog Posts** (`blog-posts`) — content, excerpt, featured_image, author, publish_date, seo_description
- **Site Settings** (`site-settings`) — site_title, tagline, logo, contact_email, social_links, footer_text

Learn more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

### Vercel (Recommended)

1. Push your code to a Git repository
2. Import the project into [Vercel](https://vercel.com)
3. Add the environment variables in the Vercel dashboard
4. Deploy

### Netlify

1. Connect your repository to [Netlify](https://netlify.com)
2. Set the build command to `bun run build`
3. Add your environment variables
4. Deploy

Remember to set `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, and `COSMIC_WRITE_KEY` in your hosting platform's environment variables.
<!-- README_END -->