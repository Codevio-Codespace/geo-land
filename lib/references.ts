import projectsJson from '@/data/projects.json';

export interface ProjectReference {
  slug: string;
  period?: string;
  services?: string[];
}

const references = projectsJson as ProjectReference[];
const bySlug = new Map(references.map((reference) => [reference.slug, reference]));

export function referenceFor(slug: string): ProjectReference | null {
  return bySlug.get(slug) || null;
}

export function projectPeriod(slug: string, year: number | null | undefined): string {
  const reference = referenceFor(slug);
  if (reference?.period) return reference.period;
  return year ? String(year) : '';
}

export function projectServices(slug: string): string[] {
  return referenceFor(slug)?.services || [];
}
