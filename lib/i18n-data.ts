import projectsSqJson from '@/data/projects.sq.json';
import servicesSqJson from '@/data/services.sq.json';
import milestonesSqJson from '@/data/milestones.sq.json';
import type { Locale } from './i18n';
import type { MilestoneRow, ProjectRow, ServiceRow } from './db-types';

interface ProjectTranslation {
  title?: string;
  org?: string;
  desc?: string;
}

interface ServiceTranslation {
  name?: string;
  short_scope?: string;
  scope_items?: string;
  scope_paragraph?: string;
  deliverables?: string;
}

const projectTranslations = projectsSqJson as Record<string, ProjectTranslation>;
const serviceTranslations = servicesSqJson as Record<string, ServiceTranslation>;
const milestoneTranslations = milestonesSqJson as Record<string, string>;

export function localizeProject(project: ProjectRow, locale: Locale): ProjectRow {
  if (locale !== 'sq') return project;
  const tr = projectTranslations[project.slug];
  if (!tr) return project;
  return {
    ...project,
    title: tr.title || project.title,
    org: tr.org !== undefined ? tr.org : project.org,
    description: tr.desc !== undefined ? tr.desc : project.description,
  };
}

export function localizeProjects(projects: ProjectRow[], locale: Locale): ProjectRow[] {
  if (locale !== 'sq') return projects;
  return projects.map((project) => localizeProject(project, locale));
}

export function localizeService(service: ServiceRow, locale: Locale): ServiceRow {
  if (locale !== 'sq') return service;
  const tr = serviceTranslations[service.anchor];
  if (!tr) return service;
  return {
    ...service,
    name: tr.name || service.name,
    short_scope: tr.short_scope !== undefined ? tr.short_scope : service.short_scope,
    scope_items: tr.scope_items !== undefined ? tr.scope_items : service.scope_items,
    scope_paragraph: tr.scope_paragraph !== undefined ? tr.scope_paragraph : service.scope_paragraph,
    deliverables: tr.deliverables !== undefined ? tr.deliverables : service.deliverables,
  };
}

export function localizeServices(services: ServiceRow[], locale: Locale): ServiceRow[] {
  if (locale !== 'sq') return services;
  return services.map((service) => localizeService(service, locale));
}

export function localizeMilestone(milestone: MilestoneRow, locale: Locale): MilestoneRow {
  if (locale !== 'sq') return milestone;
  const text = milestoneTranslations[milestone.text];
  if (!text) return milestone;
  return { ...milestone, text };
}

export function localizeMilestones(milestones: MilestoneRow[], locale: Locale): MilestoneRow[] {
  if (locale !== 'sq') return milestones;
  return milestones.map((milestone) => localizeMilestone(milestone, locale));
}
