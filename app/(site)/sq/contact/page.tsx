import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { absolute: 'Geo&Land Kosova — Kontakti' },
  description:
    'Kontaktoni Geo&Land në Prishtinë, Kosovë — telefon +383 38 739 193, email info@geoland-kosova.com. Dy zyra në rrugët Bardhyl Çaushi dhe Qamil Hoxha.',
  alternates: { canonical: '/sq/contact', languages: { en: '/contact', sq: '/sq/contact' } },
  openGraph: {
    type: 'website',
    title: 'Geo&Land Kosova — Kontakti',
    description: 'Le të hartojmë projektin tuaj — na tregoni çfarë ju nevojitet të matet, hartohet ose ndërtohet.',
    url: '/sq/contact',
    locale: 'sq_AL',
    images: ['/assets/img/brand/og-contact.jpg'],
  },
  twitter: { card: 'summary_large_image' },
};

export default function ContactPageSq() {
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'LocalBusiness',
            name: 'Geo&Land',
            url: 'https://www.geoland-kosova.com/sq',
            email: 'info@geoland-kosova.com',
            telephone: '+383 38 739 193',
            address: [
              {
                '@type': 'PostalAddress',
                streetAddress: 'Bardhyl Çaushi, Ob. C15/11 No. 07',
                postalCode: '10000',
                addressLocality: 'Prishtina',
                addressCountry: 'XK',
              },
              {
                '@type': 'PostalAddress',
                streetAddress: 'Qamil Hoxha No. 5',
                postalCode: '10000',
                addressLocality: 'Prishtina',
                addressCountry: 'XK',
              },
            ],
          }),
        }}
      />
      <section className="page-hero page-hero--contact" aria-labelledby="page-title">
        <div className="container page-hero__inner">
          <p className="mono page-hero__crumb">
            <a href="/sq">Ballina</a> / <span>Kontakti</span>
          </p>
          <h1 id="page-title">Le të hartojmë projektin tuaj.</h1>
          <p className="lead">Na tregoni çfarë ju nevojitet të matet, hartohet ose ndërtohet — përgjigjemi nga Prishtina.</p>
        </div>
      </section>

      <section className="section" aria-labelledby="contact-title">
        <div className="container contact-layout">
          <div>
            <header className="section-head" data-reveal>
              <div className="section-head__row">
                <span className="mono section-head__index">[ 01 ]</span>
                <span className="mono eyebrow">Zyrat dhe kontakti</span>
                <span className="section-head__rule"></span>
              </div>
              <h2 id="contact-title">Na kontaktoni drejtpërdrejt.</h2>
            </header>
            <div className="contact-cards">
              <div className="contact-card">
                <span className="mono">Zyra 1</span>
                <address>
                  Rr. “Bardhyl Çaushi”<br />Ob. C15/11 Nr. 07<br />10000 Prishtinë, Kosovë
                </address>
                <p>
                  <a
                    href="https://www.google.com/maps?q=Bardhyl%20%C3%87aushi%2C%20Prishtina%2C%20Kosovo"
                    rel="noopener"
                  >
                    Hap në harta →
                  </a>
                </p>
              </div>
              <div className="contact-card">
                <span className="mono">Zyra 2</span>
                <address>
                  Rr. “Qamil Hoxha” Nr. 5<br />10000 Prishtinë, Kosovë
                </address>
                <p>
                  <a
                    href="https://www.google.com/maps?q=Qamil%20Hoxha%2C%20Prishtina%2C%20Kosovo"
                    rel="noopener"
                  >
                    Hap në harta →
                  </a>
                </p>
              </div>
              <div className="contact-card">
                <span className="mono">Telefon</span>
                <p>
                  <a href="tel:+38338739193">+383 38 739 193</a>
                </p>
                <span className="mono">Celular</span>
                <p>
                  <a href="tel:+38344224853">+383 44 224 853</a>
                </p>
              </div>
              <div className="contact-card">
                <span className="mono">Email</span>
                <p>
                  <a href="mailto:info@geoland-kosova.com">info@geoland-kosova.com</a>
                </p>
                <span className="mono">Ndjek</span>
                <p>
                  <a
                    href="https://www.facebook.com/pages/GeoLand/127476490650224"
                    rel="noopener"
                  >
                    Facebook
                  </a>{' '}
                  ·{' '}
                  <a href="https://twitter.com/geoandland" rel="noopener">
                    Twitter
                  </a>{' '}
                  ·{' '}
                  <a href="https://www.linkedin.com/company/geo%26land" rel="noopener">
                    LinkedIn
                  </a>
                </p>
              </div>
            </div>
            <div className="map-embed">
              <iframe
                src="https://www.google.com/maps?q=Bardhyl%20%C3%87aushi%2C%20Prishtina%2C%20Kosovo&output=embed"
                title="Harta e zyrës së Geo&Land në Prishtinë"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
              <p className="map-embed__link">
                <span>Zyra 1 — Bardhyl Çaushi, Prishtinë</span>
                <a
                  href="https://www.google.com/maps?q=Bardhyl%20%C3%87aushi%2C%20Prishtina%2C%20Kosovo"
                  rel="noopener"
                >
                  Google Maps →
                </a>
              </p>
            </div>
          </div>

          <div>
            <header className="section-head" data-reveal>
              <div className="section-head__row">
                <span className="mono section-head__index">[ 02 ]</span>
                <span className="mono eyebrow">Mesazhi</span>
                <span className="section-head__rule"></span>
              </div>
              <h2>Dërgo një mesazh.</h2>
            </header>
            <form
              id="contact-form"
              className="contact-form"
              action="https://formspree.io/f/mdezkerr"
              method="POST"
              noValidate
            >
              <input type="hidden" name="_subject" value="Kërkesë nga faqja e Geo&Land" />
              <input type="hidden" name="language" value="sq" />
              <div className="field">
                <label htmlFor="cf-name">Emri juaj *</label>
                <input id="cf-name" name="name" type="text" autoComplete="name" required />
                <span className="field-error" aria-live="polite"></span>
              </div>
              <div className="field">
                <label htmlFor="cf-email">Email *</label>
                <input id="cf-email" name="email" type="email" autoComplete="email" required />
                <span className="field-error" aria-live="polite"></span>
              </div>
              <div className="field">
                <label htmlFor="cf-subject">Subjekti *</label>
                <input id="cf-subject" name="subject" type="text" required />
                <span className="field-error" aria-live="polite"></span>
              </div>
              <div className="field">
                <label htmlFor="cf-message">Mesazhi *</label>
                <textarea id="cf-message" name="message" rows={6} required></textarea>
                <span className="field-error" aria-live="polite"></span>
              </div>
              <button className="btn btn--orange" type="submit">
                Dërgo mesazhin
              </button>
              <p className="form-note">
                Ky formular e dërgon mesazhin drejtpërdrejt te Geo&amp;Land — ose shkruani drejtpërdrejt te{' '}
                <a href="mailto:info@geoland-kosova.com">info@geoland-kosova.com</a>. Të gjitha fushat me * janë të
                detyrueshme.
              </p>
              <p className="form-success" id="form-success" hidden>
                Faleminderit — mesazhi juaj u dërgua.
              </p>
              <p className="form-error" id="form-error" role="alert" hidden></p>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
