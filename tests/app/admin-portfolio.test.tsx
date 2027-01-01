import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getAppMocks, mockFetch } from './app-test-mocks';
import EducationList from '@/app/(routes)/(admin)/admin/education/page';
import CreateEducationForm from '@/app/(routes)/(admin)/admin/education/new/page';
import EditEducationPage from '@/app/(routes)/(admin)/admin/education/[id]/edit/page';
import EducationEditForm from '@/app/(routes)/(admin)/admin/education/[id]/edit/EducationEditForm';
import DeleteEducationClient from '@/app/(routes)/(admin)/admin/education/DeleteEducationClient';
import ExperienceList from '@/app/(routes)/(admin)/admin/experience/page';
import CreateExperienceForm from '@/app/(routes)/(admin)/admin/experience/new/page';
import EditExperiencePage from '@/app/(routes)/(admin)/admin/experience/[id]/edit/page';
import ExperienceEditForm from '@/app/(routes)/(admin)/admin/experience/[id]/edit/ExperienceEditForm';
import DeleteExperienceClient from '@/app/(routes)/(admin)/admin/experience/DeleteExperienceClient';
import ProjectList from '@/app/(routes)/(admin)/admin/project/page';
import CreateProjectForm from '@/app/(routes)/(admin)/admin/project/new/page';
import EditProjectPage from '@/app/(routes)/(admin)/admin/project/[id]/edit/page';
import ProjectEditForm from '@/app/(routes)/(admin)/admin/project/[id]/edit/ProjectEditForm';
import DeleteProjectClient from '@/app/(routes)/(admin)/admin/project/DeleteProjectClient';
import TechnologyList from '@/app/(routes)/(admin)/admin/technology/page';
import NewTechnologyPage from '@/app/(routes)/(admin)/admin/technology/new/page';
import EditTechnologyPage from '@/app/(routes)/(admin)/admin/technology/[id]/edit/page';
import TechnologyForm from '@/app/(routes)/(admin)/admin/technology/TechnologyForm';
import DeleteTechnologyClient from '@/app/(routes)/(admin)/admin/technology/DeleteTechnologyClient';
import SeoForm from '@/app/(routes)/(admin)/admin/seo/SeoForm';
import FileUploader from '@/components/materials/uploader/FileUploader';

vi.mock('@/lib/prisma', async () => {
  const { getAppMocks } = await import('./app-test-mocks');
  return { default: getAppMocks().prisma };
});
vi.mock('@/lib/logger', async () => {
  const { getAppMocks } = await import('./app-test-mocks');
  return { logger: { error: getAppMocks().loggerError } };
});
vi.mock('next/navigation', async () => {
  const { getAppMocks } = await import('./app-test-mocks');
  return {
    useRouter: () => getAppMocks().router,
    redirect: getAppMocks().redirect,
    notFound: getAppMocks().notFound,
  };
});

afterEach(() => cleanup());

const appMocks = getAppMocks();

describe('education administration', () => {
  it('renders the empty list', async () => {
    render(await EducationList());
    expect(screen.getByText(/No education entries found/)).toBeInTheDocument();
  });

  it('renders the create form', () => {
    render(<CreateEducationForm />);
    expect(screen.getByRole('heading', { name: /Add Education/ })).toBeInTheDocument();
  });

  it('renders an edit form from the matching record', async () => {
    appMocks.prisma.education.findUnique.mockResolvedValue({
      id: 'education-1',
      degree: 'BSc',
      degreeTitle: 'Computer Science',
      college: 'Example University',
      startTime: '2020',
      graduateTime: '2024',
      certificate: null,
    });
    expect(
      await EditEducationPage({ params: Promise.resolve({ id: 'education-1' }) })
    ).toBeTruthy();
  });

  it('signals not-found for a missing education record', async () => {
    await expect(
      EditEducationPage({ params: Promise.resolve({ id: 'missing' }) })
    ).rejects.toThrow('not-found');
  });

  it('renders education form values', () => {
    render(
      <EducationEditForm
        education={{
          id: 'education-1',
          degree: 'BSc',
          degreeTitle: 'Computer Science',
          college: 'Example University',
          startTime: '2020',
          graduateTime: '2024',
          certificate: null,
        }}
      />
    );
    expect(screen.getByDisplayValue('Computer Science')).toBeInTheDocument();
  });
});

