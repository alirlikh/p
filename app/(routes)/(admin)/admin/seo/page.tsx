import getSiteSeo from '@/data/server/getSiteSeo';
import SeoForm from './SeoForm';

export default async function SeoPage() {
  const seo = await getSiteSeo();

  return (
    <SeoForm
      seo={{
        title: seo.title,
        description: seo.description,
        descriptionFa: seo.descriptionFa,
        keywords: seo.keywords,
      }}
    />
  );
}
