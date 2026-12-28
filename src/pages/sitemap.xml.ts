import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { BOARDS } from '../data/boards';
import { absoluteUrl } from '../data/paths';

const staticPaths = [
  '/',
  '/guides',
  '/about',
  '/privacy',
  '/affiliate-disclosure',
  '/contact',
  '/printables/windowsill-herb-cheat-sheet',
];

export const GET: APIRoute = async () => {
  const posts = await getCollection('posts');
  const paths = [
    ...staticPaths,
    ...BOARDS.map((board) => `/boards/${board.slug}`),
    ...posts.map((post) => `/posts/${post.id}`),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => `  <url><loc>${absoluteUrl(path)}</loc></url>`).join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
