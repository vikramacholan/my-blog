import { createClient, type EntriesQueries, type EntrySkeletonType } from 'contentful';

const space = process.env.CONTENTFUL_SPACE_ID;
const accessToken = process.env.CONTENTFUL_ACCESS_TOKEN;
const contentfulClient = space && accessToken ? createClient({ space, accessToken }) : null;

export async function fetchEntries<T extends EntrySkeletonType>(query: EntriesQueries<T, undefined>) {
  if (!contentfulClient) {
    console.error('Contentful is unavailable: configure CONTENTFUL_SPACE_ID and CONTENTFUL_ACCESS_TOKEN.');
    return null;
  }

  try {
    const entries = await contentfulClient.getEntries<T>(query);
    return entries.items;
  } catch (error) {
    const kind = error instanceof Error ? error.name : 'Unknown error';
    console.error(`Contentful entries request failed (${kind}).`);
    return null;
  }
}
