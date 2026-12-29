import prisma from '@/lib/prisma';

const getTechnology = async () => {
  try {
    return await prisma.technology.findMany({
      include: { items: { orderBy: { order: 'asc' } } },
      orderBy: { order: 'asc' },
    });
  } catch (error) {
    console.error('Error fetching technologies:', error);
    throw new Error('Failed to fetch technologies');
  }
};

export default getTechnology;
