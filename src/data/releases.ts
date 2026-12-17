import { getCollection } from 'astro:content';

const RELEASE_POST = /^blog\/release-v(\d+)-(\d+)-(\d+)$/;

export type Release = {
  version: string;
  href: string;
  /** The post's `highlight`, or its excerpt when it has none. */
  highlight: string;
};

/** The newest `blog/release-vX-Y-Z` post, by version rather than by date. */
export async function getLatestRelease(): Promise<Release | undefined> {
  const posts = await getCollection('docs', (entry) => RELEASE_POST.test(entry.id) && !entry.data.draft);
  const releases = posts.map((entry) => {
    const [, major, minor, patch] = RELEASE_POST.exec(entry.id) ?? [];
    return { entry, parts: [major, minor, patch].map(Number) };
  });
  releases.sort((a, b) => compareParts(b.parts, a.parts));

  const newest = releases[0];
  if (!newest) {
    return undefined;
  }
  const { entry, parts } = newest;
  return {
    version: parts.join('.'),
    href: `/${entry.id}/`,
    highlight: entry.data.highlight ?? (typeof entry.data.excerpt === 'string' ? entry.data.excerpt : ''),
  };
}

function compareParts(a: number[], b: number[]): number {
  for (let index = 0; index < a.length; index += 1) {
    const difference = (a[index] ?? 0) - (b[index] ?? 0);
    if (difference !== 0) {
      return difference;
    }
  }
  return 0;
}
