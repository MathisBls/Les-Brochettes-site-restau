/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://auxbrochettes.fr',
  generateRobotsTxt: true,
  changefreq: 'weekly',
  priority: 0.7,
  exclude: ['/mentions-legales'],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/mentions-legales'],
      },
    ],
  },
  transform: async (config, path) => {
    const priorities = {
      '/': 1.0,
      '/carte': 0.9,
      '/contact': 0.8,
      '/histoire': 0.7,
    }

    return {
      loc: path,
      changefreq: config.changefreq,
      priority: priorities[path] ?? config.priority,
      lastmod: new Date().toISOString(),
    }
  },
}
