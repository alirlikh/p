import { PrismaClient } from '../generated/prisma/index.js';
import { projects } from '../data/static/project.ts';
import { experiences } from '../data/static/experience.ts';
import { educations } from '../data/static/education.ts';
import { technology } from '../data/static/technology.ts';
import { SITE_NAME, SITE_DESCRIPTION, SITE_DESCRIPTION_FA, SITE_KEYWORDS } from '../lib/site.ts';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting data migration...');

  // Migrate Projects
  console.log('Migrating projects...');
  await prisma.project.deleteMany();
  for (const project of projects) {
    await prisma.project.create({
      data: {
        name: project.name,
        image: project.image,
        githubUrl: project.githubUrl,
        demoUrl: project.demoUrl,
      },
    });
  }

  // Migrate Education
  console.log('Migrating education...');
  await prisma.education.deleteMany();
  for (const edu of educations) {
    await prisma.education.create({
      data: {
        degree: edu.degree,
        degreeTitle: edu.degreeTitle,
        college: edu.college,
        startTime: edu.startTime,
        graduateTime: edu.graduateTime,
        certificate: edu.certificate,
      },
    });
  }

  // Migrate Experience
  console.log('Migrating experiences...');
  await prisma.experience.deleteMany();
  for (const exp of experiences) {
    const createdExp = await prisma.experience.create({
      data: {
        jobTitle: exp.jobTitle,
        companyName: exp.companyName,
        type: exp.type,
        startTime: exp.startTime,
        endTime: exp.endTime,
        location: exp.location,
      },
    });

    for (const duty of exp.duties) {
      await prisma.experienceDuty.create({
        data: {
          experienceId: createdExp.id,
          name: duty.name,
          duties: duty.duties,
        },
      });
    }
  }

  // Migrate Technologies
  console.log('Migrating technologies...');
  await prisma.technology.deleteMany();
  for (const [index, tech] of technology.entries()) {
    await prisma.technology.create({
      data: {
        name: tech.name,
        order: index,
        items: {
          create: tech.items.map((item, itemIndex) => ({
            name: item.name,
            url: item.url,
            order: itemIndex,
          })),
        },
      },
    });
  }

  // Site SEO
  console.log('Migrating site SEO...');
  await prisma.siteSeo.upsert({
    where: { id: 1 },
    update: {
      title: SITE_NAME,
      description: SITE_DESCRIPTION,
      descriptionFa: SITE_DESCRIPTION_FA,
      keywords: SITE_KEYWORDS,
    },
    create: {
      id: 1,
      title: SITE_NAME,
      description: SITE_DESCRIPTION,
      descriptionFa: SITE_DESCRIPTION_FA,
      keywords: SITE_KEYWORDS,
    },
  });

  console.log('Migration completed successfully.');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
