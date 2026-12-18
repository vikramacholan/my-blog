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
  const posts = await fetchEntries<TypeBlogPostSkeleton>({
    content_type: 'blogPost',
    order: ['-fields.publishDate'],
  });
  const caseStudies: Entry<TypeBlogPostSkeleton, undefined>[] = [];
  const articles: Entry<TypeBlogPostSkeleton, undefined>[] = [];

  for (const post of posts ?? []) {
    const isCaseStudy = post.fields.categories?.some((category) =>
      category && 'fields' in category && category.fields.slug === 'case-study',
    );
    (isCaseStudy ? caseStudies : articles).push(post);
  }

  return (
    <aside id="writing" tabIndex={-1} className="w-full shrink-0 border-t border-gray-200 bg-white lg:w-80 lg:overflow-y-auto lg:border-l lg:border-t-0 xl:w-96">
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
        <nav aria-label="Writing" className="space-y-6">
          {posts === null ? (
            <p className="text-sm text-gray-600">Articles and case studies are temporarily unavailable.</p>
          ) : (
            <>
              <section aria-labelledby="sidebar-cases">
                <h2 id="sidebar-cases" className="text-base font-bold text-gray-900">Case studies</h2>
                <PostList posts={caseStudies} empty="No case studies published yet." />
              </section>
              <section aria-labelledby="sidebar-articles">
                <h2 id="sidebar-articles" className="text-base font-bold text-gray-900">Articles</h2>
                <PostList posts={articles} empty="No articles published yet." />
              </section>
            </>
          )}
        </nav>
      </div>
    </aside>
  );
}
