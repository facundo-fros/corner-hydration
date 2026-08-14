import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://www.cornerhydration.com';

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/unsubscribe', '/preview'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
