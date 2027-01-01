'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import Input from '@/components/materials/form/Input';
import Textarea from '@/components/materials/form/Textarea';
import Button from '@/components/materials/form/Button';

interface SeoFormProps {
  seo: {
    title: string | null;
    description: string;
    descriptionFa: string;
    keywords: string[];
  };
}

export default function SeoForm({ seo }: SeoFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState({
    title: seo.title ?? '',
    description: seo.description,
    descriptionFa: seo.descriptionFa,
    keywords: seo.keywords.join(', '),
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrors({});

    try {
      const response = await fetch('/api/seo', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: formData.title.trim() || null,
          description: formData.description.trim(),
          descriptionFa: formData.descriptionFa.trim(),
          keywords: formData.keywords
            .split(',')
            .map((k) => k.trim())
            .filter(Boolean),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.details?.fieldErrors) {
          const fieldErrors: Record<string, string> = {};
          Object.entries(data.details.fieldErrors).forEach(([key, value]) => {
            fieldErrors[key] = (value as string[])[0];
          });
          setErrors(fieldErrors);
        } else {
          setErrors({ submit: data.error || 'Failed to save SEO data' });
          toast.error(data.error || 'Failed to save SEO data');
        }
        return;
      }

      toast.success('SEO data saved successfully!');
      router.refresh();
    } catch {
      setErrors({ submit: 'Network error. Please try again.' });
      toast.error('Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-4xl font-bold">SEO</h1>
        <p className="text-gray-400">Site-wide title, description and keywords used in page metadata</p>
      </div>

      <form onSubmit={handleSubmit} className="rounded-[40px] bg-gray-800 border-2 border-gray-700 p-8 space-y-6">
        {errors.submit && (
          <div className="p-4 rounded-lg bg-red-500/20 border border-red-500 text-red-500">
            {errors.submit}
          </div>
        )}

        <div>
          <Input
            label="Site Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Alireza Jalili | Frontend Developer"
            maxLength={120}
            error={errors.title}
          />
          <p className="mt-1 text-xs text-gray-500">{formData.title.length}/120 · leave empty to use the default</p>
        </div>

        <div>
          <Textarea
            label="Description (English)"
            name="description"
            rows={3}
            value={formData.description}
            onChange={handleChange}
            placeholder="Frontend developer creating dynamic, user-friendly websites..."
            required
            error={errors.description}
          />
          <p className="mt-1 text-xs text-gray-500">{formData.description.length}/300</p>
        </div>

        <div dir="rtl">
          <Textarea
            label="توضیحات (فارسی)"
            name="descriptionFa"
            rows={3}
            value={formData.descriptionFa}
            onChange={handleChange}
            placeholder="علیرضا جلیلی، توسعه‌دهنده فرانت‌اند..."
            required
            error={errors.descriptionFa}
          />
          <p className="mt-1 text-xs text-gray-500" dir="ltr">{formData.descriptionFa.length}/300</p>
        </div>

        <div>
          <Textarea
            label="Keywords"
            name="keywords"
            rows={3}
            value={formData.keywords}
            onChange={handleChange}
            placeholder="frontend developer, React developer, Next.js developer"
            required
            error={errors.keywords}
          />
          <p className="mt-1 text-xs text-gray-500">Separate keywords with commas</p>
        </div>

        <Button type="submit" variant="primary" size="large" isLoading={isLoading} className="flex-1">
          💾 Save SEO
        </Button>
      </form>
    </div>
  );
}
