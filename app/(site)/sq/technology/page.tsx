import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { absolute: 'Geo&Land Kosova — Teknologjia dhe aftësitë' },
  description: 'Matje me dron deri në 1 cm/piksel, partneritet me AIRBUS për imazhe satelitore që nga 2013, ortofoto dhe sistemet softuerike GIS që ndërton Geo&Land për Kosovën.',
  alternates: { canonical: '/sq/technology', languages: { en: '/technology', sq: '/sq/technology' } },
  openGraph: {
    type: 'website',
    title: 'Geo&Land Kosova — Teknologjia dhe aftësitë',
    description: 'Teknologji me një punë për të bërë — matje me dron, të dhëna satelitore dhe sistemet që ndërtojmë.',
    url: '/sq/technology',
    locale: 'sq_AL',
    images: ['/assets/img/brand/og-technology.jpg'],
  },
  twitter: { card: 'summary_large_image' },
};

export default function TechnologyPageSq() {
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
              { '@type': 'ListItem', position: 2, name: 'Teknologjia', item: 'https://www.geoland-kosova.com/sq/technology' },
            ],
          }),
        }}
      />
      <section className="page-hero page-hero--technology" aria-labelledby="page-title">
        <div className="container page-hero__inner">
          <p className="mono page-hero__crumb"><a href="/sq">Ballina</a> / <span>Teknologjia</span></p>
          <h1 id="page-title">Teknologji me një punë për të bërë.</h1>
          <p className="lead">Matje me dron, të dhëna satelitore dhe sistemet që ndërtojmë — të zgjedhura për punën, jo për pamje.</p>
        </div>
      </section>

      <section className="section" aria-labelledby="uav-title">
        <div className="container">
          <header className="section-head" data-reveal>
            <div className="section-head__row">
              <span className="mono section-head__index">[ 01 ]</span>
              <span className="mono eyebrow">Mbledhja e të dhënave ajrore</span>
              <span className="section-head__rule"></span>
            </div>
            <h2 id="uav-title">Deri në 1 cm/piksel nga ajri.</h2>
          </header>
          <div className="uav-grid">
            <div className="uav-grid__copy">
              <p>Geo&amp;Land është ofrues i mbledhjes së të dhënave me dron. Operatorët tanë të certifikuar UAV kontrollojnë procesin e kapjes, analizës, arkivimit dhe shpërndarjes së të dhënave — duke dorëzuar të dhëna ajrore shpejt dhe më ekonomikisht se kurrë më parë, përmes shërbimeve të hartave në web. Qoftë projekti hartografi, bujqësi dhe pylltari, miniera dhe llogaritje vëllimesh, diagnostikim i vegjetacionit dhe kulturave, naftë e gaz, infrastrukturë dhe shërbime publike, ose emergjenca dhe reagim ndaj fatkeqësive — ekipi ynë mund të ofrojë shpejt dhe me siguri matje UAV LiDAR me rezolucion 1 cm/piksel.</p>
              <dl className="tech-specs">
                <div><dt>Matje</dt><dd>Kontroll në terren dhe mbështetje hartografike për vëllime dhe ecuri punimesh.</dd></div>
                <div><dt>Ortofoto</dt><dd>Imazhe ajrore të gjeoreferencuara, gati për mozaik.</dd></div>
                <div><dt>Re pikash</dt><dd>Kapje 3D me dendësi të lartë nga LiDAR UAV.</dd></div>
                <div><dt>DEM</dt><dd>Modele digjitale të lartësive dhe sipërfaqes nga i njëjti fluturim.</dd></div>
              </dl>
            </div>
            <figure className="uav-grid__figure" data-reveal data-reveal-delay="120">
              <picture>
                <source type="image/webp" srcSet="/assets/img/uav/field-1-900.webp" />
                <img src="/assets/img/uav/field-1-900.jpg" width="900" height="1200" alt="Operator UAV i Geo&Land duke shfaqur fluturimin live mbi vreshtat e Rahovecit" loading="lazy" decoding="async" />
              </picture>
              <figcaption className="mono">Kontroll fluturimi live — hartografi vreshtash, Rahovec</figcaption>
            </figure>
          </div>
          <div className="gallery-strip" data-reveal>
            <button type="button" data-lightbox="uav-surveying" data-caption="Dorëzim UAV — matje" aria-label="Hap imazhin: matje me UAV">
              <picture>
                <source type="image/webp" srcSet="/assets/img/uav/surveying-1-640.webp" />
                <img src="/assets/img/uav/surveying-1-640.jpg" width="640" height="480" alt="Matje me UAV në terren" loading="lazy" decoding="async" />
              </picture>
            </button>
            <button type="button" data-lightbox="uav-ortho" data-full="/assets/img/uav/ortho-3-1215.jpg" data-caption="Dorëzim UAV — ortofoto" aria-label="Hap imazhin: ortofoto me UAV">
              <picture>
                <source type="image/webp" srcSet="/assets/img/uav/ortho-3-640.webp" />
                <img src="/assets/img/uav/ortho-3-640.jpg" width="640" height="478" alt="Mozaik ortofoto i prodhuar nga imazhet UAV" loading="lazy" decoding="async" />
              </picture>
            </button>
            <button type="button" data-lightbox="uav-pointcloud" data-full="/assets/img/uav/pointcloud-1600.jpg" data-caption="Dorëzim UAV — re pikash" aria-label="Hap imazhin: re pikash UAV">
              <picture>
                <source type="image/webp" srcSet="/assets/img/uav/pointcloud-640.webp" />
                <img src="/assets/img/uav/pointcloud-640.jpg" width="640" height="355" alt="Re pikash me dendësi të lartë nga LiDAR UAV" loading="lazy" decoding="async" />
              </picture>
            </button>
            <button type="button" data-lightbox="uav-dem" data-full="/assets/img/uav/dem-2-1463.jpg" data-caption="Dorëzim UAV — model digjital i lartësive" aria-label="Hap imazhin: model digjital i lartësive">
              <picture>
                <source type="image/webp" srcSet="/assets/img/uav/dem-2-640.webp" />
                <img src="/assets/img/uav/dem-2-640.jpg" width="640" height="355" alt="Model digjital i lartësive nga matjet me UAV" loading="lazy" decoding="async" />
              </picture>
            </button>
            <button type="button" data-lightbox="uav-ortho" data-full="/assets/img/uav/ortho-5-1443.jpg" data-caption="Dorëzim UAV — ortofoto, detaj parcele" aria-label="Hap imazhin: detaj parcele në ortofoto">
              <picture>
                <source type="image/webp" srcSet="/assets/img/uav/ortho-5-640.webp" />
                <img src="/assets/img/uav/ortho-5-640.jpg" width="640" height="479" alt="Detaj parcele në ortofoto nga matjet me UAV" loading="lazy" decoding="async" />
              </picture>
            </button>
          </div>
        </div>
      </section>

      <section className="section section--paper2" aria-labelledby="ortho-title">
        <div className="container">
          <header className="section-head" data-reveal>
            <div className="section-head__row">
              <span className="mono section-head__index">[ 02 ]</span>
              <span className="mono eyebrow">Ortofoto</span>
              <span className="section-head__rule"></span>
            </div>
            <h2 id="ortho-title">Imazhe për planifikim që duhet të qëndrojë.</h2>
            <p className="lead">Për qëllime të planifikimit urban-hapësinor, Geo&amp;Land ofron imazhe ajrore dhe ortofoto për Kosovën, Shqipërinë dhe Maqedoninë e Veriut. Për menaxhimin e planeve urbane, zhvillimore dhe të legalizimit, ofrojmë portal komunal GIS — imazhet dhe regjistrat në të njëjtin sistem.</p>
          </header>
          <p><a className="link-arrow" href="/sq/services#ortho">Ortofotot si shërbim</a></p>
        </div>
      </section>

      <section className="section section--ink" aria-labelledby="airbus-title">
        <div className="container airbus-band">
          <header className="section-head" data-reveal>
            <div className="section-head__row">
              <span className="mono section-head__index">[ 03 ]</span>
              <span className="mono eyebrow">Të dhëna satelitore</span>
              <span className="section-head__rule"></span>
              <span className="mono muted">Partner i AIRBUS që nga 2013</span>
            </div>
            <h2 id="airbus-title">I vetmi partner i AIRBUS për rajonin.</h2>
          </header>
          <div className="airbus-band__head">
            <p>Geo&amp;Land mban me krenari një marrëveshje partneriteti me AIRBUS, që mbulon bashkëpunimin në promovimin, shpërndarjen dhe përdorimin e produkteve dhe shërbimeve të AIRBUS — nga imazhet satelitore optike dhe radar deri te Shërbimet e Monitorimit Satelitor Bujqësor dhe OneAtlas. Marrëveshja daton që nga 2013, dhe Geo&amp;Land vazhdon të jetë i vetmi partner i AIRBUS për Republikën e Kosovës, Kroacinë, Shqipërinë dhe Maqedoninë e Veriut.</p>
            <p className="mono">Territoret — Kosova · Kroacia · Shqipëria · Maqedonia e Veriut</p>
          </div>
          <div className="table-scroll" tabIndex={0} role="region" aria-label="Produktet e imazheve satelitore të AIRBUS">
            <table>
              <thead>
                <tr><th scope="col">Imazhet</th><th scope="col">Gjerësia</th><th scope="col">Kapaciteti i rivizitimit</th><th scope="col">Rezolucioni</th><th scope="col">Kapaciteti ditor</th></tr>
              </thead>
              <tbody>
                <tr><td>Pléiades Neo</td><td>14 km</td><td>Dy herë në ditë, kudo</td><td>30 cm pan / 1.2 m MS</td><td>2,000,000 km²</td></tr>
                <tr><td>Pléiades</td><td>20 km</td><td>Dy herë në ditë, kudo</td><td>50 cm pan / 2 m MS</td><td>700,000 km²</td></tr>
                <tr><td>Vision-1</td><td>20.8 km</td><td>Ditor deri në 8 ditë</td><td>0.9 m pan / 3.5 m MS</td><td>20,000 km²</td></tr>
                <tr><td>SPOT 6/7</td><td>60 km</td><td>Dy herë në ditë, kudo</td><td>1.5 m pan / 6 m MS</td><td>6,000,000 km²</td></tr>
                <tr><td>Konstelacioni radar</td><td>4–270 km</td><td>Ditor për shumicën e gjerësive</td><td>25 cm deri 40 m</td><td>5,400,000 km²</td></tr>
                <tr><td>Konstelacioni DMC</td><td>640 km</td><td>Ditor deri çdo 2 ditë</td><td>22 m</td><td>22,000,000 km²</td></tr>
                <tr><td>KazEOSat-1 (palë e tretë)</td><td>20 km</td><td>2–3 ditë</td><td>1 m</td><td>220,000 km²</td></tr>
              </tbody>
            </table>
          </div>
          <p className="airbus-band__caption">Burimi: dokumentacioni i produkteve të Airbus Defence and Space, siç është publikuar në geoland-kosova.com.</p>
          <dl className="monitor-list">
            <div>
              <dt>Verde</dt>
              <dd>Analitikë e kulturave e ndërtuar mbi imazhe satelitore dhe UAV.</dd>
            </div>
            <div>
              <dt>AgNeo</dt>
              <dd>Platformë për mbështetje vendimmarrjeje në bujqësinë precize.</dd>
            </div>
            <div>
              <dt>Farmstar</dt>
              <dd>Këshillim agronomik me satelit dhe UAV gjatë ciklit të kulturës.</dd>
            </div>
            <div>
              <dt>Starling</dt>
              <dd>Monitorim për prodhim mallrash pa shpyllëzim.</dd>
            </div>
            <div>
              <dt>Grassland Index</dt>
              <dd>Monitorim i vazhdueshëm i rritjes së barit për siguruesit dhe blegtorët.</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section" aria-labelledby="products-title">
        <div className="container">
          <header className="section-head" data-reveal>
            <div className="section-head__row">
              <span className="mono section-head__index">[ 04 ]</span>
              <span className="mono eyebrow">Softueri</span>
              <span className="section-head__rule"></span>
            </div>
            <h2 id="products-title">Softuer në shërbim kombëtar.</h2>
            <p className="lead">Departamenti i zhvillimit të softuerit i Geo&amp;Land ndërton sisteme Web-GIS dhe regjistra në platforma komerciale dhe me burim të hapur — duke marrë parasysh zhvillimin e tregtisë dhe direktivat INSPIRE.</p>
          </header>
          <ol className="systems">
            <li className="system-row">
              <span className="mono system-row__index">01</span>
              <div className="system-row__main">
                <h3>Sistemi Informativ i Pyjeve të Kosovës (KFIS)</h3>
                <p>Aplikacion sistemi që synon të përmirësojë strategjinë dhe politikat e pylltarisë në Kosovë — i ngritur si sistem IT i përhershëm për sektorin.</p>
              </div>
              <dl className="system-row__meta">
                <div><dt>Klienti</dt><dd>FAO</dd></div>
                <div><dt>Fushëveprimi</dt><dd>Sistem kombëtar pylltarie</dd></div>
              </dl>
            </li>
            <li className="system-row">
              <span className="mono system-row__index">02</span>
              <div className="system-row__main">
                <h3>Kadastri i Vreshtave dhe Kontrolli i Cilësisë së Verës (SVV v1.3)</h3>
                <p>Aplikacion unik për vreshtat dhe verërat, i ndërtuar nga projekti i regjistrit të vreshtave me Ministrinë e Bujqësisë.</p>
              </div>
              <dl className="system-row__meta">
                <div><dt>Klienti</dt><dd>Ministria e Bujqësisë</dd></div>
                <div><dt>Fushëveprimi</dt><dd>Kadastër vreshtash · cilësi vere</dd></div>
              </dl>
            </li>
            <li className="system-row">
              <span className="mono system-row__index">03</span>
              <div className="system-row__main">
                <h3>Sistemi Kombëtar i Regjistrit të Fermerëve dhe Pagesave (SPFN)</h3>
                <p>Regjistër fermerësh dhe menaxhim grantesh në web, responsiv në shfletues dhe pajisje, me ndërfaqe të bazuar në Ajax.</p>
              </div>
              <dl className="system-row__meta">
                <div><dt>Platforma</dt><dd>HTML5 · jQuery · jQuery UI · jqGrid</dd></div>
              </dl>
            </li>
            <li className="system-row">
              <span className="mono system-row__index">04</span>
              <div className="system-row__main">
                <h3>Sistemi komunal GIS</h3>
                <p>Një nga sistemet e para komunale GIS në Kosovë — të dhëna hapësinore dhe tekstuale të paraqitura bashkë në një sistem.</p>
              </div>
              <dl className="system-row__meta">
                <div><dt>Klienti</dt><dd>Komuna e Pejës</dd></div>
              </dl>
            </li>
            <li className="system-row">
              <span className="mono system-row__index">05</span>
              <div className="system-row__main">
                <h3>Sistemi i Adresave</h3>
                <p>Sistem adresash i zhvilluar nga Geo&amp;Land, pjesë e punës sonë për regjistrat për institucionet publike.</p>
              </div>
              <dl className="system-row__meta">
                <div><dt>Që nga</dt><dd>2011</dd></div>
              </dl>
            </li>
          </ol>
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
            <p className="mono cta-band__coord">N 42.6629° · E 21.1655°<br />Prishtinë · Kosovë</p>
          </div>
        </div>
      </section>
    </main>
  );
}
