import type { Metadata } from 'next';
import { FeaturedProjects } from '@/components/FeaturedProjects';
import { ServicesIndex } from '@/components/ServicesIndex';

export const metadata: Metadata = {
  title: { absolute: 'Geo&Land Kosova — Gjeoinformacion, matje dhe GIS' },
  description:
    'Geo&Land është një nga kompanitë më të mëdha në Evropën Juglindore të specializuar në gjeoinformacion — GIS, administrim toke, kadastër, bujqësi, matje dhe zhvillim softueri. Certifikuar ISO 9001:2008. Prishtinë, Kosovë.',
  alternates: { canonical: '/sq', languages: { en: '/', sq: '/sq' } },
  openGraph: {
    type: 'website',
    title: 'Geo&Land Kosova — Gjeoinformacion, matje dhe GIS',
    description:
      'Gjeoinformacion, administrim toke, kadastër, matje dhe zhvillim softueri — nga Prishtina, në gjithë Evropën Juglindore.',
    url: '/sq',
    locale: 'sq_AL',
    images: ['/assets/img/brand/og-home.jpg'],
  },
  twitter: { card: 'summary_large_image' },
};

export default function HomePageSq() {
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'Geo&Land',
            url: 'https://www.geoland-kosova.com/sq',
            email: 'info@geoland-kosova.com',
            telephone: '+383 38 739 193',
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'Bardhyl Çaushi, Ob. C15/11 No. 07',
              postalCode: '10000',
              addressLocality: 'Prishtina',
              addressCountry: 'XK',
            },
            sameAs: [
              'https://www.facebook.com/pages/GeoLand/127476490650224',
              'https://twitter.com/geoandland',
              'https://www.linkedin.com/company/geo&land',
            ],
          }),
        }}
      />
      <section className="hero-home" id="hero">
        <svg className="hero-home__contour" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <path d="M-60 600 C 180 500, 360 640, 620 560 S 1060 420, 1500 500" />
          <path d="M-60 690 C 220 620, 420 750, 700 670 S 1120 550, 1500 630" />
          <path d="M960 250 c 80 -62 220 -62 300 0 c 62 48 62 132 0 180 c -80 62 -220 62 -300 0 c -62 -48 -62 -132 0 -180 z" />
        </svg>
        <div className="container hero-home__grid">
          <div className="hero-home__copy">
            <p className="mono hero-home__kicker">Gjeoinformacion · Administrim toke · Kadastër — Prishtinë, Kosovë</p>
            <h1>Nga të dhënat satelitore te softueri që merr vendime.</h1>
            <p className="lead hero-home__lead">I përpunojmë imazhet satelitore dhe me dron në informacion të dobishëm, dhe ndërtojmë platformat GIS dhe aplikacionet që e vënë në punë, për institucione dhe biznese në Ballkanin Perëndimor.</p>
            <div className="hero-home__actions">
              <a className="btn" href="/sq/services">Shiko shërbimet</a>
              <a className="btn btn--ghost" href="/sq/contact">Bisedo me ekipin</a>
            </div>
            <p className="mono hero-home__coords">
              <span>N 42.6629°</span><span>E 21.1655°</span><span>Zona 34T</span>
            </p>
          </div>
          <figure className="hero-figure">
            <picture>
              <source type="image/webp" srcSet="/assets/img/uav/ortho-1-995.webp" />
              <img src="/assets/img/uav/ortho-1-995.jpg" width="995" height="742" alt="Ortofoto e parcelave të vreshtave afër Rahovecit, e kapur nga matjet me dron të Geo&Land" fetchPriority="high" decoding="async" />
            </picture>
            <figcaption className="hero-figure__tag">Ortofoto — vreshtat e Rahovecit</figcaption>
          </figure>
        </div>
      </section>
      <section className="creds" aria-label="Certifikime, licenca dhe partneritete">
        <div className="container">
          <div className="creds__grid">
            <div className="creds__item" data-reveal>
              <span className="mono">Certifikuar</span>
              <p>ISO 9001:2008 nga Bureau Veritas — GIS, gjeodezi, kadastër dhe menaxhim projektesh.</p>
            </div>
            <div className="creds__item" data-reveal data-reveal-delay="80">
              <span className="mono">Licencuar</span>
              <p>Agjencia Kadastrale e Kosovës — regjistrim kadastral dhe i të drejtave pronësore.</p>
            </div>
            <div className="creds__item" data-reveal data-reveal-delay="160">
              <span className="mono">Licencuar</span>
              <p>MBPZHR — përpilimi i planeve afatgjata të menaxhimit të pyjeve.</p>
            </div>
            <div className="creds__item" data-reveal data-reveal-delay="240">
              <span className="mono">Partner</span>
              <p>AIRBUS që nga 2013 — Kosova, Kroacia, Shqipëria dhe Maqedonia e Veriut.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="services-title">
        <div className="container">
          <header className="section-head" data-reveal>
            <div className="section-head__row">
              <span className="mono section-head__index">[ 01 ]</span>
              <span className="mono eyebrow">Shërbimet</span>
              <span className="section-head__rule"></span>
              <span className="mono muted">06 disiplina</span>
            </div>
            <h2 id="services-title">Çfarë bëjmë.</h2>
            <p className="lead">Nga rrjetet gjeodezike deri te platformat Web-GIS — atë që Geo&amp;Land e praktikon, saktësisht siç e përcakton në projektet tona.</p>
          </header>
          <div className="svc-index">
            <ServicesIndex locale="sq" />
          </div>
        </div>
      </section>
      <section className="section section--paper2" aria-labelledby="projects-title">
        <div className="container">
          <header className="section-head" data-reveal>
            <div className="section-head__row">
              <span className="mono section-head__index">[ 02 ]</span>
              <span className="mono eyebrow">Projektet</span>
              <span className="section-head__rule"></span>
            </div>
            <h2 id="projects-title">Sisteme kombëtare që përdoren çdo ditë.</h2>
            <p className="lead">Projekte kombëtare në Kosovë — disa prej tyre të realizuara për herë të parë — dhe partneritete afatgjata me organizata ndërkombëtare.</p>
          </header>
          <FeaturedProjects locale="sq" />
        </div>
      </section>
      <section className="section" aria-labelledby="company-title">
        <div className="container">
          <header className="section-head" data-reveal>
            <div className="section-head__row">
              <span className="mono section-head__index">[ 03 ]</span>
              <span className="mono eyebrow">Kompania</span>
              <span className="section-head__rule"></span>
            </div>
            <h2 id="company-title">Kompania pas hartave.</h2>
          </header>
          <div className="teaser">
            <div className="teaser__copy">
              <blockquote>Nëse do ta përshkruanim Geo&amp;Land me tri fjalë, ato do të ishin novatore, të përkushtuar dhe të besueshëm.</blockquote>
              <p>Stafi ynë vazhdimisht ngre nivelin e arsimimit dhe profesional — dhe rritja jonë pasqyron seriozitetin me të cilin punojmë. Nga një kompani e vogël, Geo&amp;Land sot u shërben klientëve publikë e privatë në industri të ndryshme, dhe organizatave ndërkombëtare përtej kufijve tanë.</p>
              <p><a className="link-arrow" href="/sq/about">Rreth Geo&amp;Land</a></p>
            </div>
            <figure className="teaser__photo" data-reveal data-reveal-delay="120">
              <picture>
                <source type="image/webp" srcSet="/assets/img/gallery/field-008-640.webp" />
                <img src="/assets/img/gallery/field-008-640.jpg" width="640" height="480" alt="Një stacion total i Geo&Land i vendosur në një kantier infrastrukture" loading="lazy" decoding="async" />
              </picture>
            </figure>
          </div>
          <div className="teaser__facts">
            <div className="fact" data-reveal><span className="fact__value"><span data-count="6" data-pad="2">06</span></span><span className="mono fact__label">Disiplina shërbimi</span></div>
            <div className="fact" data-reveal data-reveal-delay="90"><span className="fact__value"><span data-count="20">20</span><em>+</em></span><span className="mono fact__label">Projekte të dokumentuara</span></div>
            <div className="fact" data-reveal data-reveal-delay="180"><span className="fact__value"><span data-count="5" data-pad="2">05</span></span><span className="mono fact__label">Sisteme softueri</span></div>
            <div className="fact" data-reveal data-reveal-delay="270"><span className="fact__value">ISO</span><span className="mono fact__label">Certifikuar 9001:2008</span></div>
          </div>
        </div>
      </section>

      <section className="section section--ink" aria-labelledby="tech-title">
        <div className="container">
          <header className="section-head" data-reveal>
            <div className="section-head__row">
              <span className="mono section-head__index">[ 04 ]</span>
              <span className="mono eyebrow">Teknologjia</span>
              <span className="section-head__rule"></span>
            </div>
            <h2 id="tech-title">Nga terreni te harta te vendimi.</h2>
          </header>
          <div className="tech-strip__grid">
            <div className="tech-strip__copy">
              <p>Operatorë të certifikuar UAV kapin, analizojnë dhe arkivojnë të dhëna ajrore — të shpërndara përmes shërbimeve të hartave në web. Që nga 2013 jemi i vetmi partner i AIRBUS për Kosovën, Kroacinë, Shqipërinë dhe Maqedoninë e Veriut, duke sjellë imazhet satelitore dhe monitorimin bujqësor në të njëjtat procese.</p>
              <p><a className="link-arrow" href="/sq/technology">Shiko teknologjinë</a></p>
            </div>
            <div className="gallery-strip" data-reveal data-reveal-delay="120">
              <button type="button" data-lightbox="home-uav" data-caption="Punë në terren me UAV — kontrolli i fluturimit mbi vreshta" aria-label="Hap imazhin: punë në terren me UAV, kontrolli i fluturimit mbi vreshta">
                <picture>
                  <source type="image/webp" srcSet="/assets/img/uav/field-1-640.webp" />
                  <img src="/assets/img/uav/field-1-640.jpg" width="640" height="853" alt="Operator UAV duke shfaqur fluturimin live mbi vreshtat e Rahovecit" loading="lazy" decoding="async" />
                </picture>
              </button>
              <button type="button" data-lightbox="home-uav" data-caption="Dorëzim UAV — model digjital i lartësive" aria-label="Hap imazhin: model digjital i lartësive">
                <picture>
                  <source type="image/webp" srcSet="/assets/img/uav/dem-1-640.webp" />
                  <img src="/assets/img/uav/dem-1-640.jpg" width="640" height="355" alt="Model digjital i lartësive i prodhuar nga të dhënat e matjeve me UAV" loading="lazy" decoding="async" />
                </picture>
              </button>
              <button type="button" data-lightbox="home-uav" data-caption="Dorëzim UAV — re pikash" aria-label="Hap imazhin: re pikash UAV">
                <picture>
                  <source type="image/webp" srcSet="/assets/img/uav/pointcloud-640.webp" />
                  <img src="/assets/img/uav/pointcloud-640.jpg" width="640" height="355" alt="Re pikash me dendësi të lartë e kapur me LiDAR UAV" loading="lazy" decoding="async" />
                </picture>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-band" aria-labelledby="cta-title">
        <div className="container">
          <div className="cta-band__inner">
            <div>
              <h2 id="cta-title">Na tregoni çfarë ju nevojitet të matet, hartohet ose ndërtohet.</h2>
              <div className="cta-band__actions">
                <a className="btn btn--orange" href="/sq/contact">Kontakto Geo&amp;Land</a>
                <a className="btn btn--ghost-light" href="/sq/services">Shfletoni shërbimet</a>
              </div>
            </div>
            <p className="mono cta-band__coord">N 42.6629° · E 21.1655°<br />Prishtinë · Kosovë</p>
          </div>
        </div>
      </section>
    </main>
  );
}
