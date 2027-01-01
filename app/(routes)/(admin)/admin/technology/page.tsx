import Link from 'next/link';
import prisma from '@/lib/prisma';
import Button from '@/components/materials/form/Button';
import DeleteTechnologyClient from './DeleteTechnologyClient';

async function TechnologyList() {
  const technologies = await prisma.technology.findMany({
    include: { items: { orderBy: { order: 'asc' } } },
    orderBy: { order: 'asc' },
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold">Technologies</h1>
        <Link href="/admin/technology/new">
          <Button variant="primary" size="medium">
            ➕ Add Technology
          </Button>
        </Link>
      </div>

      <div className="grid gap-4">
        {technologies.length === 0 ? (
          <div className="text-center p-12 border-2 border-dashed border-gray-700 rounded-3xl text-gray-500">
            No technologies yet. Start by adding one!
          </div>
        ) : (
          <div className="space-y-3">
            {technologies.map((technology) => (
              <div
                key={technology.id}
                className="rounded-[40px] bg-gray-800 border-2 border-gray-700 p-6 hover:border-gray-600 transition-all"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold">
                      {technology.name}{' '}
                      <span className="text-xs font-normal text-gray-400">#{technology.order}</span>
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 text-sm text-gray-400 mt-2">
                      {technology.items.length === 0 ? (
                        <span className="italic">No items</span>
                      ) : (
                        technology.items.map((item) => (
                          <span
                            key={item.id}
                            className="px-2 py-1 rounded-full bg-gray-700 text-xs"
                            title={item.url}
                          >
                            {item.name}
                          </span>
                        ))
                      )}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Link
                      href={`/admin/technology/${technology.id}/edit`}
                      className="text-sm text-purple-300 hover:text-purple-200 transition-colors"
                    >
                      Edit
                    </Link>
                    <DeleteTechnologyClient id={technology.id} name={technology.name} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default TechnologyList;
