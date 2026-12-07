'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { getDict, localeFromPathname, localePath, navLinks } from '@/lib/i18n';

export function SiteFooter() {
  const pathname = usePathname();
  const locale = localeFromPathname(pathname);
  const d = getDict(locale);
  const barePath = pathname === '/sq' ? '/' : pathname.startsWith('/sq/') ? pathname.slice(3) : pathname;
  const active = barePath === '/' ? 'home' : barePath.split('/')[1] || 'home';
  const pages = navLinks(locale);
  const services = d.footer.serviceLinks.map((link) => ({ ...link, href: localePath(locale, link.href) }));
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Link className="brand" href={pages[0].href} aria-label="Geo&Land — home">
              <img
                className="brand__logo"
                src="/assets/img/brand/geoland-logo-light.png"
                alt=""
                width={162}
                height={103}
                decoding="async"
              />
            </Link>
            <p>{d.footer.description}</p>
          </div>
          <div className="site-footer__col">
            <h3>{d.footer.pages}</h3>
            <ul>
              {pages.map((page) => (
                <li key={page.key}>
                  <Link
                    href={page.href}
                    aria-current={active !== 'home' && page.key === active ? 'page' : undefined}
                  >
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="site-footer__col">
            <h3>{d.footer.services}</h3>
            <ul>
              {services.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="site-footer__col">
            <h3>{d.footer.contact}</h3>
            <address>
              Bardhyl Çaushi, Ob. C15/11 No. 07
              <br />
              10000 Prishtina, Kosovo
            </address>
            <address>
              Qamil Hoxha No. 5
              <br />
              10000 Prishtina, Kosovo
            </address>
            <address>
              <a href="tel:+38338739193">+383 38 739 193</a>
              <br />
              <a href="tel:+38344224853">+383 44 224 853</a>
              <br />
              <a href="mailto:info@geoland-kosova.com">info@geoland-kosova.com</a>
            </address>
          </div>
        </div>
        <div className="site-footer__bottom">
          <p>
            © <span data-year>2026</span> {d.footer.rights}
          </p>
          <p className="mono">{d.footer.licence}</p>
          <div className="site-footer__social">
            <a
              href="https://www.facebook.com/pages/GeoLand/127476490650224"
              aria-label={d.footer.socialFacebook}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.3-1.5 1.6-1.5h1.7V4.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.3H7.6V14h2.8v8h3.1Z" />
              </svg>
            </a>
            <a href="https://twitter.com/geoandland" aria-label={d.footer.socialTwitter}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M17.5 3h3.1l-6.8 7.8L21.8 21h-6.3l-4.9-6.4L5 21H1.9l7.3-8.3L2.2 3h6.4l4.4 5.9L17.5 3Zm-1.1 16.1h1.7L7.7 4.8H5.9l10.5 14.3Z" />
              </svg>
            </a>
            <a href="https://www.linkedin.com/company/geo%26land" aria-label={d.footer.socialLinkedin}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4.98 3.5C4.98 4.6 4.1 5.5 3 5.5S1 4.6 1 3.5 1.9 1.5 3 1.5s1.98.9 1.98 2ZM1.2 21.5h3.6V7.7H1.2v13.8ZM7.7 7.7h3.5v1.9h.1c.5-.9 1.7-1.9 3.5-1.9 3.7 0 4.4 2.4 4.4 5.6v8.2h-3.6v-7.3c0-1.7 0-3.9-2.4-3.9s-2.8 1.9-2.8 3.8v7.4H7.7V7.7Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
