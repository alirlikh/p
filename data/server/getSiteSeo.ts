import { unstable_cache } from 'next/cache';
import prisma from '@/lib/prisma';
import { SITE_DESCRIPTION, SITE_DESCRIPTION_FA, SITE_KEYWORDS } from '@/lib/site';

const getSiteSeo = unstable_cache(
  async () => {
    try {
      const seo = await prisma.siteSeo.findUnique({ where: { id: 1 } });
      if (seo) return seo;
    } catch (error) {
      console.error('Error fetching site SEO:', error);
    }
    // Fallback to constants so the site boots before seeding
    return {
      id: 1,
      title: null,
      description: SITE_DESCRIPTION,
      descriptionFa: SITE_DESCRIPTION_FA,
      keywords: SITE_KEYWORDS,
      updatedAt: new Date(),
    };
  },
  ['site-seo'],
  { revalidate: 3600, tags: ['site-seo'] }
);

export default getSiteSeo;
