import prisma from '@/lib/prisma';
import { notFound } from 'next/navigation';
import TechnologyForm from '../../TechnologyForm';

export default async function EditTechnologyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const technology = await prisma.technology.findUnique({
    where: { id },
    include: { items: { orderBy: { order: 'asc' } } },
  });

  if (!technology) {
    notFound();
  }

  return <TechnologyForm technology={technology} />;
}
