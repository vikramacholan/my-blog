# Viklab profile and articles

Viklab is a professional profile and headless blog built with Next.js App Router, TypeScript, Tailwind CSS, and Contentful.

- `/` is the profile and contract contact page. Edit the public profile copy in [`src/data/profile.ts`](./src/data/profile.ts).
- `/resume.pdf` is a direct download served from [`public/resume.pdf`](./public/resume.pdf). Replace it with a public-safe PDF when updating the resume. Keep personal contact details and confidential figures out of the asset.
- `/blogs/[slug]` retains the existing article URLs. The shared sidebar links to both articles and case studies; mobile visitors can jump to it from the top navigation.

## Architecture

This project is designed to be highly maintainable and performant:
- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS
- **CMS Integration**: Contentful Delivery API
- **Caching**: Pages use App Router revalidation; Contentful supplies the writing sections, not the profile copy.

## Contentful Configuration

You must configure the following content models in your Contentful space exactly as specified in `.agents/rules/contentful-schema.md`:
1. `author`
2. `category`
3. `seoMetadata`
4. `blogPost`

To publish a case study, create and publish a `category` entry with the title **Case Study** and slug `case-study`, then link it in the `categories` field of a `blogPost` and publish the post. That entry will appear in **Case studies** rather than **Articles**, with the same `/blogs/[slug]` route. No schema changes are needed.

## Environment Variables

The profile and resume work without CMS credentials. To load the writing sections, create a `.env.local` file in the root of the project with the following keys:
```env
# Your Contentful Space ID
CONTENTFUL_SPACE_ID=your_space_id

# Your Contentful Delivery API access token
CONTENTFUL_ACCESS_TOKEN=your_access_token
```

> **Warning:** Never commit `.env.local` or your API keys to version control!

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Agent OS

This project uses an Agent OS configuration located in the `.agents/` directory.
It defines strict architectural rules, Tailwind conventions, and Contentful integration standards to ensure consistent code quality from AI agents.
