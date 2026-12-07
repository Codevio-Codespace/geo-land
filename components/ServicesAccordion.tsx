import { getMediaByIds, getPublicServices } from '@/lib/content';
import type { Locale } from '@/lib/i18n';
import { localizeServices } from '@/lib/i18n-data';
import { Picture, splitLines } from '@/lib/render';

export async function ServicesAccordion({ locale = 'en' }: { locale?: Locale }) {
  const services = localizeServices(await getPublicServices(), locale);
  const media = await getMediaByIds(
    services.map((s) => s.image_media_id).filter((id): id is number => Boolean(id))
  );
  const scopeLabel = locale === 'sq' ? 'Fushëveprimi' : 'Scope';

  return (
    <>
      {services.map((s, i) => {
        const photo = s.image_media_id ? media.get(s.image_media_id) : null;
        const items = splitLines(s.scope_items);
        const first = i === 0;
        const caption = s.deliverables || '';
        return (
          <article
            className={first ? 'svc is-open' : 'svc'}
            id={s.anchor}
            key={s.id}
            data-reveal
            data-reveal-delay={i * 60}
          >
            <h3>
              <button
                className="svc__head"
                type="button"
                aria-expanded={first ? 'true' : 'false'}
                aria-controls={`svc-panel-${s.anchor}`}
              >
                <span className="mono svc__index">{String(i + 1).padStart(2, '0')}</span>
                <span className="svc__name">{s.name}</span>
                <span className="svc__chev" aria-hidden="true"></span>
              </button>
            </h3>
            <div className="svc-panel" id={`svc-panel-${s.anchor}`} role="region" aria-label={`${s.name} — ${scopeLabel}`}>
              <div className="svc-panel__inner">
                <div className="svc-panel__grid">
                  <div>
                    <h4>{scopeLabel}</h4>
                    {items.length ? (
                      <>
                        <ul>
                          {items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                        {s.scope_paragraph ? <p className="muted svc-note">{s.scope_paragraph}</p> : null}
                      </>
                    ) : (
                      <p>{s.scope_paragraph || s.short_scope}</p>
                    )}
                  </div>
                  {photo ? (
                    <figure>
                      <Picture media={photo} sizes="(max-width: 1023px) 100vw, 40vw" />
                      {caption ? <figcaption>{caption}</figcaption> : null}
                    </figure>
                  ) : (
                    <figure>
                      <figcaption>{caption}</figcaption>
                    </figure>
                  )}
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </>
  );
}