describe('experience administration', () => {
  it('renders the empty list', async () => {
    render(await ExperienceList());
    expect(screen.getByText(/No experience entries found/)).toBeInTheDocument();
  });

  it('renders the create form', () => {
    render(<CreateExperienceForm />);
    expect(screen.getByRole('heading', { name: /Add Experience/ })).toBeInTheDocument();
  });

  it('renders an edit form from the matching record', async () => {
    appMocks.prisma.experience.findUnique.mockResolvedValue({
      id: 'experience-1',
      jobTitle: 'Developer',
      companyName: 'Example Co',
      type: 'Full-time',
      startTime: '2020',
      endTime: '2024',
      location: 'Remote',
      duties: [],
    });
    expect(
      await EditExperiencePage({ params: Promise.resolve({ id: 'experience-1' }) })
    ).toBeTruthy();
  });

  it('signals not-found for a missing experience record', async () => {
    await expect(
      EditExperiencePage({ params: Promise.resolve({ id: 'missing' }) })
    ).rejects.toThrow('not-found');
  });

  it('renders experience form values', () => {
    render(
      <ExperienceEditForm
        experience={{
          id: 'experience-1',
          jobTitle: 'Developer',
          companyName: 'Example Co',
          type: 'Full-time',
          startTime: '2020',
          endTime: '2024',
          location: 'Remote',
          duties: [],
        }}
      />
    );
    expect(screen.getByDisplayValue('Developer')).toBeInTheDocument();
  });
});

describe('project administration', () => {
  it('renders the empty list', async () => {
    render(await ProjectList());
    expect(screen.getByText(/No projects found/)).toBeInTheDocument();
  });

  it('renders the create form', () => {
    render(<CreateProjectForm />);
    expect(screen.getByRole('heading', { name: 'Add Project' })).toBeInTheDocument();
  });

  it('renders an edit form from the matching record', async () => {
    appMocks.prisma.project.findUnique.mockResolvedValue({
      id: 'project-1',
      name: 'Portfolio',
      image: 'https://example.com/image.png',
      githubUrl: null,
      demoUrl: null,
    });
    expect(await EditProjectPage({ params: Promise.resolve({ id: 'project-1' }) })).toBeTruthy();
  });

  it('signals not-found for a missing project record', async () => {
    await expect(
      EditProjectPage({ params: Promise.resolve({ id: 'missing' }) })
    ).rejects.toThrow('not-found');
  });

  it('renders project form values', () => {
    render(
      <ProjectEditForm
        project={{
          id: 'project-1',
          name: 'Portfolio',
          image: 'https://example.com/image.png',
          githubUrl: null,
          demoUrl: null,
        }}
      />
    );
    expect(screen.getByDisplayValue('Portfolio')).toBeInTheDocument();
  });
});

describe('technology administration', () => {
  const technology = {
    id: 'technology-1',
    name: 'Frontend Technology',
    order: 1,
    items: [
      { name: 'React', url: '/images/react.svg' },
      { name: 'Next js', url: '/images/next.svg' },
    ],
  };

  it('renders the empty list', async () => {
    render(await TechnologyList());
    expect(screen.getByText(/No technologies yet/)).toBeInTheDocument();
  });

  it('renders the list with items', async () => {
    appMocks.prisma.technology.findMany.mockResolvedValue([
      { ...technology, items: technology.items.map((item, i) => ({ ...item, id: `item-${i}` })) },
    ]);
    render(await TechnologyList());
    expect(screen.getByText('Frontend Technology')).toBeInTheDocument();
    expect(screen.getByText('Next js')).toBeInTheDocument();
  });

  it('renders the create form', () => {
    render(<NewTechnologyPage />);
    expect(screen.getByRole('heading', { name: 'Add Technology' })).toBeInTheDocument();
  });

  it('renders an edit form from the matching record', async () => {
    appMocks.prisma.technology.findUnique.mockResolvedValue(technology);
    expect(
      await EditTechnologyPage({ params: Promise.resolve({ id: 'technology-1' }) })
    ).toBeTruthy();
  });

  it('signals not-found for a missing technology record', async () => {
    await expect(
      EditTechnologyPage({ params: Promise.resolve({ id: 'missing' }) })
    ).rejects.toThrow('not-found');
  });

  it('renders technology form values', () => {
    render(<TechnologyForm technology={technology} />);
    expect(screen.getByDisplayValue('Frontend Technology')).toBeInTheDocument();
    expect(screen.getByDisplayValue('React')).toBeInTheDocument();
  });

  it('reorders items with the up and down controls', () => {
    render(<TechnologyForm technology={technology} />);

    const inputs = () =>
      Array.from(document.querySelectorAll<HTMLInputElement>('input:not([type="file"])')).map(
        (input) => input.value
      );

    expect(inputs().slice(-4)).toEqual(['React', '/images/react.svg', 'Next js', '/images/next.svg']);

    fireEvent.click(screen.getAllByRole('button', { name: 'Move item down' })[0]);
    expect(inputs().slice(-4)).toEqual(['Next js', '/images/next.svg', 'React', '/images/react.svg']);

    fireEvent.click(screen.getAllByRole('button', { name: 'Move item up' })[1]);
    expect(inputs().slice(-4)).toEqual(['React', '/images/react.svg', 'Next js', '/images/next.svg']);
  });

  it('submits items in their current order', async () => {
    render(<TechnologyForm technology={technology} />);

    fireEvent.click(screen.getAllByRole('button', { name: 'Move item down' })[0]);
    fireEvent.click(screen.getByRole('button', { name: /Save Changes/ }));

    await vi.waitFor(() => expect(appMocks.router.push).toHaveBeenCalledWith('/admin/technology'));

    const [, init] = mockFetch.mock.calls[0];
    expect(init.method).toBe('PATCH');
    expect(JSON.parse(init.body).items).toEqual([
      { name: 'Next js', url: '/images/next.svg' },
      { name: 'React', url: '/images/react.svg' },
    ]);
  });
});

