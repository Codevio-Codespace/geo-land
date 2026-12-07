import type { Metadata } from 'next';
import { ServicesAccordion } from '@/components/ServicesAccordion';

export const metadata: Metadata = {
  title: { absolute: 'Geo&Land Kosova — Shërbimet' },
  description:
    'Zhvillim softueri dhe GIS, matje, hartografi dhe sensorim në distancë, bujqësi dhe pylltari, vëzhgim i Tokës dhe matje me dron — gjashtë disiplinat që praktikon Geo&Land.',
  alternates: { canonical: '/sq/services', languages: { en: '/services', sq: '/sq/services' } },
  openGraph: {
    type: 'website',
    title: 'Geo&Land Kosova — Shërbimet',
    description:
      'Gjashtë disiplina. Një standard — GIS, matje, hartografi, bujqësi dhe pylltari, vëzhgim i Tokës dhe matje me dron.',
    url: '/sq/services',
    locale: 'sq_AL',
    images: ['/assets/img/brand/og-services.jpg'],
  },
  twitter: { card: 'summary_large_image' },
};

export default function ServicesPageSq() {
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
              { '@type': 'ListItem', position: 2, name: 'Shërbimet', item: 'https://www.geoland-kosova.com/sq/services' },
            ],
          }),
        }}
      />
      <section className="page-hero page-hero--services" aria-labelledby="page-title">
        <div className="container page-hero__inner">
          <p className="mono page-hero__crumb">
            <a href="/sq">Ballina</a> / <span>Shërbimet</span>
          </p>
          <h1 id="page-title">Gjashtë disiplina, të përcaktuara në detaje.</h1>
          <p className="lead">
            Çfarë bën Geo&amp;Land, saktësisht siç e praktikojmë — nga infrastruktura e të dhënave hapësinore te matjet
            ajrore.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="services-title">
        <div className="container">
          <header className="section-head" data-reveal>
            <div className="section-head__row">
              <span className="mono section-head__index">[ 01 ]</span>
              <span className="mono eyebrow">Fushëveprimi i shërbimeve</span>
              <span className="section-head__rule"></span>
            </div>
            <h2 id="services-title">Çfarë dorëzojmë.</h2>
          </header>

          <div className="svc-list">
            <ServicesAccordion locale="sq" />
          </div>
        </div>
      </section>

      <section className="section section--paper2" aria-labelledby="caps-title">
        <div className="container">
          <header className="section-head" data-reveal>
            <div className="section-head__row">
              <span className="mono section-head__index">[ 02 ]</span>
              <span className="mono eyebrow">Aftësitë</span>
              <span className="section-head__rule"></span>
            </div>
            <h2 id="caps-title">Të ndërtuara mbi standarde.</h2>
          </header>
          <ul className="caps">
            <li>
              <span className="mono">01</span>
              <h3>Platforma komerciale dhe me burim të hapur</h3>
              <p>Projekte gjeoinformacioni në shkallë të gjerë të realizuara në platforma të ndryshme komerciale dhe me burim të hapur, nga desktopi te serveri.</p>
            </li>
            <li>
              <span className="mono">02</span>
              <h3>Web-GIS</h3>
              <p>Zgjidhje në web për bujqësi, pylltari dhe qeverisje lokale — të dhëna hapësinore dhe tekstuale në një sistem të vetëm.</p>
            </li>
            <li>
              <span className="mono">03</span>
              <h3>Komponentë gjeo</h3>
              <p>Komponentë desktop, mobilë dhe serveri; ruajtje DBMS, shërbime gjeodatash dhe komponentë GDI.</p>
            </li>
            <li>
              <span className="mono">04</span>
              <h3>Zhvillim i përputhur me INSPIRE</h3>
              <p>Zhvillim softueri që merr parasysh zhvillimin e tregtisë dhe direktivat INSPIRE.</p>
            </li>
            <li>
              <span className="mono">05</span>
              <h3>Procese të certifikuara</h3>
              <p>ISO 9001:2008 për GIS, shërbime gjeodezike e kadastrale, zhvillim softueri dhe menaxhim projektesh.</p>
            </li>
            <li>
              <span className="mono">06</span>
              <h3>Trajnim dhe transferim njohurish</h3>
              <p>Zhvillim institucional dhe trajnim, që klientët të mund t’i përdorin vetë sistemet që ndërtojmë.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="cta-band" aria-labelledby="cta-title">
        <div className="container">
          <div className="cta-band__inner">
            <div>
              <h2 id="cta-title">Na tregoni çfarë ju nevojitet të matet, hartohet ose ndërtohet.</h2>
              <div className="cta-band__actions">
                <a className="btn btn--orange" href="/sq/contact">Kontakto Geo&amp;Land</a>
                <a className="btn btn--ghost-light" href="/sq/projects">Shiko projektet</a>
              </div>
            </div>
            <p className="mono cta-band__coord">
              N 42.6629° · E 21.1655°<br />
              Prishtinë · Kosovë
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
