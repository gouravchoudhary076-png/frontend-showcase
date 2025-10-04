/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://yourdomain.com', // ← apna real domain yahan dal do
  generateRobotsTxt: false,          // ← automatically robots.txt bhi generate karega
  changefreq: 'weekly',             // ← search engines ko update frequency batao
  priority: 0.7,                     // ← default priority
  sitemapSize: 5000,                 // ← max URLs per sitemap
  exclude: ['/admin/*', '/login/*', '/dashboard/*'], // ← private routes block
  robotsTxtOptions: {
    additionalSitemaps: [
      'https://yourdomain.com/my-custom-sitemap.xml', // optional, agar custom sitemap ho
    ],
  },
};
