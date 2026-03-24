import { SitemapStream, streamToPromise } from 'sitemap';
import { createWriteStream } from 'fs';

// Your website URL
const hostname = 'https://www.skylinebusinesssolutions.com';

// Your routes
const links = [
  { url: '/', priority: 1.0 },
  { url: '/about', priority: 0.8 },
  { url: '/services', priority: 0.9 },
  { url: '/blog', priority: 0.9 },
  { url: '/contact', priority: 0.7 },

  // BLOG PAGES (add dynamically later)
  { url: '/blog/seo-strategies', priority: 0.8 },
  { url: '/blog/web-development', priority: 0.8 }
];

const sitemap = new SitemapStream({ hostname });

const writeStream = createWriteStream('./public/sitemap.xml');

links.forEach(link => sitemap.write(link));

sitemap.end();

streamToPromise(sitemap).then((data) => {
  writeStream.write(data.toString());
  console.log("✅ Sitemap Generated");
});