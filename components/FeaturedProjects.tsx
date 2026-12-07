import Link from 'next/link';
import { getFeaturedProjects, getMediaByIds } from '@/lib/content';
import { catLabel, localePath, type Locale } from '@/lib/i18n';
import { localizeProjects } from '@/lib/i18n-data';
import { projectPeriod } from '@/lib/references';
import { Picture } from '@/lib/render';

export async function FeaturedProjects({ locale = 'en' }: { locale?: Locale }) {
  const projects = localizeProjects(await getFeaturedProjects(), locale);
  if (!projects.length) return null;
  const media = await getMediaByIds(projects.map((p) => p.image_media_id).filter((id): id is number => Boolean(id)));
  const large = projects.slice(0, 2);
  const compact = projects.slice(2, 4);

  return (
    <>
      <div className="feat-grid">
        {large.map((p, i) => {
          const rowMedia = p.image_media_id ? media.get(p.image_media_id) : null;
          const meta = catLabel(p.category, locale);
          const desc = (p.description || '').split('\n')[0].slice(0, 160);
          return (
            <Link
              className="feat-card"
              href={localePath(locale, `/project/${p.slug}`)}
              key={p.id}
              data-reveal
              data-reveal-delay={i * 90}
            >
              <figure>
                <Picture media={rowMedia} sizes="(max-width: 1023px) 100vw, 50vw" />
              </figure>
              <p className="mono feat-card__meta">
                <span>{meta}</span>
                <span>{projectPeriod(p.slug, p.year)}</span>
              </p>
              <h3>{p.title}</h3>
              {desc ? <p className="muted">{desc}</p> : null}
            </Link>
          );
        })}
      </div>
      {compact.length ? (
        <div className="feat-rows">
          {compact.map((p, i) => {
            let meta = catLabel(p.category, locale);
            if (p.org) meta = `${meta} · ${p.org}`;
            return (
              <Link
                className="feat-row"
                href={localePath(locale, `/project/${p.slug}`)}
                key={p.id}
                data-reveal
                data-reveal-delay={180 + i * 90}
              >
                <h3>{p.title}</h3>
                <span>{meta}</span>
                <span className="mono">{projectPeriod(p.slug, p.year)} →</span>
              </Link>
            );
          })}
        </div>
      ) : null}
    </>
  );
}
