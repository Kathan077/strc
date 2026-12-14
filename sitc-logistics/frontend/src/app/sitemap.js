import { getAllPosts } from '@/data/blogData';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://srtclogistics.com').replace(/\/$/, '');
const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const STATIC_ROUTES = [
  { path: '', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/about', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/services', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/technology', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/fleet', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/industries', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/blog', changeFrequency: 'weekly', priority: 0.85 },
  { path: '/contact', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/quote', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/tracking', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/privacy-policy', changeFrequency: 'yearly', priority: 0.3 },
];

async function getBlogPostsForSitemap() {
  try {
    const res = await fetch(`${API_BASE}/api/blogs`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(4000),
    });
    if (res.ok) {
      const json = await res.json();
      if (Array.isArray(json?.data) && json.data.length > 0) {
        return json.data;
      }
    }
  } catch {
    // Fall back to local static blog posts
  }
  return getAllPosts();
}

export default async function sitemap() {
  const now = new Date();

  const staticEntries = STATIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const posts = await getBlogPostsForSitemap();
  const blogEntries = posts
    .filter((post) => post?.slug)
    .map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: post.updatedAt ? new Date(post.updatedAt) : post.publishedAt ? new Date(post.publishedAt) : now,
      changeFrequency: 'monthly',
      priority: 0.75,
    }));

  return [...staticEntries, ...blogEntries];
}
