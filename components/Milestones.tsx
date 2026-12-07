import { getPublicMilestones } from '@/lib/content';
import type { Locale } from '@/lib/i18n';
import { localizeMilestones } from '@/lib/i18n-data';

export async function Milestones({ locale = 'en' }: { locale?: Locale }) {
  const milestones = localizeMilestones(await getPublicMilestones(), locale);
  return (
    <>
      {milestones.map((m, i) => (
        <li key={m.id} data-reveal data-reveal-delay={Math.min(i, 8) * 50}>
          <span className="mono">{m.year}</span>
          <p>{m.text}</p>
        </li>
      ))}
    </>
  );
}
