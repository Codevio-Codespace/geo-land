import type { Metadata } from 'next';
import { ProjectsExplorer } from '@/components/ProjectsExplorer';

export const metadata: Metadata = {
  title: { absolute: 'Geo&Land Kosova — Projektet' },
  description:
    'Projekte të dokumentuara nga Geo&Land në GIS dhe bujqësi, zhvillim softueri, matje gjeodezike e kadastrale dhe pylltari në Kosovë e në rajon.',
  alternates: { canonical: '/sq/projects', languages: { en: '/projects', sq: '/sq/projects' } },
  openGraph: {
    type: 'website',
    title: 'Geo&Land Kosova — Projektet',
    description: 'Punë që flet vetë — projekte GIS, softueri, kadastre dhe pylltarie në Kosovë që nga 2011.',
    url: '/sq/projects',
    locale: 'sq_AL',
    images: ['/assets/img/brand/og-projects.jpg'],
  },
  twitter: { card: 'summary_large_image' },
};

export default function ProjectsPageSq() {
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Ballina', item: 'https://www.geoland-kosova.com/sq' },
              { '@type': 'ListItem', position: 2, name: 'Projektet', item: 'https://www.geoland-kosova.com/sq/projects' },
            ],
          }),
        }}
      />
      <section className="page-hero page-hero--projects" aria-labelledby="page-title">
        <div className="container page-hero__inner">
          <p className="mono page-hero__crumb"><a href="/sq">Ballina</a> / <span>Projektet</span></p>
          <h1 id="page-title">Çdo projekt në regjistër.</h1>
          <p className="lead">Një përzgjedhje e projekteve të dokumentuara në GIS dhe bujqësi, zhvillim softueri, matje gjeodezike e kadastrale dhe pylltari.</p>
        </div>
      </section>

      <section className="section" aria-labelledby="register-title">
        <div className="container">
          <header className="section-head" data-reveal>
            <div className="section-head__row">
              <span className="mono section-head__index">[ 01 ]</span>
              <span className="mono eyebrow">Regjistri i projekteve</span>
              <span className="section-head__rule"></span>
              <span className="mono muted">2011 → sot</span>
            </div>
            <h2 id="register-title">Regjistri.</h2>
            <p className="lead">Çdo zë më poshtë korrespondon me punë të dokumentuar në faqet e projekteve të Geo&amp;Land — filtroni sipas disiplinës ose hapni një projekt për detaje.</p>
          </header>
          <ProjectsExplorer locale="sq" />
        </div>
      </section>

      <section className="cta-band" aria-labelledby="cta-title">
        <div className="container">
          <div className="cta-band__inner">
            <div>
              <h2 id="cta-title">Na tregoni çfarë ju nevojitet të matet, hartohet ose ndërtohet.</h2>
              <div className="cta-band__actions">
                <a className="btn btn--orange" href="/sq/contact">Kontakto Geo&amp;Land</a>
                <a className="btn btn--ghost-light" href="/sq/technology">Shiko teknologjinë</a>
              </div>
            </div>
            <p className="mono cta-band__coord">N 42.6629° · E 21.1655°<br />Prishtinë · Kosovë</p>
          </div>
        </div>
      </section>
    </main>
  );
}