describe('seo administration', () => {
  const seo = {
    title: 'Alireza Jalili | Frontend Developer',
    description: 'Frontend developer',
    descriptionFa: 'توسعه‌دهنده فرانت‌اند',
    keywords: ['React', 'Next.js'],
  };

  it('renders existing SEO values', () => {
    render(<SeoForm seo={seo} />);
    expect(screen.getByDisplayValue('Frontend developer')).toBeInTheDocument();
    expect(screen.getByDisplayValue('React, Next.js')).toBeInTheDocument();
  });

  it('submits keywords split back into an array', async () => {
    render(<SeoForm seo={seo} />);

    fireEvent.change(screen.getByDisplayValue('React, Next.js'), {
      target: { value: ' React , Next.js , ' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Save SEO/ }));

    await vi.waitFor(() => expect(appMocks.router.refresh).toHaveBeenCalled());

    const [url, init] = mockFetch.mock.calls[0];
    expect(url).toBe('/api/seo');
    expect(init.method).toBe('PUT');
    expect(JSON.parse(init.body)).toEqual({
      title: 'Alireza Jalili | Frontend Developer',
      description: 'Frontend developer',
      descriptionFa: 'توسعه‌دهنده فرانت‌اند',
      keywords: ['React', 'Next.js'],
    });
  });
});

describe('image uploader', () => {
  beforeEach(() => {
    Object.defineProperty(URL, 'createObjectURL', {
      value: vi.fn(() => 'blob:preview'),
      writable: true,
      configurable: true,
    });
    Object.defineProperty(URL, 'revokeObjectURL', {
      value: vi.fn(),
      writable: true,
      configurable: true,
    });
  });

  it('renders the upload button', () => {
    render(<FileUploader folder="projects" onUploadSuccess={vi.fn()} />);
    expect(screen.getByRole('button', { name: /Upload Image/ })).toBeInTheDocument();
  });

  it('rejects a non-image file without uploading', async () => {
    const onUploadSuccess = vi.fn();
    render(<FileUploader folder="projects" onUploadSuccess={onUploadSuccess} />);

    const file = new File(['hello'], 'notes.txt', { type: 'text/plain' });
    fireEvent.change(screen.getByRole('button', { name: /Upload Image/ }).previousElementSibling!, {
      target: { files: [file] },
    });

    expect(await screen.findByText('Only image files are allowed')).toBeInTheDocument();
    expect(mockFetch).not.toHaveBeenCalled();
    expect(onUploadSuccess).not.toHaveBeenCalled();
  });

  it('rejects an image larger than 5MB without uploading', async () => {
    const file = new File([new ArrayBuffer(6 * 1024 * 1024)], 'big.png', { type: 'image/png' });
    render(<FileUploader folder="projects" onUploadSuccess={vi.fn()} />);

    fireEvent.change(screen.getByRole('button', { name: /Upload Image/ }).previousElementSibling!, {
      target: { files: [file] },
    });

    expect(await screen.findByText('Image must be smaller than 5MB')).toBeInTheDocument();
    expect(mockFetch).not.toHaveBeenCalled();
  });

  it('uploads a valid image and passes the blob url back', async () => {
    const onUploadSuccess = vi.fn();
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ url: 'https://blob.example.com/projects/cover.png' }),
    });
    render(<FileUploader folder="projects" onUploadSuccess={onUploadSuccess} />);

    const file = new File(['png-bytes'], 'cover.png', { type: 'image/png' });
    fireEvent.change(screen.getByRole('button', { name: /Upload Image/ }).previousElementSibling!, {
      target: { files: [file] },
    });

    await vi.waitFor(() => expect(onUploadSuccess).toHaveBeenCalledWith('https://blob.example.com/projects/cover.png'));
    const [url, init] = mockFetch.mock.calls[0];
    expect(url).toBe('/api/upload?folder=projects');
    expect(init.method).toBe('POST');
    expect(init.headers['Content-Type']).toBe('image/png');
  });
});

describe('portfolio delete controls', () => {
  it.each([
    [
      'education entry',
      <DeleteEducationClient key="education" id="education-1" name="Computer Science" />,
    ],
    [
      'experience entry',
      <DeleteExperienceClient key="experience" id="experience-1" name="Developer" />,
    ],
    ['project', <DeleteProjectClient key="project" id="project-1" name="Portfolio" />],
    [
      'technology',
      <DeleteTechnologyClient key="technology" id="technology-1" name="Frontend Technology" />,
    ],
  ])('opens and cancels the delete confirmation for a %s', (_name, component) => {
    render(component);

    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
    expect(screen.getByText(/This action cannot be undone/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(screen.queryByText(/This action cannot be undone/)).not.toBeInTheDocument();
  });
});
