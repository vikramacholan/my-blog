import type { MetadataRoute } from 'next';
import { profile } from '@/data/profile';
import { fetchEntries } from '@/lib/contentful';
import type { TypeBlogPostSkeleton } from '@/types/contentful';

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await fetchEntries<TypeBlogPostSkeleton>({ content_type: 'blogPost' });

  return [
    { url: `${profile.url}/` },
    ...(posts ?? []).map(({ fields, sys }) => ({
      url: `${profile.url}/blogs/${fields.slug}`,
      lastModified: sys.updatedAt,
    })),
  ];
}
