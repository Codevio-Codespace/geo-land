import { getPublicMilestones } from '@/lib/content';
import type { Locale } from '@/lib/i18n';
import { localizeMilestones } from '@/lib/i18n-data';

export async function Milestones({ locale = 'en' }: { locale?: Locale }) {
  const milestones = localizeMilestones(await getPublicMilestones(), locale);
  return (
    <>
      {milestones.map((m) => (
        <li key={m.id}>
          <span className="mono">{m.year}</span>
          <p>{m.text}</p>
        </li>
      ))}
    </>
  );
}
