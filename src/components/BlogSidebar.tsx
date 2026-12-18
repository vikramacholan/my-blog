import Image from 'next/image';
import Link from 'next/link';
import type { Entry } from 'contentful';
import { profile } from '@/data/profile';
import { fetchEntries } from '@/lib/contentful';
import type { TypeBlogPostSkeleton } from '@/types/contentful';
import ThemeSwitcher from './ThemeSwitcher';

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

function PostList({ posts, empty }: { posts: Entry<TypeBlogPostSkeleton, undefined>[]; empty: string }) {
  if (posts.length === 0) {
    return <p className="mt-2 text-sm text-gray-600">{empty}</p>;
  }

  return (
    <ul className="mt-2 space-y-1">
      {posts.map(({ sys, fields }) => {
        const { title, slug, publishDate, featuredImage, author } = fields;
        const imageUrl = featuredImage && 'fields' in featuredImage ? featuredImage.fields.file?.url : undefined;
        const authorName = author && 'fields' in author ? author.fields.name : undefined;

        return (
          <li key={sys.id}>
            <Link
              href={`/blogs/${slug}`}
              className="group flex gap-3 rounded-lg p-2 hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-indigo-600"
            >
              {imageUrl ? (
                <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-md">
                  <Image src={`https:${imageUrl}`} alt="" fill className="object-cover" sizes="80px" />
                </div>
              ) : null}
              <div className="min-w-0">
                <p className="text-sm font-semibold text-gray-900 group-hover:text-indigo-600">{title}</p>
                <p className="mt-1 text-xs text-gray-600">
                  <time dateTime={publishDate}>{dateFormatter.format(new Date(publishDate))}</time>
                  {authorName && ` | ${authorName}`}
                </p>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default async function BlogSidebar() {
  const posts = (await fetchEntries<TypeBlogPostSkeleton>({
    content_type: 'blogPost',
    order: ['-fields.publishDate'],
  })) ?? [];
  const caseStudies: Entry<TypeBlogPostSkeleton, undefined>[] = [];
  const articles: Entry<TypeBlogPostSkeleton, undefined>[] = [];

  for (const post of posts) {
    const isCaseStudy = post.fields.categories?.some((category) =>
      category && 'fields' in category && category.fields.slug === 'case-study',
    );
    (isCaseStudy ? caseStudies : articles).push(post);
  }

  return (
    <aside id="writing" tabIndex={-1} className="w-full shrink-0 border-t border-gray-200 bg-white [scrollbar-gutter:stable] lg:w-80 lg:overflow-y-auto lg:border-l lg:border-t-0 xl:w-96">
      <div className="space-y-6 p-6">
        <nav aria-label="Site navigation">
          <Link href="/" className="text-lg font-bold text-gray-900 hover:text-indigo-600">Viklab</Link>
          <ul className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold">
            <li><Link href="/" className="text-indigo-600 hover:underline">Profile</Link></li>
            <li><a href={profile.resumePath} download="Vikramacholan-Kandasamy-Resume.pdf" className="text-indigo-600 hover:underline">Resume</a></li>
            <li><a href={`mailto:${profile.email}`} className="text-indigo-600 hover:underline">Email</a></li>
          </ul>
        </nav>
        <ThemeSwitcher />
        <h2 className="text-xl font-bold text-gray-900 mb-6">All Posts</h2>
        <div className="space-y-6">
          {posts.map((post) => {
            const { title, slug, excerpt, publishDate, featuredImage, author } = post.fields as any;
            
            const imageUrl = featuredImage?.fields?.file?.url 
              ? `https:${featuredImage.fields.file.url}` 
              : null;
              
            const authorName = author?.fields?.name || 'Unknown Author';
            const authorAvatarUrl = author?.fields?.avatar?.fields?.file?.url 
              ? `https:${author.fields.avatar.fields.file.url}` 
              : null;
              
            const formattedDate = new Intl.DateTimeFormat('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            }).format(new Date(publishDate));

            return (
              <Link 
                key={post.sys.id} 
                href={`/blogs/${slug}`} 
                className="group flex flex-col rounded-lg overflow-hidden transition-all duration-300 hover:bg-gray-50 border border-transparent hover:border-gray-200 p-3 -mx-3"
              >
                <div className="flex items-start space-x-4">
                  {imageUrl ? (
                    <div className="flex-shrink-0 relative h-20 w-24 rounded-md overflow-hidden shadow-sm">
                      <Image
                        src={imageUrl}
                        alt={title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-110"
                        sizes="96px"
                      />
                    </div>
                  ) : (
                    <div className="flex-shrink-0 relative h-20 w-24 rounded-md bg-gradient-to-br from-indigo-500 to-purple-600 shadow-sm" />
                  )}
                  
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-indigo-600 mb-1">
                      <time dateTime={publishDate}>{formattedDate}</time>
                    </p>
                    <p className="text-base font-semibold text-gray-900 line-clamp-2 mb-1 group-hover:text-indigo-600 transition-colors">
                      {title}
                    </p>
                    <p className="text-xs text-gray-500 line-clamp-1">
                      {authorName}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
        
        {posts.length === 0 && (
          <div className="text-center text-gray-500 py-12 text-sm">
            No blog posts found.
          </div>
        )}

        <div className="mt-8 pt-6 border-t border-gray-200 text-center">
          <a
            href="mailto:vikram@viklab.online"
            className="text-sm text-gray-500 hover:text-indigo-600 transition-colors"
          >
            vikram@viklab.online
          </a>
        </div>
      </div>
    </aside>
  );
}
