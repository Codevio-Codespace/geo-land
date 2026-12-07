import type { Metadata } from 'next';
import { Milestones } from '@/components/Milestones';

export const metadata: Metadata = {
  title: { absolute: 'Geo&Land Kosova — Rreth nesh' },
  description:
    'Geo&Land është kompani e certifikuar gjeoinformacioni në Prishtinë — ISO 9001:2008 nga Bureau Veritas, e licencuar nga Agjencia Kadastrale e Kosovës dhe MBPZHR. Njihuni me ekipet tona.',
  alternates: { canonical: '/sq/about', languages: { en: '/about', sq: '/sq/about' } },
  openGraph: {
    type: 'website',
    title: 'Geo&Land Kosova — Rreth nesh',
    description: 'Kush jemi, çfarë përfaqësojmë dhe ekipet që e realizojnë — kompania pas hartave.',
    url: '/sq/about',
    locale: 'sq_AL',
    images: ['/assets/img/brand/og-about.jpg'],
  },
  twitter: { card: 'summary_large_image' },
};

export default function AboutPageSq() {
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
              { '@type': 'ListItem', position: 2, name: 'Rreth nesh', item: 'https://www.geoland-kosova.com/sq/about' },
            ],
          }),
        }}
      />
      <section className="page-hero page-hero--about" aria-labelledby="page-title">
        <div className="container page-hero__inner">
          <p className="mono page-hero__crumb"><a href="/sq">Ballina</a> / <span>Rreth nesh</span></p>
          <h1 id="page-title">Kompania pas hartave.</h1>
          <p className="lead">Kush jemi, çfarë përfaqësojmë dhe ekipet që e realizojnë.</p>
        </div>
      </section>

      <section className="section" aria-labelledby="profile-title">
        <div className="container">
          <header className="section-head" data-reveal>
            <div className="section-head__row">
              <span className="mono section-head__index">[ 01 ]</span>
              <span className="mono eyebrow">Profili i kompanisë</span>
              <span className="section-head__rule"></span>
            </div>
            <h2 id="profile-title">Një nga kompanitë më të mëdha të gjeoinformacionit në Evropën Juglindore.</h2>
          </header>
          <div className="about-profile">
            <div className="about-profile__copy">
              <p>Geo&amp;Land është kompani gjeoinformacioni me seli në Prishtinë, e specializuar në vëzhgimin e Tokës, GIS, administrim toke, kadastër, bujqësi, reduktimin e rrezikut nga fatkeqësitë (DRR), sistemet e paralajmërimit të hershëm (EWS), ndryshimet klimatike dhe zhvillim softueri.</p>
              <p>Për më shumë se 20 vjet, Geo&amp;Land ka realizuar projekte kombëtare në Ballkanin Perëndimor, disa prej tyre të parat e këtij lloji në rajon. Sot jemi lider në vëzhgimin e Tokës, duke kombinuar të dhënat satelitore, fotografimin me dron dhe matjet në terren për t’u dhënë klientëve tanë një pamje të saktë dhe të përditësuar të territorit.</p>
              <p>Ekipi ynë përpunon imazhe satelitore dhe ajrore, krijon ortofoto dhe modele të terrenit, dhe zhvillon softuer dhe sisteme GIS sipas nevojave të çdo projekti. Nga monitorimi i bujqësisë dhe pyjeve te planifikimi urban, infrastruktura dhe mjedisi, ne i shndërrojmë të dhënat hapësinore në informacion të qartë për vendimmarrje.</p>
              <p>Ndjekim nga afër teknologjitë më të reja të vëzhgimit të Tokës dhe i sjellim ato në projektet tona. Punojmë me klientë të ndryshëm, nga sektori publik dhe ai privat, me të njëjtin përkushtim ndaj saktësisë, cilësisë dhe afateve.</p>
              <blockquote>Besojmë se integriteti, bashkëpunimi, përkushtimi dhe profesionalizmi janë vlerat thelbësore që na mundësojnë të krijojmë mjedisin më të mirë të punës, ku ushqehen pasioni, mendjehapja dhe kreativiteti.</blockquote>
            </div>
            <figure className="about-profile__figure" data-reveal data-reveal-delay="120">
              <picture>
                <source type="image/webp" srcSet="/assets/img/about/profile-1020.webp" />
                <img src="/assets/img/about/profile-1020.jpg" width="1020" height="476" alt="Montazh i punës së Geo&Land — hartografi satelitore, stacion total i matjeve dhe plane kadastrale" loading="lazy" decoding="async" />
              </picture>
              <figcaption className="mono">GIS · matje · punë kadastrale</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section section--paper2" aria-labelledby="mission-title">
        <div className="container">
          <header className="section-head" data-reveal>
            <div className="section-head__row">
              <span className="mono section-head__index">[ 02 ]</span>
              <span className="mono eyebrow">Misioni dhe vlerat</span>
              <span className="section-head__rule"></span>
            </div>
            <h2 id="mission-title">Novatorë. Të përkushtuar. Të besueshëm.</h2>
            <p className="lead">Misioni ynë është të ofrojmë shërbime të cilësisë më të lartë për të përmbushur nevojat e klientëve — duke punësuar dhe trajnuar ekipin tonë, që të mos përfundojmë thjesht projekte, por të krijojmë marrëdhënie afatgjata. Bazuar në përvojën tonë, një nga komponentët e biznesit është zhvillimi institucional, trajnimi dhe transferimi i njohurive. Të gjitha fushat e biznesit mbështeten nga konsulencë, kërkim dhe zhvillim të nivelit të lartë.</p>
          </header>
          <ul className="values">
            <li>
              <span className="mono">01 — Integriteti</span>
              <h3>Marrëdhënie afatgjata</h3>
              <p>Synojmë të bëjmë biznes në mënyrë që klientët të mund të llogarisin gjithmonë tek ne — dhe të vazhdojnë të llogarisin.</p>
            </li>
            <li>
              <span className="mono">02 — Bashkëpunimi</span>
              <h3>Transferim njohurish</h3>
              <p>Zhvillim institucional dhe trajnim, që klientët të përfitojnë nga përvoja dhe aftësitë tona.</p>
            </li>
            <li>
              <span className="mono">03 — Përkushtimi</span>
              <h3>Përtej dorëzimit</h3>
              <p>Nuk na shtyn vetëm arritja e qëllimeve dhe përfundimi i projekteve, por të shkojmë përtej dhe të ofrojmë shërbimin më të mirë të mundshëm.</p>
            </li>
            <li>
              <span className="mono">04 — Profesionalizmi</span>
              <h3>Teknikat më të mira të disponueshme</h3>
              <p>Konsulenca dhe R&amp;D e nivelit të lartë sigurojnë që shërbimet të realizohen me teknikat dhe standardet më të mira të disponueshme.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="teams-title">
        <div className="container">
          <header className="section-head" data-reveal>
            <div className="section-head__row">
              <span className="mono section-head__index">[ 03 ]</span>
              <span className="mono eyebrow">Ekipet</span>
              <span className="section-head__rule"></span>
              <span className="mono muted">04 ekipe</span>
            </div>
            <h2 id="teams-title">Çelësi i suksesit tonë është stafi.</h2>
            <p className="lead">Procesi i punësimit është shumë konkurrues. Anëtarët e zgjedhur të stafit nuk janë vetëm të suksesshëm akademikisht, por të etur dhe të apasionuar pas asaj që bëjnë.</p>
          </header>
          <div className="teams-grid">
            <article className="team-card">
              <picture>
                <source type="image/webp" srcSet="/assets/img/team/management-210.webp" />
                <img src="/assets/img/team/management-210.jpg" width="210" height="247" alt="Ekipi i menaxhmentit të Geo&Land duke punuar së bashku" loading="lazy" decoding="async" />
              </picture>
              <div>
                <h3>Ekipi i Menaxhmentit</h3>
                <p>Profesionistë të nivelit të lartë me formim prestigjioz — të përzgjedhur nga bordi i kompanisë.</p>
              </div>
            </article>
            <article className="team-card">
              <picture>
                <source type="image/webp" srcSet="/assets/img/team/geodesy-210.webp" />
                <img src="/assets/img/team/geodesy-210.jpg" width="210" height="247" alt="Ekipi i gjeodezisë i Geo&Land në terren" loading="lazy" decoding="async" />
              </picture>
              <div>
                <h3>Ekipi i Gjeodezisë</h3>
                <p>Të specializuar në GIS dhe matje tokësore, të kualifikuar dhe të trajnuar për të ofruar shërbime cilësore në projektet tona të matjeve.</p>
              </div>
            </article>
            <article className="team-card">
              <picture>
                <source type="image/webp" srcSet="/assets/img/team/software-210.webp" />
                <img src="/assets/img/team/software-210.jpg" width="210" height="247" alt="Ekipi i zhvillimit të softuerit i Geo&Land në punë" loading="lazy" decoding="async" />
              </picture>
              <div>
                <h3>Ekipi i Zhvillimit të Softuerit</h3>
                <p>Të trajnuar për të zgjidhur probleme me zgjidhje kreative; aplikacionet që dorëzojmë janë të sofistikuara, të lehta për t’u përdorur dhe vijnë me manuale e udhëzime.</p>
              </div>
            </article>
            <article className="team-card">
              <picture>
                <source type="image/webp" srcSet="/assets/img/team/agriculture-696.webp" />
                <img src="/assets/img/team/agriculture-696.jpg" width="696" height="464" alt="Punë bujqësore dhe pyjore nga Geo&Land" loading="lazy" decoding="async" />
              </picture>
              <div>
                <h3>Ekipi i Bujqësisë</h3>
                <p>Punon për të përmirësuar peizazhin bujqësor të Kosovës — duke konsultuar fermerët dhe duke i ndihmuar idetë të kthehen në biznese me qasje në grante.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--paper2" aria-labelledby="certs-title">
        <div className="container">
          <header className="section-head" data-reveal>
            <div className="section-head__row">
              <span className="mono section-head__index">[ 04 ]</span>
              <span className="mono eyebrow">Licencat dhe certifikimet</span>
              <span className="section-head__rule"></span>
            </div>
            <h2 id="certs-title">Të certifikuar dhe të licencuar.</h2>
            <p className="lead">Pas përfundimit me sukses të procesit të vlerësimit nga Bureau Veritas, Geo&amp;Land mori ISO 9001:2008 për GIS, gjeodezi, kadastër dhe menaxhim projektesh — tregues i cilësisë së shërbimeve që u ofrojmë klientëve tanë.</p>
          </header>
          <div className="certs-grid">
            <article className="cert-card">
              <button type="button" data-lightbox="certs" data-caption="ISO 9001:2008 — Bureau Veritas" aria-label="Shiko certifikatën ISO 9001:2008">
                <picture>
                  <source type="image/webp" srcSet="/assets/img/certs/iso-9001-289.webp" />
                  <img src="/assets/img/certs/iso-9001-289.jpg" width="289" height="124" alt="Certifikata ISO 9001:2008 e lëshuar për Geo&Land nga Bureau Veritas" loading="lazy" decoding="async" />
                </picture>
              </button>
              <h3>ISO 9001:2008</h3>
              <p>Bureau Veritas — për shërbime gjeodezike e kadastrale, GIS dhe zhvillim softueri, si dhe menaxhim projektesh.</p>
            </article>
            <article className="cert-card">
              <button type="button" data-lightbox="certs" data-caption="Licenca për plane menaxhimi pyjesh — MBPZHR" aria-label="Shiko licencën e MBPZHR-së">
                <picture>
                  <source type="image/webp" srcSet="/assets/img/certs/mafrd-forestry-352.webp" />
                  <img src="/assets/img/certs/mafrd-forestry-352.jpg" width="352" height="124" alt="Licenca për përpilimin e planeve afatgjata të menaxhimit të pyjeve" loading="lazy" decoding="async" />
                </picture>
              </button>
              <h3>Plane menaxhimi pyjesh</h3>
              <p>Licencuar për përpilimin e planeve afatgjata të menaxhimit të pyjeve — Ministria e Bujqësisë, Pylltarisë dhe Zhvillimit Rural.</p>
            </article>
            <article className="cert-card">
              <button type="button" data-lightbox="certs" data-caption="Licenca kadastrale dhe e të drejtave pronësore — AKK" aria-label="Shiko licencën e Agjencisë Kadastrale të Kosovës">
                <picture>
                  <source type="image/webp" srcSet="/assets/img/certs/kca-cadastre-342.webp" />
                  <img src="/assets/img/certs/kca-cadastre-342.jpg" width="342" height="124" alt="Licenca për regjistrim kadastral dhe të të drejtave pronësore" loading="lazy" decoding="async" />
                </picture>
              </button>
              <h3>Kadastër dhe të drejta pronësore</h3>
              <p>Licencuar për regjistrim kadastral dhe të të drejtave pronësore — Agjencia Kadastrale e Kosovës.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="clients-title">
        <div className="container">
          <header className="section-head" data-reveal>
            <div className="section-head__row">
              <span className="mono section-head__index">[ 05 ]</span>
              <span className="mono eyebrow">Klientët dhe momentet</span>
              <span className="section-head__rule"></span>
              <span className="mono muted">2011 → sot</span>
            </div>
            <h2 id="clients-title">Të besuar në industri dhe përtej kufijve.</h2>
            <p className="lead">Lista e klientëve tanë pasqyron gamën e projekteve dhe profesionalizmin me të cilin i realizojmë shërbimet — publikë e privatë, nga industri të ndryshme. Shumë shpejt pas themelimit filluam të rritemi përtej kufijve, duke përfshirë organizata ndërkombëtare.</p>
          </header>
          <div className="clients-band">
            <p className="mono muted">Organizata të përzgjedhura me të cilat ka punuar Geo&amp;Land, siç citohen në regjistrat e projekteve</p>
            <ul className="clients-band__list">
              <li>FAO — Organizata e Kombeve të Bashkuara për Ushqim dhe Bujqësi</li>
              <li>USAID</li>
              <li>Deloitte</li>
              <li>Ministria e Bujqësisë</li>
              <li>Agjencia Pyjore e Kosovës</li>
              <li>Komuna e Pejës</li>
              <li>Komuna e Rahovecit</li>
              <li>Ministria e Mjedisit dhe Planifikimit Hapësinor</li>
              <li>New CO Ferronickel L.L.C</li>
              <li>Consult Engineering</li>
            </ul>
          </div>
          <ol className="timeline">
            <Milestones locale="sq" />
          </ol>
        </div>
      </section>

      <section className="section section--paper2" aria-labelledby="careers-title">
        <div className="container">
          <header className="section-head" data-reveal>
            <div className="section-head__row">
              <span className="mono section-head__index">[ 06 ]</span>
              <span className="mono eyebrow">Karriera</span>
              <span className="section-head__rule"></span>
            </div>
            <h2 id="careers-title">Puno me ne.</h2>
            <p className="lead">Punësojmë vetëm më të mirët. Në rrugën tonë për të arritur misionin, kërkojmë që punonjësit e ardhshëm të jenë të përkushtuar, punëtorë ekipi, komunikues, profesionistë në fushën e tyre dhe respektues të etikës së punës. Nëse ky jeni ju, dërgoni aplikimin — vini re se aplikimet lexohen kur hapet një vend i lirë pune.</p>
          </header>
          <p><a className="btn btn--ghost" href="https://www.geoland-kosova.com/images/jobapp/jobapp.docx" rel="noopener">Shkarko formularin e aplikimit</a></p>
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
