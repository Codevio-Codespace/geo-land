import type { MetadataRoute } from 'next';
import { getPublicProjects } from '@/lib/content';
import { SITE_URL } from '@/lib/supabase/config';

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const pages: MetadataRoute.Sitemap = [
    { path: '/', en: '/', sq: '/sq' },
    { path: '/about', en: '/about', sq: '/sq/about' },
    { path: '/services', en: '/services', sq: '/sq/services' },
    { path: '/projects', en: '/projects', sq: '/sq/projects' },
    { path: '/technology', en: '/technology', sq: '/sq/technology' },
    { path: '/contact', en: '/contact', sq: '/sq/contact' },
  ].flatMap(({ en, sq }) => [
    {
      url: SITE_URL + en,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: en === '/' ? 1 : 0.8,
      alternates: { languages: { en: SITE_URL + en, sq: SITE_URL + sq } },
    },
    {
      url: SITE_URL + sq,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
      alternates: { languages: { en: SITE_URL + en, sq: SITE_URL + sq } },
    },
  ]);
  const projects = await getPublicProjects();
  const projectPages: MetadataRoute.Sitemap = projects.flatMap((p) => {
    const en = `/project/${p.slug}`;
    const sq = `/sq/project/${p.slug}`;
    return [
      {
        url: SITE_URL + en,
        lastModified,
        changeFrequency: 'monthly' as const,
        priority: 0.8,
        alternates: { languages: { en: SITE_URL + en, sq: SITE_URL + sq } },
      },
      {
        url: SITE_URL + sq,
        lastModified,
        changeFrequency: 'monthly' as const,
        priority: 0.6,
        alternates: { languages: { en: SITE_URL + en, sq: SITE_URL + sq } },
      },
    ];
  });
  return [...pages, ...projectPages];
}
