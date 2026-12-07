import Link from 'next/link';
import { getPublicServices } from '@/lib/content';
import { localePath, type Locale } from '@/lib/i18n';
import { localizeServices } from '@/lib/i18n-data';

export async function ServicesIndex({ locale = 'en' }: { locale?: Locale }) {
  const services = localizeServices(await getPublicServices(), locale);
  return (
    <>
      {services.map((s, i) => (
        <Link
          className="svc-index__row"
          href={localePath(locale, `/services#${s.anchor}`)}
          key={s.id}
          data-reveal
          data-reveal-delay={i * 50}
        >
          <span className="mono svc-index__index">{String(i + 1).padStart(2, '0')}</span>
          <span className="svc-index__name">{s.name}</span>
          <span className="svc-index__scope">{s.short_scope || s.deliverables || ''}</span>
          <span className="svc-index__arrow" aria-hidden="true">
            →
          </span>
        </Link>
      ))}
    </>
  );
}
