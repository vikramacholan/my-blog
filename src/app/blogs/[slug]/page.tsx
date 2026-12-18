import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { cache } from 'react';
import JsonLd from '@/components/JsonLd';
import ViewTracker from '@/components/ViewTracker';
import { profile } from '@/data/profile';
import { fetchEntries } from '@/lib/contentful';
import { redis } from '@/lib/redis';
import type { TypeBlogPostSkeleton } from '@/types/contentful';
import { documentToReactComponents, type Options } from '@contentful/rich-text-react-renderer';
import { BLOCKS, INLINES } from '@contentful/rich-text-types';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

const getPost = cache(async (slug: string) => {
  const posts = await fetchEntries<TypeBlogPostSkeleton>({
    content_type: 'blogPost',
    'fields.slug': slug,
    limit: 1,
  });
  return posts?.[0] ?? null;
});

export async function generateStaticParams() {
  const posts = await fetchEntries<TypeBlogPostSkeleton>({ content_type: 'blogPost' });
  return (posts ?? []).map((post) => ({
    slug: post.fields.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const { title, excerpt, publishDate, featuredImage } = post.fields;
  const image = featuredImage && 'fields' in featuredImage ? featuredImage.fields.file?.url : undefined;
  const path = `/blogs/${post.fields.slug}`;

  return {
    title,
    description: excerpt,
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      title,
      description: excerpt,
      publishedTime: publishDate,
      url: path,
      images: image ? [`https:${image}`] : undefined,
      siteName: 'Viklab',
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  // Fetch current view count (read-only — safe in Server Component)
  let viewCount = 0;
  try {
    const count = await redis.get<number>(`pageviews:blog:${slug}`);
    viewCount = count ?? 0;
  } catch (error) {
    console.error('Failed to fetch view count:', error);
  }

  const { title, excerpt, publishDate, featuredImage, author, content } = post.fields;

  const image = featuredImage && 'fields' in featuredImage ? featuredImage.fields.file?.url : undefined;
  const imageUrl = image ? `https:${image}` : null;
  const authorFields = author && 'fields' in author ? author.fields : undefined;
  const avatar = authorFields?.avatar;
  const avatarUrl = avatar && 'fields' in avatar ? avatar.fields.file?.url : undefined;
  const authorName = authorFields?.name || 'Unknown Author';
  const authorAvatarUrl = avatarUrl ? `https:${avatarUrl}` : null;

  const formattedDate = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  }).format(new Date(publishDate));

  // Rich Text Rendering Options
  const renderOptions: Options = {
    renderNode: {
      [BLOCKS.EMBEDDED_ASSET]: (node) => {
        const fileUrl = node.data.target?.fields?.file?.url;
        const title = node.data.target?.fields?.title || 'Embedded Image';
        if (fileUrl) {
          return (
            <div className="relative w-full h-96 my-8">
              <Image 
                src={`https:${fileUrl}`} 
                alt={title} 
                fill 
                className="object-cover rounded-lg" 
              />
            </div>
          );
        }
        return null;
      },
      [BLOCKS.HEADING_2]: (_, children) => (
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">{children}</h2>
      ),
      [BLOCKS.PARAGRAPH]: (_, children) => (
        <p className="text-lg text-gray-700 leading-relaxed mb-6">{children}</p>
      ),
      [BLOCKS.UL_LIST]: (_, children) => (
        <ul className="list-disc pl-8 mb-6 text-lg text-gray-700">{children}</ul>
      ),
      [INLINES.HYPERLINK]: (node, children) => (
        <a href={node.data.uri} className="text-indigo-600 hover:text-indigo-800 underline">
          {children}
        </a>
      )
    }
  };

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: title,
        description: excerpt,
        url: `${profile.url}/blogs/${post.fields.slug}`,
        datePublished: publishDate,
        dateModified: post.sys.updatedAt,
        image: imageUrl ?? undefined,
        author: authorFields?.name ? { '@type': 'Person', name: authorFields.name } : undefined,
      }} />
      <header className="mb-10 text-center">
        <p className="text-base font-medium text-indigo-600 tracking-wide mb-2">
          <time dateTime={publishDate}>{formattedDate}</time>
        </p>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-8 leading-tight">
          {title}
        </h1>
        
        <div className="flex items-center justify-center">
          {authorAvatarUrl ? (
            <div className="relative h-12 w-12 rounded-full overflow-hidden border-2 border-white shadow-sm mr-4">
              <Image
                src={authorAvatarUrl}
                alt={authorName}
                fill
                className="object-cover"
                sizes="48px"
              />
            </div>
          ) : (
            <div className="h-12 w-12 rounded-full bg-gray-200 flex items-center justify-center mr-4 shadow-sm">
              <span className="text-gray-600 font-bold text-lg">{authorName.charAt(0)}</span>
            </div>
          )}
          <div className="text-left">
            <p className="text-lg font-medium text-gray-900">{authorName}</p>
            <a
              href="mailto:vikram@viklab.online"
              className="text-sm text-gray-500 hover:text-indigo-600 transition-colors"
            >
              vikram@viklab.online
            </a>
          </div>

          {/* View count separator & display */}
          <span className="mx-4 h-8 w-px bg-gray-300" aria-hidden="true" />
          <div className="flex items-center gap-1.5 text-gray-500">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.964-7.178Z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
              />
            </svg>
            <span className="text-sm font-medium">
              {viewCount.toLocaleString()} views
            </span>
          </div>
        </div>
      </header>

      {/* Client-side view tracker — fires increment on mount */}
      <ViewTracker slug={slug} />

      {imageUrl && (
        <div className="relative w-full h-[400px] sm:h-[500px] rounded-2xl overflow-hidden shadow-lg mb-12">
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      )}

      <div className="prose prose-indigo prose-lg max-w-none text-gray-800">
        {content ? documentToReactComponents(content, renderOptions) : null}
      </div>
    </article>
  );
}
