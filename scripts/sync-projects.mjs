import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';
import { createClient } from '@supabase/supabase-js';

const here = path.dirname(url.fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');

function loadEnv() {
  for (const name of ['.env.local', '.env']) {
    const file = path.join(root, name);
    if (!fs.existsSync(file)) continue;
    for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
      const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (match && !process.env[match[1]]) {
        process.env[match[1]] = match[2].replace(/^["']|["']$/g, '');
      }
    }
  }
}

loadEnv();

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!SUPABASE_URL || !SERVICE_KEY) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY.');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SERVICE_KEY, { auth: { persistSession: false } });
const projects = JSON.parse(fs.readFileSync(path.join(root, 'data', 'projects.json'), 'utf8'));

function mediaBase(img) {
  return '/' + img.replace(/-\d+$/, '').replace(/^\/+/, '');
}

async function main() {
  const now = new Date().toISOString();
  const { data: media, error: mediaError } = await supabase.from('media').select('id, base');
  if (mediaError) throw new Error(mediaError.message);
  const mediaIds = new Map(media.map((row) => [row.base, row.id]));

  const { data: existing, error: existingError } = await supabase.from('projects').select('id, slug');
  if (existingError) throw new Error(existingError.message);

  const canonicalSlugs = new Set(projects.map((project) => project.slug));

  for (const project of projects) {
    const { error } = await supabase.from('projects').upsert(
      {
        slug: project.slug,
        title: project.title,
        category: project.cat,
        year: project.year ?? null,
        org: project.org ?? '',
        description: project.desc ?? '',
        image_media_id: mediaIds.get(mediaBase(project.img)) ?? null,
        featured: project.featured ? 1 : 0,
        featured_rank: project.featured ? project.featured_rank ?? 100 : 100,
        published: 1,
        updated_at: now,
      },
      { onConflict: 'slug' }
    );
    if (error) throw new Error(`project ${project.slug}: ${error.message}`);
  }

  const stale = (existing || []).filter((row) => !canonicalSlugs.has(row.slug));
  for (const row of stale) {
    const { error } = await supabase
      .from('projects')
      .update({ published: 0, updated_at: now })
      .eq('id', row.id);
    if (error) throw new Error(`unpublish project ${row.id}: ${error.message}`);
  }

  await supabase.from('activity').insert({
    actor: 'sync',
    action: 'update',
    entity: 'projects',
    entity_id: null,
    summary: `Synced ${projects.length} reference projects from the official list; unpublished ${stale.length} legacy rows`,
  });

  console.log(`Synced ${projects.length} projects; unpublished ${stale.length} legacy rows.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
